import {mountDialScale} from './dial-scale.js';

// More stops near zero keep the small shares distinct. The dial angle stays linear.
// Share, disc, active marks, percentage text, optional card tint.
const stops = [
  [0,   '#f2edf8', '#b28fce', '#74608b', '#fdfcff'],
  [1,   '#e8dff3', '#aa87c9', '#71598a', '#fbf9fd'],
  [4,   '#d3bdeb', '#956cbd', '#694b89', '#f8f4fc'],
  [10,  '#a984cd', '#8051aa', '#663c88', '#f3edf9'],
  [15,  '#875bb0', '#6c4293', '#5d347f', '#ede4f6'],
  [25,  '#61348b', '#542979', '#512676', '#e7dcf3'],
  [50,  '#482267', '#421f62', '#401a5f', '#dac7ee'],
  [100, '#2e1149', '#2e104b', '#30144a', '#c8a9e3'],
];

function dialColors(share) {
  if (!(share > 0)) return null;
  const percent = Math.min(100,share);
  const end = stops.findIndex(([limit]) => limit >= percent);
  const from = stops[end - 1], to = stops[end];
  const weight = 100 * (percent - from[0]) / (to[0] - from[0]);
  const mix = i => `color-mix(in srgb, ${from[i]}, ${to[i]} ${weight}%)`;
  return {
    disc:mix(1), marks:mix(2), label:mix(3), wash:mix(4),
    symbol:percent >= 12 ? '#fff' : percent >= 6 ? '#381557' : '#664183',
  };
}

export function usesCompactDial(config) {
  return config.fill?.dial === true && config.fill.enabled !== false &&
    config.compact_mode !== 'metrics' && !config.range && !config.commands_only && !config.presence_indicators;
}

// Keep plain readings and their original action targets together under the title.
// Switches, selectors and grouped controls stay in the regular control lane.
export function dialReading(opts) {
  return !opts.type && !opts.group_name && opts.show_state === true &&
    opts.show_background === false && opts.show_icon !== true && (!opts.icon || opts.show_icon === false);
}

export function mountCompactDial(card,iconBox,artwork) {
  const scale = mountDialScale(iconBox,20,5);
  card.classList.add('compact-dial');
  let last;
  return (share,dark) => {
    card.classList.toggle('dark-dial',dark === true);
    // The main artwork renderer refreshes its inline colors on every state change.
    if (share != null) {
      artwork.style.backgroundColor = 'var(--disc)';
      artwork.style.color = 'var(--symbol)';
    }
    if (last === share) return;
    last = share;
    scale.paintDial(share > 0 ? share / 100 : null);
    const colors = dialColors(share);
    card.style.setProperty('--dial-tint',colors ? Math.min(42,4 + Math.sqrt(share)*4)+'%' : '0%');
    for (const key of ['disc','marks','label','wash','symbol']) {
      if (colors) card.style.setProperty('--'+key,colors[key]);
      else card.style.removeProperty('--'+key);
    }
  };
}
