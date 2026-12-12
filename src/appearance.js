// Named Signature accents inherit the matching HA theme token in light and dark mode.
const colors = {
  blue: '#2196f3', 'light-blue': '#03a9f4', indigo: '#7986cb', amber: '#ffc107',
  orange: '#ff9800', green: '#4caf50', red: '#f44336', grey: '#9e9e9e',
  teal: '#009688', purple: '#9c27b0', cyan: '#00bcd4', pink: '#e91e63', yellow: '#ffeb3b',
};

export function resolveAccent(input, fallback = 'var(--blue-color, #2196f3)') {
  if (typeof input !== 'string' || !input.trim()) return fallback;
  const value = input.trim();
  const name = value.toLowerCase();
  if (Object.hasOwn(colors, name)) return `var(--${name}-color, ${colors[name]})`;
  return globalThis.CSS?.supports('color', value) ? value : fallback;
}

export function numericValue(value) {
  if (typeof value !== 'number' && (typeof value !== 'string' || !value.trim())) return null;
  const result = Number(value);
  return Number.isFinite(result) ? result : null;
}

function channels(color) {
  if (typeof color !== 'string') return null;
  let digits = color.trim().match(/^#([a-f\d]{3}|[a-f\d]{6})$/i)?.[1];
  if (digits) {
    if (digits.length === 3) digits = Array.from(digits, (digit) => digit + digit).join('');
    return digits.match(/../g).map((pair) => Number.parseInt(pair, 16));
  }
  const rgb = color.trim().match(/^rgb\(\s*(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*(?:,\s*|\s+)(\d+(?:\.\d+)?)\s*\)$/i);
  if (!rgb) return null;
  const result = rgb.slice(1).map(Number);
  return result.every((component) => component <= 255) ? result.map(Math.round) : null;
}

// Reuse parsed stops until the editor or a template supplies a different scale.
const preparedScales = new WeakMap();
function prepareStops(values) {
  const cached = preparedScales.get(values);
  if (cached && cached.source.length === values.length &&
      cached.source.every((p,i) => p.value === values[i]?.value && p.color === values[i]?.color)) return cached.stops;
  const source = [], stops = [];
  for (const point of values) {
    const value = point?.value, color = point?.color;
    source.push({value,color});
    const at = numericValue(value);
    const rgb = channels(color);
    if (at !== null && rgb) stops.push({ at, rgb });
  }
  stops.sort((left, right) => left.at - right.at);
  preparedScales.set(values, {source,stops});
  return stops;
}

/** A valid scale with a missing reading deliberately paints a neutral indicator. */
export function thresholdColor(scale, value) {
  if (scale?.enabled === false || !Array.isArray(scale?.values)) return null;
  const stops = prepareStops(scale.values);
  if (!stops.length) return null;
  const n = numericValue(value);
  if (n === null) return 'var(--secondary-text-color, #888)';
  const asCss = (rgb) => `rgb(${rgb.join(', ')})`;
  let previous = stops[0];
  for (let i = 1; i < stops.length; i++) {
    const next = stops[i];
    if (n <= next.at) {
      if (scale.transition === 'hard' || n <= previous.at) return asCss(previous.rgb);
      const position = (n - previous.at) / (next.at - previous.at);
      return asCss(previous.rgb.map((v, i) => Math.round(v + position * (next.rgb[i] - v))));
    }
    previous = next;
  }
  return asCss(previous.rgb);
}

// Read pre-6.20 dashboard options before rendering or opening the editor.
export function upgradeAppearance(config, kind) {
  const compact = kind === 'compact' || (kind === 'hue' && config.mode === 'animation');
  const oldOpacity = config.icon_opacity_unavailable;
  const dim = oldOpacity === 0.4 || oldOpacity === '0.4';
  const flat = compact && config.value_style === 'button' && config.value_background === false;
  const spool = compact && config.secondary_swatch_attribute === 'color' && config.secondary_swatch_empty_attribute === 'empty';
  if (!dim && !flat && !spool && !(compact && Object.hasOwn(config,'icon_rgb_outline'))) return config;
  const next = {...config};
  if (dim) {
    next.dim_unavailable_icon ??= true;
    delete next.icon_opacity_unavailable;
  }
  if (flat) {
    next.value_style = 'button_flat';
    delete next.value_background;
  }
  if (spool) {
    next.show_spool_color ??= true;
    delete next.secondary_swatch_attribute;
    delete next.secondary_swatch_empty_attribute;
  }
  if (compact) delete next.icon_rgb_outline;
  return next;
}

export function applyIndicatorStyle(element, config, hass, entityId) {
  const entity = hass.states?.[entityId];
  const scale = config.color_thresholds;
  const source = hass.states?.[scale?.entity || entityId];
  const measured = source?.state;
  const scaled = thresholdColor(scale, measured);
  const accent = resolveAccent(config.color);
  const background = scaled || resolveAccent(config.background || config.color);
  element.style.color = scaled || resolveAccent(config.icon_color, accent);
  element.style.backgroundColor = scaled && scale.background === false || config.show_background === false
    ? 'transparent'
    : `color-mix(in srgb, ${background} 16%, var(--signature-card-background, var(--ha-card-background, var(--card-background-color, white))))`;
  const unavailable = !entity || ['unknown', 'unavailable'].includes(entity.state);
  let opacity = numericValue(config.icon_opacity);
  if (entityId && unavailable) {
    if (config.dim_unavailable_icon === true) opacity = 0.4;
    else if (config.dim_unavailable_icon == null) opacity = numericValue(config.icon_opacity_unavailable) ?? opacity;
  }
  element.style.opacity = opacity === null ? '' : String(Math.max(0, Math.min(1, opacity)));
}

export function supportsLightColor(entity) {
  const modes = entity?.attributes?.supported_color_modes;
  return Array.isArray(modes) && modes.some(mode => ['rgb','rgbw','rgbww','xy','hs'].includes(mode));
}

export function lightRgb(entity, requireColorMode = true) {
  const rgb = entity?.attributes?.rgb_color;
  return entity?.state === 'on' && Array.isArray(rgb) && rgb.length === 3
    && rgb.every(value => Number.isFinite(value) && value >= 0 && value <= 255)
    && (!requireColorMode || supportsLightColor(entity)) ? rgb : undefined;
}

export function needsRgbOutline(rgb, darkMode) {
  const luminance = channels => channels.reduce((total,channel,index) => {
    const value = channel / 255;
    const linear = value <= .04045 ? value / 12.92 : ((value + .055) / 1.055) ** 2.4;
    return total + linear * [.2126,.7152,.0722][index];
  },0);
  const foreground = luminance(rgb);
  const surfaces = darkMode == null ? [255,28] : [darkMode ? 28 : 255];
  return surfaces.some(surface => {
    const background = luminance(rgb.map(value => value * .16 + surface * .84));
    return (Math.max(foreground,background) + .05) / (Math.min(foreground,background) + .05) < 3.05;
  });
}

// HA draws its icons with SVG paths. An inherited SVG stroke reaches the path
// inside ha-icon's shadow tree and leaves the lamp's reported fill intact.
export function applyIconContrast(element, useLightColor, darkMode, configuredOutline) {
  const rgb = useLightColor && channels(element.style.color);
  const lowContrast = Boolean(rgb && needsRgbOutline(rgb, darkMode));
  const stroke = resolveAccent(configuredOutline, lowContrast ? 'var(--secondary-text-color,#5f6368)' : '');
  element.style.stroke = stroke;
  element.style.strokeWidth = stroke ? '1.5px' : '';
  element.style.paintOrder = stroke ? 'stroke fill' : '';
  element.toggleAttribute('data-low-contrast', lowContrast);
}
