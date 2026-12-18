import {node, text} from './card-dom.js';
import {createIcon} from './common.js';
import {bindRuler, mountGraduatedRuler} from './graduated-ruler.js';

// Keep the same transport buttons and volume input across playback transitions.
export function mountAdaptiveMedia(parent, buttons, call) {
  const {powerButton,previous,play,next,mute,down,up} = buttons;
  const keys = node('div','media-keys',parent);
  const toggle = node('button','volume-toggle',keys);
  toggle.type = 'button';
  const icon = createIcon('mdi:volume-high');
  toggle.append(icon);
  play.classList.add('playback');
  keys.append(powerButton,previous,play,next);

  const volume = node('div','media-volume graduated',parent);
  volume.id = 'media-volume';
  toggle.setAttribute('aria-controls',volume.id);
  const symbol = createIcon('mdi:volume-high');
  volume.append(mute,symbol,down,up);
  const ruler = mountGraduatedRuler(volume,{intervals:12,majorEvery:3});
  ruler.setBounds(0,100,1);
  const output = node('output','',volume);
  const updateLevel = bindRuler(ruler.input, (value,editing) => {
    const caption = value == null ? '—' : value + ' %';
    ruler.paint(value ?? 0,caption,editing);
    text(output,caption);
  }, value => call('volume_set',{volume_level:value/100},ruler.input));

  let expanded = false, options;
  function showVolume() {
    const {active,slider,level,disabled,translate} = options;
    volume.hidden = (!active && !expanded) || (!slider && down.hidden);
    toggle.setAttribute('aria-expanded',String(expanded));
    toggle.title = expanded ? translate('Masquer le volume','Hide volume') : translate('Afficher le volume','Show volume');
    toggle.setAttribute('aria-label',toggle.title);
    const percent = level == null ? null : Math.max(0,Math.min(100,Math.round(level*100)));
    updateLevel(percent,disabled || !slider || level == null || volume.hidden,'Volume');
  }
  toggle.addEventListener('click',() => {
    expanded = !expanded;
    showVolume();
  });
  keys.addEventListener('keydown',onKey);
  volume.addEventListener('keydown',onKey);
  function onKey(event) {
    if (event.key === 'Escape' && expanded) {
      event.stopPropagation();
      expanded = false;
      showVolume();
      toggle.focus();
    }
  }
  return {
    update(nextState) {
      options = nextState;
      const {active,disabled,slider} = options;
      // Devices with mute alone keep that single action directly accessible.
      const adjustable = slider || !down.hidden;
      if (!adjustable && !mute.hidden && mute.parentNode !== keys) keys.prepend(mute);
      if (adjustable && mute.parentNode !== volume) volume.prepend(mute);
      toggle.hidden = active || !adjustable;
      toggle.disabled = disabled;
      if (toggle.hidden || disabled) expanded = false;
      icon.icon = !mute.hidden && mute.getAttribute('aria-pressed') === 'true' ? 'mdi:volume-off' : 'mdi:volume-high';
      symbol.hidden = !mute.hidden || !slider;
      ruler.scale.hidden = output.hidden = !slider;
      keys.hidden = ![...keys.children].some(el => !el.hidden);
      showVolume();
    },
  };
}
