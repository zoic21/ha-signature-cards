import { flowStyles } from './flow-styles.js';

export const slotIds = [1, 2, 3, 4, 5, 6];
let nextDiagram = 0;
export function attr(el, key, value) {
  const serialized = String(value);
  if (el.getAttribute(key) !== serialized) el.setAttribute(key, serialized);
}
export function text(el, value) {
  if (el.textContent !== value) el.textContent = value;
}
export function create(tag, className, svg = false) {
  const element = svg ? document.createElementNS('http://www.w3.org/2000/svg', tag) : document.createElement(tag);
  if (className) attr(element, 'class', className);
  return element;
}

const distance = (a,b) => Math.hypot(b[0]-a[0], b[1]-a[1]);
function along(a,b,pixels) {
  const ratio = pixels / (distance(a,b) || 1);
  return [a[0] + (b[0]-a[0])*ratio, a[1] + (b[1]-a[1])*ratio];
}

function streamPath(points) {
  const first = points[0], last = points.at(-1);
  const startTrim = Math.min(7.5,distance(first,points[1])*.34);
  const endTrim = Math.min(7.5,distance(last,points.at(-2))*.34);
  const start = along(first,points[1],startTrim), end = along(last,points.at(-2),endTrim);
  const tip = (point, toward, trim) => {
    const angle = Math.atan2(toward[1]-point[1],toward[0]-point[0])*180/Math.PI;
    const scale = trim / 9;
    return `translate(${point.join(' ')}) rotate(${angle}) scale(${scale} ${Math.sqrt(scale)})`;
  };
  let d = `M${start.join(' ')}`;
  if (points.length === 3) {
    const corner = points[1];
    const radius = Math.min(26,distance(start,corner)*.78,distance(corner,end)*.56);
    const before = along(corner,start,radius), after = along(corner,end,radius);
    d += ` L${before.join(' ')} Q${corner.join(' ')} ${after.join(' ')}`;
  }
  return {d:`${d} L${end.join(' ')}`, forward:tip(end,last,endTrim), reverse:tip(start,first,startTrim)};
}

function createEdge(wires, id) {
  const group = create('g', 'sf-edge', true);
  const defs = create('defs', undefined, true);
  const gradient = create('linearGradient', undefined, true);
  attr(gradient, 'id', id + '-light');
  for (const [offset, opacity] of [['0%','0'],['66%','.88'],['100%','1']]) {
    const stop = create('stop', 'sf-reflection-color', true);
    attr(stop, 'offset', offset); attr(stop, 'stop-opacity', opacity);
    gradient.appendChild(stop);
  }
  const mask = create('mask', undefined, true);
  attr(mask, 'id', id + '-mask');
  attr(mask, 'maskUnits', 'userSpaceOnUse');
  for (const [name,value] of [['x',0],['y',0],['width','100%'],['height','100%']]) attr(mask, name, value);
  const maskStroke = create('path', 'sf-mask-stroke', true);
  mask.appendChild(maskStroke);
  defs.append(gradient, mask);
  const line = create('path', 'sf-line', true);
  const pulses = create('g', 'sf-reflections', true);
  attr(pulses, 'mask', `url(#${id}-mask)`);
  const head = create('path', 'sf-arrow', true);
  attr(head, 'd', 'M-1 -4.8 Q-1 -5.8 .8 -4.8 L7.8 -.8 Q9.2 0 7.8 .8 L.8 4.8 Q-1 5.8 -1 4.8Z');
  attr(head, 'display', 'none');
  group.append(defs, line, pulses, head);
  wires.appendChild(group);
  return {group, line, head, maskStroke, pulses, gradient:id + '-light', particles:[]};
}

export function createFlowView(root) {
  const style = create('style');
  style.textContent = flowStyles;
  const host = create('ha-card');
  const canvas = create('div', 'sf-canvas');
  attr(canvas, 'role', 'group');
  const wires = create('svg', 'sf-wires', true);
  attr(wires, 'aria-hidden', true);
  canvas.append(wires);
  host.append(canvas);
  root.replaceChildren(style, host);
  const current = { host, canvas, nodes: {}, edges: {}, fitTargets: new Set(), middlePosition: 50 };
  const diagramId = 'signature-flow-' + ++nextDiagram;
  const keyMode = event => { if (event.key === 'Tab') attr(canvas, 'data-sf-keyboard', ''); };
  const pointerMode = () => canvas.removeAttribute('data-sf-keyboard');
  document.addEventListener('keydown', keyMode, true);
  document.addEventListener('pointerdown', pointerMode, true);
  current.motionPreference = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)');
  let inViewport = typeof IntersectionObserver !== 'function';
  const progress = particle => {
    const phase = (particle.animation?.currentTime ?? 0)%1000/1000;
    return particle.motionDirection < 0 ? 1-phase : phase;
  };
  const seek = (particle, position) => {
    particle.animation.currentTime = Math.min((particle.motionDirection < 0 ? 1-position : position)*1000,999.9999);
  };
  current.updateMotion = edge => {
    const active = Boolean(edge.direction && !edge.hidden && edge.length && edge.speed);
    const reduced = current.motionPreference?.matches;
    attr(edge.head, 'display', active ? 'inline' : 'none');
    if (active) attr(edge.head, 'transform', edge.direction < 0 ? edge.geometry.reverse : edge.geometry.forward);
    if (!active || reduced) {
      edge.particles.forEach(particle => {
        attr(particle.flow, 'display', 'none');
        if (reduced) {particle.animation?.cancel(); particle.animation = null;}
        else if (particle.animation && particle.animation.playState !== 'paused') particle.animation.pause();
      });
      return;
    }
    if (!inViewport || document.hidden) {
      for (const {animation} of edge.particles) {
        if (animation && animation.playState !== 'paused') animation.pause();
      }
      return;
    }
    const pulseLength = Math.min(24, Math.max(8, edge.length*.6));
    const count = Math.min(edge.demand,Math.max(1,Math.floor(edge.length/(pulseLength+12))));
    const changed = edge.count !== count || edge.spacedLength !== edge.length;
    const anchor = edge.particles[0]?.animation ? progress(edge.particles[0]) : 0;
    while (edge.particles.length < count) {
      const flow = create('g', 'sf-flow', true), reflection = create('rect', 'sf-reflection', true);
      attr(reflection, 'fill', `url(#${edge.gradient})`);
      attr(reflection, 'y', -2.7); attr(reflection, 'height', 5.4); attr(reflection, 'rx', 2.7);
      flow.appendChild(reflection);
      flow.style.setProperty('offset-path', edge.motion);
      edge.pulses.appendChild(flow); edge.particles.push({flow,reflection});
    }
    const direction = edge.direction < 0 ? 'reverse' : 'normal';
    const rate = edge.speed/edge.length;
    edge.particles.forEach((particle,i) => {
      attr(particle.flow, 'display', i < count ? 'inline' : 'none');
      if (i >= count) {
        if (particle.animation && particle.animation.playState !== 'paused') particle.animation.pause();
        return;
      }
      attr(particle.reflection, 'width', pulseLength);
      attr(particle.reflection, 'x', 2.7-pulseLength);
      const position = changed || !particle.animation ? (anchor+i/count)%1 : progress(particle);
      if (!particle.animation) {
        particle.animation = particle.flow.animate([
          {offset:0,offsetDistance:'0%',opacity:0},
          {offset:.12,offsetDistance:'12%',opacity:1},
          {offset:.84,offsetDistance:'84%',opacity:1},
          {offset:1,offsetDistance:'100%',opacity:0},
        ], {duration:1000,iterations:Infinity,easing:'linear',direction});
        particle.motionDirection = edge.direction; particle.rate = null;
        seek(particle, position);
      } else if (particle.motionDirection !== edge.direction || changed) {
        // Reverse in place; count changes retain the first reflection and
        // redistribute the others evenly around it without restarting.
        if (particle.motionDirection !== edge.direction) particle.animation.effect.updateTiming({direction});
        particle.motionDirection = edge.direction; seek(particle, position);
      }
      if (particle.rate !== rate) {particle.animation.updatePlaybackRate(rate); particle.rate = rate;}
      if (particle.animation.playState === 'paused') particle.animation.play();
    });
    edge.count = count; edge.spacedLength = edge.length;
  };
  current.motionChanged = () => Object.values(current.edges).forEach(current.updateMotion);
  current.motionPreference?.addEventListener('change', current.motionChanged);
  // Fit only overflowing numbers. Batch text measurements into one frame.
  current.fitValues = id => {
    if (typeof requestAnimationFrame !== 'function') return;
    (id === undefined ? slotIds : [id]).forEach(key => current.fitTargets.add(key));
    if (current.fitFrame !== undefined) return;
    current.fitFrame = requestAnimationFrame(() => {
      delete current.fitFrame;
      const keys = [...current.fitTargets].filter(key => !current.nodes[key].el.hidden);
      const nodes = keys.map(key => current.nodes[key]);
      current.fitTargets.clear();
      nodes.forEach(node => {node.number.style.fontSize = '';});
      const sizes = nodes.map(node => {
        const width = node.number.getBoundingClientRect().width;
        const available = node.value.parentElement.getBoundingClientRect().width-node.unit.getBoundingClientRect().width-2;
        return width > available && available > 0 ? parseFloat(getComputedStyle(node.value).fontSize)*available/width : null;
      });
      nodes.forEach((node,i) => {if (sizes[i] !== null) node.number.style.fontSize = sizes[i]+'px';});
      current.updateLeftConnections(keys);
    });
  };
  current.updateLeftConnections = (keys = [1,2,3]) => {
    if (!current.center) return;
    const sources = keys.filter(key => [1,2,3].includes(key) && !current.edges[key].hidden &&
      (key === 2 || canvas.classList.contains('sf-narrow')));
    if (!sources.length) return;
    const {x,y} = current.center, left = canvas.getBoundingClientRect().left;
    const routes = sources.map(key => {
      const node = current.nodes[key], row = key === 2 ? y : current.center[key];
      const end = (node.unit.textContent ? node.unit : node.number).getBoundingClientRect().right;
      const start = Math.min(x-10,end-left+12);
      return [key,key === 2 ? [[start,y],[x,y]] : [[start,row],[x,row],[x,y]]];
    });
    routes.forEach(([key,points]) => current.route(key,points));
  };
  // Layout changes measure geometry; horizontal sources also follow their text.
  current.draw = () => {
    // Use the outer width so reduced padding cannot toggle itself on resize.
    const compact = host.getBoundingClientRect().width < 490;
    host.toggleAttribute('data-compact', compact);
    const box = canvas.getBoundingClientRect();
    if (!box.width || !box.height) return;
    // Preserve density breakpoints while the canvas gains 8 horizontal pixels.
    const layoutWidth = box.width - (compact ? 8 : 0);
    canvas.classList.toggle('sf-narrow', layoutWidth < 460);
    canvas.classList.toggle('sf-small', layoutWidth < 352);
    const local = key => {
      const r = current.nodes[key].el.getBoundingClientRect();
      return {left:r.left-box.left, right:r.right-box.left, top:r.top-box.top,
        bottom:r.bottom-box.top, cx:(r.left+r.right)/2-box.left, cy:(r.top+r.bottom)/2-box.top};
    };
    const upper = local(1), lower = local(3), right = local(5);
    const x = box.width/2, y = box.height*current.middlePosition/100;
    current.center = {x,y,1:upper.cy,3:lower.cy};
    attr(wires, 'viewBox', '0 0 '+box.width+' '+box.height);
    const route = current.route = (key, points) => {
      const edge = current.edges[key];
      const geometry = streamPath(points);
      const {d} = geometry;
      if (edge.line.getAttribute('d') === d) return;
      // A moved origin retains the same path to the junction. Anchor the
      // reflection's distance from that end, including after the bend.
      const anchored = edge.length && edge.points?.length === points.length &&
        edge.points.slice(1).every((p,i) => p[0] === points[i+1][0] && p[1] === points[i+1][1]);
      const first = edge.particles[0];
      const remaining = anchored && first?.animation ? (1-progress(first))*edge.length : null;
      attr(edge.line, 'd', d);
      attr(edge.maskStroke, 'd', d);
      const motion = 'path("'+d+'")';
      edge.motion = motion;
      edge.geometry = geometry;
      edge.particles.forEach(particle => particle.flow.style.setProperty('offset-path', motion));
      edge.length = edge.line.getTotalLength();
      edge.points = points;
      if (remaining !== null && edge.length) seek(first,Math.max(0,Math.min(1,1-remaining/edge.length)));
      current.updateMotion(edge);
    };
    const narrow = canvas.classList.contains('sf-narrow');
    if (!current.edges[1].hidden && !narrow) route(1, [[x,upper.bottom],[x,y]]);
    current.updateLeftConnections();
    if (!current.edges[5].hidden) route(5, [[x,y],[right.left,y]]);
    if (!current.edges[3].hidden && !narrow) route(3, [[x,lower.top],[x,y]]);
    for (const id of [4,6]) {
      if (current.edges[id].hidden) continue;
      const r = local(id);
      if (id === 4) {
        // Attach the upper wire to visible content, not its empty detail row.
        // Translate both ends equally so its length and the lower wire stay intact.
        const node = current.nodes[id];
        const inset = Math.max(0,node.label.getBoundingClientRect().top-box.top-r.top);
        const bottom = Math.max(node.number.getBoundingClientRect().bottom,
          node.unit.textContent.trim() ? node.unit.getBoundingClientRect().bottom : -Infinity,
          node.secondary.textContent.trim() ? node.secondary.getBoundingClientRect().bottom : -Infinity)-box.top;
        const shift = Math.max(0,r.bottom-bottom-inset);
        route(id, [[r.cx,r.bottom-shift],[r.cx,right.top-shift]]);
      } else route(id, [[r.cx,r.top],[r.cx,right.bottom]]);
    }
    current.fitValues();
    attr(current.junction, 'cx', x); attr(current.junction, 'cy', y);
  };
  for (const key of slotIds) {
    const el = create('div', 'sf-node sf-slot-'+key);
    const iconBox = create('span', 'sf-icon');
    const icon = create('ha-icon'); icon.setAttribute('aria-hidden', 'true'); iconBox.appendChild(icon);
    iconBox.appendChild(create('ha-ripple'));
    const content = create('span', 'sf-content');
    const label = create('span', 'sf-label');
    const value = create('span', 'sf-value');
    const number = create('span'); const unit = create('span', 'sf-unit'); value.append(number, unit);
    const secondary = create('span', 'sf-secondary');
    for (const target of [el, value, secondary]) target.dataset.pinIndex = String(key);
    content.append(label, value, secondary); el.append(iconBox, content); canvas.appendChild(el);
    current.nodes[key] = {el, icon, label, value, number, unit, secondary, iconBox};
    current.edges[key] = createEdge(wires, diagramId + '-' + key);
  }
  current.junction = create('circle', 'sf-junction', true); attr(current.junction, 'r', 3); wires.appendChild(current.junction);
  if (typeof ResizeObserver === 'function') {
    current.observer = new ResizeObserver(current.draw); current.observer.observe(canvas);
  }
  if (typeof IntersectionObserver === 'function') {
    current.visibilityObserver = new IntersectionObserver(entries => {
      const {intersectionRect} = entries.at(-1);
      const visible = intersectionRect.width > 0 && intersectionRect.height > 0;
      if (inViewport === visible) return;
      inViewport = visible;
      current.motionChanged();
    }, {threshold: Number.EPSILON});
    current.visibilityObserver.observe(host);
  }
  document.addEventListener('visibilitychange', current.motionChanged);
  current.dispose = () => {
    current.observer?.disconnect();
    current.visibilityObserver?.disconnect();
    current.visibilityObserver?.takeRecords();
    document.removeEventListener('visibilitychange', current.motionChanged);
    if (current.fitFrame !== undefined) cancelAnimationFrame(current.fitFrame);
    current.motionPreference?.removeEventListener('change', current.motionChanged);
    document.removeEventListener('keydown', keyMode, true);
    document.removeEventListener('pointerdown', pointerMode, true);
    Object.values(current.edges).forEach(edge => edge.particles.forEach(particle => particle.animation?.cancel()));
  };
  return current;
}
