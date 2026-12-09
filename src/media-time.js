export function isMediaPlaying(state) {
  return state === 'playing' || state === 'buffering';
}

// Home Assistant reports a playback position and the instant it last sampled it.
export function mediaPosition(state, now = Date.now()) {
  const a = state?.attributes;
  if (!Number.isFinite(a?.media_position) || a.media_position < 0) return null;
  const duration = Number.isFinite(a.media_duration) && a.media_duration > 0 ? a.media_duration : null;
  const stamp = Date.parse(a.media_position_updated_at);
  const playing = state.state === 'playing' && Number.isFinite(stamp);
  const seconds = Math.min(duration ?? Infinity, a.media_position + (playing ? Math.max(0, now - stamp)/1000 : 0));
  return {position:Math.floor(seconds),duration:duration === null ? null : Math.floor(duration),ticking:playing && (duration === null || seconds < duration)};
}

export function mediaClock(seconds) {
  const hours = Math.floor(seconds/3600), minutes = Math.floor(seconds/60) % 60;
  const prefix = hours ? hours + ':' + String(minutes).padStart(2,'0') : String(minutes);
  return prefix + ':' + String(seconds % 60).padStart(2,'0');
}
