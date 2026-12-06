import { node, text } from './card-dom.js';
import { createArtwork, createIcon, formatState, makeAlertBadge, runAction } from './common.js';
import { adjustment } from './compact-controls.js';
import { numericValue, resolveAccent } from './appearance.js';
import { calendarFormat, calendarReader, flag, irrigationDate, irrigationDay, irrigationDuration } from './irrigation-calendar.js';
import { drawZoneGraph, readZoneHistory, summarizeIrrigation } from './irrigation-zone-history.js';
import { zoneStyles } from './irrigation-zone-styles.js';

const views = new WeakMap();
const language = hass => hass.locale?.language || hass.language || 'en';
const known = entity => entity && !['unknown', 'unavailable'].includes(entity.state);

function button(parent, className, label, action) {
  const control = node('button', className, parent);
  text(control, label);
  control.addEventListener('click', action);
  return control;
}

function service(view, origin, id, serviceName, data, target = { entity_id: id }) {
  return runAction(view.hass, view.root.host, id, {
    action: 'perform-action', perform_action: serviceName, ...(target ? { target } : {}), data,
  }, origin);
}

function toggle(view, parent, id, label, day = false) {
  const control = button(parent, day ? 'control day' : 'switch', day ? label : '', () =>
    runAction(view.hass, view.root.host, id, { action: 'toggle' }, control));
  if (!day) control.setAttribute('role', 'switch');
  control.setAttribute('aria-label', label);
  view.controls.push(() => {
    const state = view.hass.states?.[id];
    control.disabled = !known(state);
    control.setAttribute(day ? 'aria-pressed' : 'aria-checked', String(state?.state === 'on'));
  });
  return control;
}

function reading(parent, label, extra = '') {
  const block = node('div', 'metric ' + extra, parent);
  text(node('small', '', block), label);
  return node('strong', '', block);
}

function selector(parent, className, label, options, change) {
  const select = node('select', className, parent);
  select.setAttribute('aria-label', label);
  select.setAttribute('title', label);
  if (options) for (const [value, name] of options) {
    const option = node('option', '', select);
    option.value = value;
    text(option, name);
  }
  select.addEventListener('change', () => change(select));
  return select;
}

function displayOption(value, t) {
  return ({
    sunset: t('Coucher du soleil', 'Sunset'),
    sunrise: t('Lever du soleil', 'Sunrise'),
    fixed: t('Heure fixe', 'Fixed time'),
    none: t('Aucune', 'None'),
    odd: t('Jours impairs', 'Odd days'),
    even: t('Jours pairs', 'Even days'),
  })[value.toLowerCase()] ?? value;
}

function entitySelect(view, parent, id, label) {
  let choices;
  const control = selector(parent, '', label, null, select => {
    const option = select.value;
    const state = view.hass.states?.[id];
    select.value = state?.state ?? '';
    if (known(state) && state.attributes.options?.includes(option) && state.state !== option)
      service(view, control, id, id.split('.')[0] + '.select_option', { option });
  });
  view.controls.push(() => {
    const state = view.hass.states?.[id];
    const available = known(state);
    const source = state?.attributes?.options;
    const key = JSON.stringify([source, available]);
    if (choices !== key) {
      choices = key;
      control.replaceChildren();
      const empty = node('option', '', control);
      empty.value = '';
      empty.hidden = true;
      text(empty, '—');
      if (available && Array.isArray(source)) for (const value of source) {
        const option = node('option', '', control);
        option.value = value;
        text(option, displayOption(String(value), view.t));
      }
    }
    control.value = available && source?.includes(state.state) ? state.state : '';
    control.disabled = !available || !source?.length;
  });
  return control;
}

function stepText(view, state, value, kind) {
  if (value === null) return '—';
  const unit = state?.attributes?.unit_of_measurement ?? (kind === 'threshold' ? '%' : '');
  const number = new Intl.NumberFormat(view.language, { maximumFractionDigits: 2 });
  const sign = kind === 'offset' && value > 0 ? '+' : '';
  if (['duration', 'offset'].includes(kind) && (unit === 's' || unit === 'sec') && Math.abs(value) >= 60) {
    const absolute = Math.abs(value);
    const seconds = absolute % 60;
    return (value < 0 ? '−' : sign) + number.format(Math.floor(absolute / 60)) + ' min' + (seconds ? ' ' + number.format(seconds) + ' s' : '');
  }
  return sign + number.format(value) + (unit ? ' ' + unit : '');
}

function stepper(view, parent, id, label, kind, modeId) {
  const surface = node('section', 'stepper', parent);
  const heading = node('div', 'step-label', surface);
  text(node('span', '', heading), label + (modeId ? ' · ' : ''));
  if (modeId) entitySelect(view, heading, modeId, label);
  const row = node('div', 'step', surface);
  let numeric, pending, timeout;
  const change = (origin, direction) => {
    if (!numeric || pending != null || numeric[direction] === numeric.value) return;
    pending = numeric.value;
    const value = numeric[direction];
    timeout = setTimeout(() => { pending = undefined; refresh(); }, 5000);
    service(view, origin, id, id.split('.')[0] + '.set_value', { value });
    refresh();
  };
  const minus = button(row, '', '−', () => change(minus, 'down'));
  minus.setAttribute('aria-label', view.t('Diminuer', 'Decrease') + ' · ' + label);
  const output = node('output', '', row);
  const plus = button(row, '', '+', () => change(plus, 'up'));
  plus.setAttribute('aria-label', view.t('Augmenter', 'Increase') + ' · ' + label);
  function refresh() {
    const state = view.hass.states?.[id];
    numeric = adjustment(state);
    if (pending != null && pending !== numeric?.value) {
      clearTimeout(timeout);
      pending = undefined;
    }
    minus.disabled = !numeric || pending != null || numeric.down === numeric.value;
    plus.disabled = !numeric || pending != null || numeric.up === numeric.value;
    text(output, stepText(view, state, numericValue(state?.state), kind));
  }
  view.controls.push(refresh);
  view.cleanup.push(() => clearTimeout(timeout));
}

function mountProgram(view, parent) {
  const { config: c, t } = view;
  if (![c.program_entity, c.duration_entity, c.offset_entity, c.restriction_entity, ...(c.day_entities ?? [])].some(Boolean)) return;
  const section = node('section', 'section program', parent);
  const heading = node('div', 'row', section);
  text(node('h3', '', heading), t('Programmation', 'Schedule'));
  if (c.program_entity) toggle(view, heading, c.program_entity, t('Programmation', 'Schedule'));
  if (c.duration_entity || c.offset_entity) {
    const pair = node('div', 'steppers', section);
    if (c.duration_entity) stepper(view, pair, c.duration_entity, t('Durée', 'Duration'), 'duration');
    if (c.offset_entity) stepper(view, pair, c.offset_entity, t('Départ', 'Start'), 'offset', c.start_mode_entity);
  }
  if (c.day_entities?.some(Boolean)) {
    const days = node('div', 'days', section);
    const names = t(['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'], ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']);
    c.day_entities.slice(0, 7).forEach((id, index) => {
      if (id) toggle(view, days, id, names[index], true);
    });
  }
  if (c.restriction_entity) {
    const row = node('div', 'row restriction', section);
    const label = t('Restriction', 'Restriction');
    text(node('span', '', row), label);
    entitySelect(view, row, c.restriction_entity, label).className = 'control';
  }
}

function mountOptions(view, parent) {
  const { config: c, t } = view;
  const options = [
    [c.station_entity, t('Zone autorisée', 'Zone enabled')],
    [c.weather_entity, t('Adaptation à la météo', 'Weather adjustment')],
    [c.supplement_entity, t('Arrosage complémentaire', 'Supplemental watering')],
  ].filter(([id]) => id);
  if (!options.length && !c.threshold_entity) return;
  const section = node('section', 'section options', parent);
  let threshold;
  if (c.threshold_entity) {
    threshold = node('div');
    threshold.hidden = true;
    stepper(view, threshold, c.threshold_entity, t('Seuil d’humidité', 'Soil moisture threshold'), 'threshold');
    if (!c.supplement_entity) options.push([null, t('Arrosage complémentaire', 'Supplemental watering')]);
  }
  for (const [id, label] of options) {
    const row = node('div', 'row', section);
    text(node('span', 'name', row), label);
    if (id === (c.supplement_entity ?? null) && threshold) {
      const control = button(row, 'control', '', () => {
        threshold.hidden = !threshold.hidden;
        control.setAttribute('aria-expanded', String(!threshold.hidden));
      });
      control.setAttribute('aria-expanded', 'false');
      view.controls.push(() => text(control, t('Seuil', 'Threshold') + ' ' + sensorText(view, c.threshold_entity)));
    }
    if (id) toggle(view, row, id, label);
  }
  if (threshold) section.append(threshold);
}

function mountCharts(view, parent) {
  const { config: c, t } = view;
  if (!c.entity && !c.conductivity_entity) return;
  const section = node('section', 'section charts', parent);
  const toolbar = node('div', 'graph-heading', section);
  view.charts = [
    c.entity && ['humidity', t('Humidité', 'Moisture'), 'mdi:water-outline', '#36ace3'],
    c.conductivity_entity && ['conductivity', 'EC', 'mdi:flash', '#e7a839'],
  ].filter(Boolean).map(([key, label, icon, color], index) => {
    const heading = node('h3', 'chart-label', index === 0 ? toolbar : section);
    heading.style.setProperty('--chart-color', color);
    heading.append(createIcon(icon), label);
    if (index === 0) selector(toolbar, 'control', t('Période des mesures', 'Sensor history period'),
      [[6, '6 h'], [24, '24 h'], [48, '48 h']], select => {
        view.hours = Number(select.value);
        updateCharts(view);
      }).value = String(view.hours);
    const graph = node('div', 'chart', section);
    const canvas = node('canvas', '', graph);
    canvas.width = 700;
    canvas.height = 60;
    canvas.setAttribute('role', 'img');
    canvas.setAttribute('aria-label', label + ' · ' + t('Les pointillés marquent les arrosages', 'Dashed lines mark watering starts'));
    return { key, color, canvas, message: node('small', 'chart-message', graph) };
  });
  view.axis = node('div', 'axis', section);
}

function displayCharts(view, result, message) {
  let shown = false;
  for (const graph of view.charts) {
    const visible = !!result && drawZoneGraph(graph.canvas, result, result[graph.key], graph.color);
    graph.canvas.hidden = !visible;
    graph.message.hidden = visible;
    text(graph.message, message || view.t('Aucune mesure enregistrée', 'No measurements recorded'));
    shown ||= visible;
  }
  const axis = view.axis;
  axis.hidden = !shown;
  if (shown) {
    const format = clock(view);
    axis.replaceChildren(...Array.from({ length: 5 }, (_, index) => {
      const label = node('small');
      text(label, format.format(result.start + index * (result.end - result.start) / 4));
      return label;
    }));
  }
}

function updateCharts(view) {
  if (!view.charts || !view.dialog.open) return;
  const hours = view.hours;
  const now = Date.now();
  if (view.chartRequest?.hours === hours) return;
  if (view.chartResult?.hours === hours && now - view.chartResult.end < 60_000) {
    if (view.chartShown !== view.chartResult) displayCharts(view, view.chartShown = view.chartResult);
    return;
  }
  if (view.chartError?.hours === hours && now - view.chartError.at < 60_000) return;
  const request = view.chartRequest = { hours };
  if (view.chartShown?.hours !== hours) {
    view.chartShown = undefined;
    displayCharts(view, null, view.t('Chargement…', 'Loading…'));
  }
  const current = () => views.get(view.root) === view && view.chartRequest === request && view.dialog.open;
  readZoneHistory(view.hass, view.config, hours, now).then(result => {
    if (current()) {
      view.chartResult = view.chartShown = result;
      displayCharts(view, result);
    }
  }).catch(() => {
    if (current()) {
      view.chartError = { hours, at: Date.now() };
      displayCharts(view, null, view.t('Mesures indisponibles', 'Measurements unavailable'));
    }
  }).finally(() => {
    if (view.chartRequest === request) view.chartRequest = undefined;
  });
}

function mountHistory(view, parent) {
  const { t } = view;
  if (!view.config.calendar) return;
  const section = node('section', 'section history', parent);
  const heading = node('div', 'row', section);
  text(node('h3', '', heading), t('Historique d’arrosage', 'Watering history'));
  selector(heading, 'control', t('Période d’arrosage', 'Watering history period'),
    [[1, t('Hier', 'Yesterday')], [3, t('3 derniers jours', 'Last 3 days')], [7, t('7 derniers jours', 'Last 7 days')]], select => {
      view.days = Number(select.value);
      update(view);
    }).value = String(view.days);
  const stats = node('div', 'history-body', section);
  const count = reading(stats, t('Arrosages', 'Waterings'));
  const duration = reading(stats, t('Durée cumulée', 'Total duration'));
  const bars = node('div', 'bars', stats);
  const detail = node('details', '', section);
  text(node('summary', '', detail), t('Détail des arrosages', 'Watering details'));
  view.history = { stats, count, duration, bars, detail, list: node('ul', 'history-list', detail), message: node('small', '', section) };
}

function timezone(view) { return view.hass.config?.time_zone || 'UTC'; }
function clock(view) {
  return calendarFormat(view.language, { timeZone: timezone(view), hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
}

function displayHistory(view, data, status, logging, now) {
  const { history: ui, t } = view;
  if (!ui || !view.dialog.open) return;
  ui.stats.hidden = status !== 'ready' || !logging;
  ui.message.hidden = !ui.stats.hidden;
  if (ui.stats.hidden) {
    ui.detail.hidden = true;
    text(ui.message, status === 'loading' ? t('Chargement…', 'Loading…') : status === 'ready'
      ? t('Journalisation désactivée', 'Logging disabled') : t('Calendrier indisponible', 'Calendar unavailable'));
    return;
  }
  const zone = timezone(view);
  const key = [data.history, view.days, zone, irrigationDay(now, zone)];
  if (key.every((entry, index) => entry === view.historyKey?.[index])) {
    ui.detail.hidden = !ui.list.children.length;
    return;
  }
  view.historyKey = key;
  const { history, bins, seconds } = summarizeIrrigation(data.history, now, zone, view.language, view.days);
  text(ui.count, history.length);
  text(ui.duration, new Intl.NumberFormat(view.language, { maximumFractionDigits: 1 }).format(seconds / 60) + ' min');
  const longest = Math.max(1, ...bins.map(bin => bin.seconds));
  ui.bars.replaceChildren(...bins.map(bin => {
    const bar = node('span', 'bar');
    bar.title = bin.label + ' · ' + irrigationDuration(bin.seconds);
    node('i', '', bar).style.setProperty('--fill', Math.round(27 * bin.seconds / longest) + 'px');
    text(node('small', '', bar), bin.label);
    return bar;
  }));
  ui.detail.hidden = !history.length;
  ui.list.replaceChildren(...history.map(event => {
    const row = node('li');
    text(node('span', '', row), irrigationDate(event.start, now, zone, view.language) + ' · ' + clock(view).format(event.start));
    text(node('span', '', row), event.manual ? t('Manuel', 'Manual') : t('Programme', 'Scheduled'));
    text(node('strong', '', row), irrigationDuration(event.seconds));
    return row;
  }));
}

function sensorText(view, id) {
  return known(view.hass.states?.[id]) ? formatState(view.hass, id) : '—';
}

function mount(view) {
  const { config: c, root, t } = view;
  const style = node('style');
  style.textContent = zoneStyles;
  const card = node('ha-card', 'irrigation-zone');
  const tile = view.tile = button(card, 'access', '', () => {
    if (!view.dialog.open) {
      view.dialog.showModal();
      update(view);
    }
  });
  tile.setAttribute('aria-haspopup', 'dialog');
  view.tileArt = node('span', 'art', tile);
  const name = c.name || view.hass.states?.[c.entity]?.attributes.friendly_name || t('Arrosage', 'Irrigation');
  const identity = node('span', 'identity', tile);
  text(node('span', 'name', identity), name);
  view.subtitle = node('span', 'subtitle', identity);
  tile.append(createIcon('mdi:chevron-right'));
  view.badge = node('span', 'badge', card);

  const dialog = view.dialog = node('dialog');
  dialog.setAttribute('aria-label', name);
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const { left, right, top, bottom } = dialog.getBoundingClientRect();
    if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) dialog.close();
  });
  dialog.addEventListener('close', () => { view.chartRequest = undefined; });
  const content = node('div', 'content', dialog);
  const grip = button(content, 'grip', '', () => dialog.close());
  grip.setAttribute('aria-label', t('Fermer la fenêtre', 'Close dialog'));
  grip.autofocus = true;
  const header = node('header', 'section hero', content);
  view.heroArt = node('span', 'art', header);
  const title = node('div', '', header);
  text(node('h2', '', title), name);
  if (c.zone) text(node('p', 'subtitle', title), c.zone);
  const readings = node('div', 'readings', header);
  if (c.entity) view.humidity = reading(readings, t('Humidité', 'Moisture'));
  if (c.conductivity_entity) view.conductivity = reading(readings, 'EC');
  if (c.calendar || c.station_entity) view.next = reading(readings, t('Prochain arrosage', 'Next watering'), 'next');

  if (c.station_entity) {
    const manual = node('section', 'section manual', content);
    text(node('h3', '', manual), t('Arrosage manuel', 'Manual watering'));
    const buttons = node('div', 'buttons', manual);
    view.starts = [5, 20, 30].map(minutes => {
      const control = button(buttons, 'control', minutes + ' min', () =>
        service(view, control, c.station_entity, 'opensprinkler.run',
          { entity_id: c.station_entity, run_seconds: minutes * 60 }, null));
      control.prepend(createIcon('mdi:play'));
      return control;
    });
    view.stop = button(buttons, 'control', t('Arrêter', 'Stop'), () =>
      service(view, view.stop, c.station_entity, 'opensprinkler.stop', { entity_id: c.station_entity }, null));
    view.stop.prepend(createIcon('mdi:stop'));
  }
  mountCharts(view, content);
  mountProgram(view, content);
  mountOptions(view, content);
  mountHistory(view, content);
  root.replaceChildren(style, card, dialog);
  view.card = card;
}

function update(view) {
  const { root, config: c, hass, t } = view;
  const station = hass.states?.[c.station_entity];
  const running = hass.states?.[c.running_entity];
  const active = running?.state === 'on';
  const now = Date.now();
  const end = Date.parse(running?.attributes?.end_time);
  const remaining = end > now ? Math.ceil((end - now) / 60_000) : null;
  const activeText = [t('Arrosage en cours', 'Watering'), remaining && remaining + ' min'].filter(Boolean).join(' · ');
  const zone = timezone(view);
  const logging = flag(hass.states?.[c.logging_entity]?.attributes?.[c.logging_attribute || 'logging_enabled']);
  const data = view.reader?.view(c.stations, now, zone, logging);
  const next = data?.next;
  const status = view.reader?.status;
  let schedule = '';
  if (station?.state === 'off') schedule = t('Zone suspendue', 'Zone paused');
  else if (status === 'ready' && next) {
    const day = irrigationDay(next.start, zone);
    const date = day === data.today ? t('Aujourd’hui', 'Today') : day === data.tomorrow ? t('Demain', 'Tomorrow')
      : irrigationDate(next.start, now, zone, view.language);
    schedule = date + ', ' + clock(view).format(next.start);
  } else if (status === 'ready') schedule = t('Aucun prévu', 'None scheduled');
  else if (status === 'loading') schedule = t('Chargement…', 'Loading…');
  else if (status) schedule = t('Indisponible', 'Unavailable');

  const humidity = c.entity ? sensorText(view, c.entity) : '';
  const hint = humidity && humidity !== '—' ? humidity + t(' d’humidité', ' moisture') : humidity;
  const subtitle = active ? activeText : [hint, schedule].filter(Boolean).join(' · ');
  text(view.subtitle, subtitle);
  view.subtitle.title = subtitle;
  const accent = resolveAccent(c.color, '#4caf50');
  view.card.style.setProperty('--accent', accent);
  view.dialog.style.setProperty('--accent', accent);
  const isDark = hass.themes?.darkMode;
  if (!view.artworkReady || view.dark !== isDark) {
    view.artworkReady = true;
    view.dark = isDark;
    for (const art of [view.tileArt, view.heroArt]) {
      art.hidden = !c.illustration && !c.image;
      if (!art.hidden) art.replaceChildren(createArtwork(hass, c.entity, c));
    }
  }
  const badge = makeAlertBadge(hass, c);
  if (view.badgeKey !== badge?.outerHTML) {
    view.badgeKey = badge?.outerHTML;
    view.badge.replaceChildren(...(badge ? [badge] : []));
  }
  if (!view.dialog.open) return;
  if (view.humidity) text(view.humidity, humidity);
  if (view.conductivity) text(view.conductivity, sensorText(view, c.conductivity_entity));
  if (view.next) text(view.next, active ? activeText : schedule || '—');
  if (view.starts) {
    for (const control of view.starts) {
      control.hidden = active;
      control.disabled = station?.state !== 'on' || (!!c.running_entity && !known(running));
    }
    view.stop.hidden = !active && !!c.running_entity && known(running);
    view.stop.disabled = !known(station);
  }
  for (const control of view.controls) control();
  displayHistory(view, data, status, logging, now);
  updateCharts(view);
}

export function disposeZone(root) {
  const view = views.get(root);
  if (!view) return;
  views.delete(root);
  view.reader?.remove(view.refresh);
  if (view.dialog.open) view.dialog.close();
  for (const cleanup of view.cleanup) cleanup();
}

export function renderZone(root, config, hass) {
  const locale = language(hass);
  let view = views.get(root);
  if (!view || view.config !== config || view.language !== locale) {
    disposeZone(root);
    view = { root, config, hass, language: locale, t: (fr, en) => locale.startsWith('fr') ? fr : en,
      controls: [], cleanup: [], hours: 24, days: 7 };
    views.set(root, view);
    mount(view);
    if (config.calendar) {
      view.refresh = () => {
        if (root.host.isConnected && views.get(root) === view) {
          view.reader.read(view.hass);
          update(view);
        }
      };
      view.reader = calendarReader(hass, config);
      view.reader.add(view.refresh);
    }
  }
  view.hass = hass;
  view.reader?.read(hass);
  update(view);
}
