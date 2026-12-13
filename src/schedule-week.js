import {node,text} from './card-dom.js';
import {clock,dayLength,profiles} from './schedule-data.js';

const percent = seconds => (seconds/dayLength*100)+'%';

export function mountCalendar(parent,{dayNames,lang,t,describe,temperature,format,tone,openDay,select}) {
  const grid = node('div','week-grid',parent);
  const scale = node('div','week-scale',grid);
  for (let hour=0;hour<=24;hour+=3) {
    const label = node('span',null,scale);
    label.style.top = percent(hour*3600);
    text(label,hour+' h');
  }
  const columns = dayNames.map((name,i) => {
    const button = node('button','week-day',grid);
    button.setAttribute('aria-label',name+' · '+t('Voir la journée','View day'));
    text(button,name.slice(0,3));
    button.onclick = () => openDay(i);
    const column = node('div','week-column',grid);
    return {button,column};
  });
  const marker = node('span','week-now');
  const legend = node('div','week-legend',parent);
  const labels = {
    gap:t('Hors plage','Outside schedule'),fixed:t('Fixe','Fixed'),custom:t('Autre','Other'),
    ...Object.fromEntries(Object.entries(profiles).map(([key,names]) => [key,names[lang]])),
  };
  const short = {home:t('Conf.','Comf.'),away:t('Abs.','Away'),humidite:'Hum.'};
  let previous,pressed;

  // Keep the grid and keyboard focus in place when only the clock or selection changes.
  return (week,now,day,time) => {
    if (week !== previous) {
      previous = week;
      const used = new Set();
      week.forEach((rows,i) => {
        const {column} = columns[i];
        column.replaceChildren();
        for (const {start,end,block} of rows) {
          const key = tone(block);
          used.add(key);
          const cell = node('button','week-slot',column);
          cell.dataset.tone = key;
          cell.style.top = percent(start);
          cell.style.height = percent(end-start);
          cell.title = dayNames[i]+' · '+clock(start)+' – '+clock(end)+' · '+describe(block);
          cell.setAttribute('aria-label',cell.title);
          cell.setAttribute('aria-pressed','false');
          cell.onclick = () => select(i,start);
          if (!block) continue;
          const value = temperature(block);
          const label = Number.isFinite(value) ? format(value)+'°' : describe(block);
          text(node('span','week-value',cell),label);
          if (!Number.isFinite(value) && short[key] && label !== short[key]) text(node('span','week-short',cell),short[key]);
        }
      });
      legend.replaceChildren();
      for (const key of used) {
        const item = node('span',null,legend);
        node('span','dot',item).dataset.tone = key;
        item.append(labels[key]);
      }
    }
    columns.forEach(({button},i) => button.toggleAttribute('data-today',i===now.day));
    if (marker.parentNode !== columns[now.day].column) columns[now.day].column.append(marker);
    marker.style.top = percent(now.time);
    const active = week[now.day].find(row => row.start<=now.time && now.time<row.end);
    // At the minimum grid height, an hour spans about 8 px on either side of the label.
    marker.toggleAttribute('data-midpoint',!!active.block && Math.abs(now.time-(active.start+active.end)/2)<3600);
    const index = week[day].findIndex(row => row.start<=time && time<row.end);
    pressed?.setAttribute('aria-pressed','false');
    pressed = columns[day].column.children[index];
    pressed.setAttribute('aria-pressed','true');
    return week[day][index];
  };
}
