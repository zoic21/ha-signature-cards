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

// A single clock serves the playing controls currently visible in the document.
const playbackTargets = new Map();
const visibleTargets = new Set();
let observer, interval;

function syncClock() {
  if (visibleTargets.size && !document.hidden) {
    interval ??= setInterval(tickVisible, 1000);
  } else {
    clearInterval(interval);
    interval = undefined;
  }
}
function tickVisible() {
  if (!document.hidden) for (const target of visibleTargets) playbackTargets.get(target)?.();
}
function tabChanged() {
  tickVisible();
  syncClock();
}

export function watchPlayback(target, refresh) {
  if (!observer) {
    observer = new IntersectionObserver((entries, source) => {
      if (source !== observer) return;
      for (const {target, isIntersecting, intersectionRect} of entries) {
        const callback = playbackTargets.get(target);
        if (!callback) continue;
        if (isIntersecting && intersectionRect.width > 0 && intersectionRect.height > 0) {
          visibleTargets.add(target);
          if (!document.hidden) callback();
        } else visibleTargets.delete(target);
      }
      syncClock();
    }, {threshold:Number.EPSILON});
    document.addEventListener('visibilitychange', tabChanged);
  }
  playbackTargets.set(target,refresh);
  observer.observe(target);
  return () => {
    playbackTargets.delete(target);
    visibleTargets.delete(target);
    observer.unobserve(target);
    if (!playbackTargets.size) {
      observer.disconnect();
      observer = undefined;
      document.removeEventListener('visibilitychange', tabChanged);
    }
    syncClock();
  };
}
