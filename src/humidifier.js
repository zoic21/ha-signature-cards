import { applyAlertTint, collectEntityIds, makeAlertBadge } from './alerts.js';
import { lightRgb, resolveAccent, supportsLightColor } from './appearance.js';
import { node, text } from './card-dom.js';
import { bindActions, createIcon, runAction } from './common.js';
import { humidityTarget } from './compact-controls.js';
import { mountGraduatedRuler } from './graduated-ruler.js';
import { humidifierStyles } from './humidifier-styles.js';

const views = new WeakMap();
const moreInfo = {action:'more-info'};
const powerActions = {tap_action:{action:'toggle'}, hold_action:moreInfo};
const colors = [
  ['Ambre','Amber',[231,173,112]],
  ['Menthe','Mint',[105,198,184]],
  ['Mauve','Mauve',[186,154,235]],
];
const available = entity => !!entity && !['unknown','unavailable'].includes(entity.state);
const hexColor = rgb => '#' + rgb.map(value => Math.round(value).toString(16).padStart(2,'0')).join('');

function powerButton(row) {
  const control = node('button', 'switch', row);
  control.setAttribute('role', 'switch');
  return (hass, host, id, entity, name) => {
    control.disabled = !available(entity);
    control.setAttribute('aria-label', name);
    control.setAttribute('aria-checked', String(entity?.state === 'on'));
    bindActions(control, hass, host, id, powerActions);
  };
}

function mountLight(card, host, id) {
  const section = node('section', 'light', card);
  const row = node('div', 'device-row', section);
  const heading = node('button', 'heading', row);
  const glyph = createIcon('mdi:lightbulb-outline');
  node('span', 'icon', heading).append(glyph);
  const title = node('span', 'name', heading);
  const updatePower = powerButton(row);
  const palette = node('div', 'palette', section);
  palette.setAttribute('role', 'group');
  let hass, entity, lastColor = hexColor(colors[2][2]);

  function choose(rgb, origin) {
    if (!available(entity) || !supportsLightColor(entity)) return;
    runAction(hass, host, id, {
      action:'perform-action', perform_action:'light.turn_on', target:{entity_id:id}, data:{rgb_color:rgb},
    }, origin);
  }

  const presets = colors.map(([fr,en,rgb]) => {
    const button = node('button', 'swatch', palette);
    const hex = hexColor(rgb);
    button.style.setProperty('--swatch', hex);
    button.addEventListener('click', () => choose(rgb, button));
    return {button, hex, fr, en};
  });
  const picker = node('input', 'color-picker', node('label', 'swatch custom-color', palette));
  picker.type = 'color';
  picker.value = lastColor;
  picker.addEventListener('change', () => {
    const rgb = picker.value.slice(1).match(/../g).map(value => Number.parseInt(value,16));
    choose(rgb, picker);
    picker.value = lastColor;
  });

  return (next, french) => {
    hass = next;
    const previous = entity;
    entity = hass.states?.[id];
    const name = french ? 'Lumière' : 'Light';
    const rgb = lightRgb(entity);
    const current = rgb && hexColor(rgb);
    if (entity !== previous && current) {
      lastColor = current;
      picker.value = current;
    }
    const on = entity?.state === 'on';
    section.style.setProperty('--tone', on ? current || 'var(--yellow-color,#d89a43)' : 'var(--quiet)');
    glyph.icon = on ? 'mdi:lightbulb-on' : 'mdi:lightbulb-outline';
    text(title, name);
    bindActions(heading, hass, host, id, {tap_action:moreInfo});
    updatePower(hass, host, id, entity, name);
    palette.hidden = !supportsLightColor(entity);
    palette.setAttribute('aria-label', french ? 'Couleurs de la lumière' : 'Light colors');
    for (const {button,hex,fr,en} of presets) {
      button.disabled = !available(entity);
      button.setAttribute('aria-label', french ? fr : en);
      button.setAttribute('aria-pressed', String(current === hex));
    }
    picker.disabled = !available(entity);
    picker.setAttribute('aria-label', french ? 'Choisir une autre couleur' : 'Choose another color');
  };
}

function mount(root, config) {
  const host = root.host;
  const id = config.entity;
  const ids = collectEntityIds(config);
  const style = node('style');
  style.textContent = humidifierStyles;
  const card = node('ha-card', 'humidifier');
  root.replaceChildren(style, card);

  const row = node('div', 'device-row', card);
  const heading = node('button', 'heading', row);
  const iconBox = node('span', 'icon-box', heading);
  const icon = createIcon('mdi:air-humidifier');
  node('span', 'icon', iconBox).append(icon);
  const label = node('span', 'name', heading);
  const updatePower = powerButton(row);

  const output = node('output', 'setpoint', card);
  const reading = node('span', '', output);
  text(node('span', 'unit', output), '%');
  const ruler = mountGraduatedRuler(card);
  const {scale,input} = ruler;
  const bounds = node('div', 'bounds', card);
  bounds.setAttribute('aria-hidden', 'true');
  const lower = node('span', '', bounds);
  const upper = node('span', '', bounds);
  const updateLight = config.light_entity && mountLight(card, host, config.light_entity);

  let hass, target, draft, pending, timer, format, language, badge;
  const caption = value => `${format(value)} %`;

  function paint() {
    const value = draft ?? pending ?? target?.value;
    output.hidden = value == null;
    if (value != null) text(reading, format(value));
    const adjustable = !!target && target.min < target.max;
    scale.hidden = bounds.hidden = !adjustable;
    input.disabled = !adjustable || pending != null;
    if (adjustable) {
      text(lower, caption(target.min));
      text(upper, caption(target.max));
      ruler.paint(value, caption(value), draft != null);
    }
  }

  function cancelPending() {
    clearTimeout(timer);
    pending = undefined;
  }

  input.addEventListener('input', () => {
    if (input.disabled || !Number.isFinite(input.valueAsNumber)) return;
    draft = input.valueAsNumber;
    paint();
  });
  input.addEventListener('change', () => {
    const humidity = input.valueAsNumber;
    draft = undefined;
    if (!input.disabled && Number.isFinite(humidity) && humidity !== target.value && humidity >= target.min && humidity <= target.max) {
      const sent = runAction(hass, host, id, {
        action:'perform-action', perform_action:'humidifier.set_humidity', target:{entity_id:id}, data:{humidity},
      }, input);
      if (sent !== false) {
        pending = humidity;
        timer = setTimeout(() => { cancelPending(); paint(); }, 5000);
      }
    }
    paint();
  });
  const stopEditing = () => { draft = undefined; paint(); };
  input.addEventListener('blur', stopEditing);
  input.addEventListener('pointercancel', stopEditing);

  function update(next) {
    hass = next;
    const entity = hass.states?.[id];
    const nextLanguage = hass.locale?.language || hass.language || 'en';
    const french = nextLanguage.startsWith('fr');
    if (language !== nextLanguage) {
      language = nextLanguage;
      format = new Intl.NumberFormat(language, {maximumFractionDigits:2}).format;
    }
    const name = config.name || entity?.attributes?.friendly_name || id || (french ? 'Humidificateur' : 'Humidifier');
    text(label, name);
    heading.disabled = !id;
    bindActions(heading, hass, host, id, {...config, tap_action:config.tap_action ?? moreInfo});
    updatePower(hass, host, id, entity, name);
    const humidityLabel = french ? 'Consigne d’humidité' : 'Target humidity';
    output.setAttribute('aria-label', humidityLabel);
    input.setAttribute('aria-label', humidityLabel);
    icon.icon = config.icon || entity?.attributes?.icon || (entity?.state === 'on' ? 'mdi:air-humidifier' : 'mdi:air-humidifier-off');
    card.toggleAttribute('data-on', entity?.state === 'on');
    if (typeof hass.themes?.darkMode === 'boolean') card.style.colorScheme = hass.themes.darkMode ? 'dark' : 'light';
    card.style.setProperty('--accent-override', resolveAccent(config.color, ''));
    icon.style.color = resolveAccent(config.icon_color, '');

    const old = target;
    target = humidityTarget(entity);
    if (!target || old?.min !== target.min || old?.max !== target.max || old?.step !== target.step) {
      draft = undefined;
      cancelPending();
      if (target) ruler.setBounds(target.min, target.max, target.step);
    } else if (old.value !== target.value) cancelPending();

    updateLight?.(hass, french);
    badge?.remove();
    badge = makeAlertBadge(hass, config, ids);
    if (badge) iconBox.append(badge);
    applyAlertTint(card, hass, config, ids);
    paint();
  }

  return {config, card, update, dispose:cancelPending};
}

export function renderHumidifier(root, config, hass) {
  let view = views.get(root);
  if (!view || view.config !== config || view.card.parentNode !== root) {
    view?.dispose();
    view = mount(root, config);
    views.set(root, view);
  }
  view.update(hass);
}

export function disposeHumidifier(root) {
  views.get(root)?.dispose();
  views.delete(root);
}
