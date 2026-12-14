// One drawing per tray. Only the winding changes as the AMS reports new values.
function svg(parent, tag, attributes) {
  const shape = document.createElementNS('http://www.w3.org/2000/svg',tag);
  for (const [key,value] of Object.entries(attributes)) shape.setAttribute(key,value);
  parent.append(shape);
  return shape;
}

export function mountSpoolGraphic(button, index) {
  const image = svg(button,'svg',{class:'reel',viewBox:'0 0 100 100','aria-hidden':true,focusable:false});
  const defs = svg(image,'defs',{});
  // The card's shadow root scopes the paint servers. Each tray needs its own IDs.
  function gradient(name, stops, vertical = false) {
    const id = 'ams-' + index + '-' + name;
    const gradient = svg(defs,'linearGradient',{id,x2:vertical ? 0 : 1,y2:vertical ? 1 : 0});
    for (const [offset,color,opacity = 1] of stops) {
      svg(gradient,'stop',{offset,'stop-color':color,'stop-opacity':opacity});
    }
    return 'url(#' + id + ')';
  }
  const rim = gradient('rim',[[0,'#9398a3'],[.22,'#f8f9fc'],[.6,'#e1e3e9'],[1,'#a5a9b5']]);
  const face = gradient('face',[[0,'#fafbff'],[.48,'#d7dae3'],[1,'#b8bdca']],true);
  const shade = gradient('shade',[[0,'#0a0c1a',.35],[.13,'white',.08],[.26,'white',.38],
    [.41,'white',0],[.74,'#121426',.1],[1,'#111324',.48]],true);
  const turns = svg(defs,'pattern',{id:'ams-turns-'+index,width:2.7,height:100,patternUnits:'userSpaceOnUse'});
  svg(turns,'path',{d:'M1 0V100',stroke:'white','stroke-opacity':.32,'stroke-width':.7});
  svg(turns,'path',{d:'M2 0V100',stroke:'black','stroke-opacity':.12,'stroke-width':.6});

  const drum = svg(image,'g',{transform:'rotate(6 50 50)'});
  const disk = (cx,rx,ry,fill) => svg(drum,'ellipse',{cx,cy:49,rx,ry,fill});
  disk(25,17,42,rim);
  disk(28,16,41,face);
  const core = 14, full = 38;
  const cylinder = radius => `M29 ${49-radius}H72V${49+radius}H29A${radius*.38} ${radius} 0 0 1 29 ${49-radius}Z`;
  svg(drum,'path',{d:cylinder(core),fill:rim});
  const winding = svg(drum,'g',{class:'winding'});
  const layers = ['currentColor','url(#ams-turns-'+index+')',shade].map(fill => svg(winding,'path',{fill}));
  svg(drum,'path',{class:'unknown-winding',d:'M36 35V63H53V35Z',fill:'currentColor'});
  disk(71,18,42,rim);
  disk(75,17,41,face);
  for (const radius of [29,33,37]) {
    const holes = disk(75,radius*.395,radius,'none');
    holes.setAttribute('stroke','#9096a8');
    holes.setAttribute('stroke-width','1.2');
    holes.setAttribute('stroke-dasharray','1.3 2.8');
    holes.setAttribute('opacity','.55');
  }
  disk(75,8.5,20,rim);
  disk(75.5,7.2,17.5,'#737986');
  disk(77,5.7,16,shade);

  let lastPercent, lastColor;
  return ({percent,color}) => {
    if (color !== lastColor) {
      image.style.color = color || 'var(--quiet)';
      lastColor = color;
    }
    if (percent === lastPercent) return;
    lastPercent = percent;
    // The remaining filament is proportional to the annulus area, not to its radius.
    winding.setAttribute('visibility',percent > 0 ? 'visible' : 'hidden');
    if (percent > 0) {
      const radius = Math.sqrt(core ** 2 + (full ** 2 - core ** 2) * percent / 100);
      const d = cylinder(radius);
      for (const layer of layers) layer.setAttribute('d',d);
    }
  };
}
