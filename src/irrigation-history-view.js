import { node, text } from './card-dom.js';
import { optionSelect } from './entity-select.js';
import { calendarFormat, irrigationDate, irrigationDay, irrigationDuration } from './irrigation-calendar.js';
import { summarizeIrrigation } from './irrigation-zone-history.js';

export const wateringHistoryStyles = `
.watering-history { min-width: 0; padding: 0 10px 8px; }
.watering-history .row { display: flex; align-items: center; justify-content: space-between; gap: 6px; min-height: var(--signature-control-touch-height,44px); }
.watering-history h3 { margin: 0; font-size: inherit; font-weight: var(--signature-font-weight-semibold,600); }
.watering-history .selector { flex: 0 1 auto; min-height: var(--signature-control-touch-height,44px); font-size: var(--signature-secondary-font-size,13px); padding: 0; }
.watering-history .selector .select-face {
  background: var(--signature-control-background,color-mix(in srgb,currentColor 5%,var(--surface)));
  background-clip: padding-box; border-block: 4px solid transparent;
}
.watering-history small { color: var(--secondary-text-color); font-size: var(--signature-caption-font-size,12px); }
.watering-history .history-body { display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); gap: 9px; align-items: end; }
.watering-history .metric { min-width: 0; padding: 0; }
.watering-history .metric + .metric { border-inline-start: 1px solid var(--divider-color,var(--edge)); padding-inline-start: 8px; }
.watering-history .metric strong { display: block; font-size: var(--signature-compact-value-font-size,20px); font-weight: 600; margin-block-start: 3px; }
.watering-history .history-plot { grid-column: 1/-1; }
.watering-history .bars { display: flex; align-items: stretch; height: 36px; gap: 2px; position: relative; }
.watering-history .bars.has-mean::after {
  content: ''; pointer-events: none; position: absolute; inset-inline: 0; inset-block-end: var(--mean);
  border-block-start: 1px dashed var(--secondary-text-color);
}
.watering-history .bar { display: flex; align-items: end; justify-content: center; flex: 1; min-width: 0; }
.watering-history .bar i { width: 100%; max-width: 16px; height: var(--fill); min-height: 2px; background: var(--accent); border-radius: 3px; }
.watering-history .bar.empty i { opacity: .25; }
.watering-history .axis { display: flex; justify-content: space-between; gap: 2px; margin-block-start: 4px; white-space: nowrap; }
.watering-history details { margin-block-start: 4px; }
.watering-history summary { min-height: 36px; align-content: center; cursor: pointer; color: var(--secondary-text-color); font-size: var(--signature-secondary-font-size,13px); }
.watering-history summary:focus-visible { outline: 2px solid var(--primary-color,#2196f3); outline-offset: -2px; }
.watering-history .history-list { list-style: none; padding: 0; margin: 0; font-size: var(--signature-caption-font-size,12px); }
.watering-history .history-list li { display: flex; justify-content: space-between; gap: 6px; padding-block: 8px; border-block-start: 1px solid var(--divider-color,var(--edge)); }
`;

export function periodSelect(parent, label, options, current, onChoose) {
  const labels = new Map(options.map(([value, name]) => [String(value), name]));
  const values = [...labels.keys()];
  const optionLabel = value => labels.get(value);
  const control = optionSelect(value => {
    update(value);
    onChoose(Number(value));
  });
  const update = value => control.update({ values, value, label, caption: optionLabel(value), optionLabel });
  parent.append(control.el);
  update(String(current));
}

export function mountWateringHistory(parent, locale, maxDays, showPeriodSelector = true) {
  const t = (fr, en) => locale.startsWith('fr') ? fr : en;
  const section = node('section', 'section history watering-history', parent);
  const heading = node('div', 'row', section);
  text(node('h3', '', heading), t('Historique d’arrosage', 'Watering history'));
  let days = maxDays, snapshot, previous;
  if (showPeriodSelector) {
    periodSelect(heading, t('Période d’arrosage', 'Watering history period'), [
      [1, t('Hier', 'Yesterday')], [3, t('3 derniers jours', 'Last 3 days')],
      [7, t('7 derniers jours', 'Last 7 days')], [30, t('30 derniers jours', 'Last 30 days')],
    ].filter(([period]) => period <= maxDays), days, period => {
      days = period;
      if (snapshot) update(snapshot);
    });
  }
  const stats = node('div', 'history-body', section);
  const reading = label => {
    const metric = node('div', 'metric', stats);
    text(node('small', '', metric), label);
    return node('strong', '', metric);
  };
  const count = reading(t('Arrosages', 'Waterings'));
  const duration = reading(t('Durée cumulée', 'Total duration'));
  const mean = reading(t('Moyenne / jour', 'Daily average'));
  const plot = node('div', 'history-plot', stats);
  const bars = node('div', 'bars', plot);
  bars.setAttribute('role', 'img');
  const axis = node('div', 'axis', plot);
  axis.setAttribute('aria-hidden', 'true');
  const detail = node('details', '', section);
  text(node('summary', '', detail), t('Détail des arrosages', 'Watering details'));
  const list = node('ul', 'history-list', detail);
  const message = node('small', '', section);
  const number = new Intl.NumberFormat(locale, { maximumFractionDigits: 2 });
  const minutes = value => number.format(value / 60) + ' min';

  function update(data) {
    snapshot = data;
    const { events, status, logging, now, zone } = data;
    stats.hidden = status !== 'ready' || !logging;
    message.hidden = !stats.hidden;
    if (stats.hidden) {
      detail.hidden = true;
      text(message, status === 'loading' ? t('Chargement…', 'Loading…') : status === 'ready'
        ? t('Journalisation désactivée', 'Logging disabled') : t('Calendrier indisponible', 'Calendar unavailable'));
      return;
    }
    const key = [events, days, zone, irrigationDay(now, zone)];
    if (key.every((entry, index) => entry === previous?.[index])) {
      detail.hidden = !list.children.length;
      return;
    }
    previous = key;
    const { history, bins, seconds } = summarizeIrrigation(events, now, zone, locale, days);
    const average = seconds / bins.length;
    text(count, history.length);
    text(duration, minutes(seconds));
    text(mean, minutes(average));
    const longest = Math.max(1, ...bins.map(bin => bin.seconds));
    bars.classList.toggle('has-mean', average > 0);
    bars.setAttribute('aria-label', t('Arrosage par jour · moyenne ', 'Watering per day · average ') + minutes(average));
    bars.style.setProperty('--mean', 100 * average / longest + '%');
    bars.replaceChildren(...bins.map(bin => {
      const bar = node('span', 'bar');
      bar.title = irrigationDate(bin.at, now, zone, locale) + ' · ' + irrigationDuration(bin.seconds);
      bar.classList.toggle('empty', !bin.seconds);
      node('i', '', bar).style.setProperty('--fill', 100 * bin.seconds / longest + '%');
      return bar;
    }));
    const fullMonth = bins.length > 7;
    const ticks = fullMonth ? [0, 7, 14, 21, bins.length - 1].map(index => bins[index]) : bins;
    const date = calendarFormat(locale, { day: '2-digit', month: '2-digit', timeZone: zone });
    axis.replaceChildren(...ticks.map(bin => {
      const label = node('small');
      text(label, fullMonth ? date.format(bin.at) : bin.label);
      return label;
    }));
    const time = calendarFormat(locale, { timeZone: zone, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
    detail.hidden = !history.length;
    list.replaceChildren(...history.map(event => {
      const row = node('li');
      text(node('span', '', row), irrigationDate(event.start, now, zone, locale) + ' · ' + time.format(event.start));
      text(node('span', '', row), event.manual ? t('Manuel', 'Manual') : t('Programme', 'Scheduled'));
      text(node('strong', '', row), irrigationDuration(event.seconds));
      return row;
    }));
  }
  return { section, update };
}
