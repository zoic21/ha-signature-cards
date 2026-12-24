import { node, text } from './card-dom.js';
import { bindActions } from './common.js';

export function mountModeBadge(row, iconBox, host, action) {
  const actionName = typeof action === 'string' ? action : action?.action;
  const badge = node('span', 'mode-badge', iconBox);
  const toggle = actionName && actionName !== 'none' ? node('button', 'mode-toggle', row) : null;
  badge.setAttribute('role', 'img');
  if (toggle) badge.setAttribute('aria-hidden', 'true');

  return (hass, config, french, hasModeButtons = false) => {
    const options = config.mode_badge;
    const state = String(options?.state ?? hass.states?.[config.automation_entity]?.state ?? '').trim().toLowerCase();
    const auto = state === 'on' || state === 'auto';
    const manual = ['off', 'manuel', 'manual'].includes(state);
    badge.hidden = (!auto && !manual) || (hasModeButtons && !options);
    if (toggle) toggle.hidden = badge.hidden;
    if (badge.hidden) return;

    const label = auto ? (french ? 'Automatique' : 'Automatic') : (french ? 'Manuel' : 'Manual');
    badge.dataset.auto = String(auto);
    text(badge, auto ? 'A' : 'M');
    badge.setAttribute('aria-label', label);
    if (toggle) {
      const change = french ? 'Basculer le mode' : 'Switch mode';
      toggle.setAttribute('aria-label', `${label} · ${change}`);
      toggle.title = toggle.getAttribute('aria-label');
      // The toggle covers the icon. Keep thermostat navigation there without
      // redirecting a device command to the automatic-mode entity.
      const navigate = config.type === 'custom:signature-thermostat' && config.hold_action?.action === 'navigate';
      bindActions(toggle, hass, host, config.automation_entity || config.entity, {
        tap_action:action, hold_action:navigate ? config.hold_action : undefined,
      });
    }
  };
}
