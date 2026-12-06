const assert = require('node:assert/strict');
const path = require('node:path');
const { test } = require('node:test');
const source = process.env.SIGNATURE_BUBBLE_SOURCE;
const fixture = source && require(path.resolve(source, 'styles/test/browser.cjs')).fixture;
const bundle = path.resolve(__dirname, '../../dist/ha-signature-cards.js');

test('illustrated irrigation zone opens its own mobile dialog and uses live station, program and history data', { skip: !source }, async t => {
  const page = await fixture(t, { prepare: null, viewport: { width: 390, height: 844 }, hasTouch: true });
  await page.setContent('<main style="width: 360px"></main>');
  await page.addScriptTag({ path: bundle, type: 'module' });
  await page.evaluate(() => {
    const now = Date.now();
    const day = 86_400_000;
    const state = (state, attributes = {}) => ({ state, attributes });
    const number = (value, unit, step) => state(value, { min: -6000, max: 6000, step, unit_of_measurement: unit });
    const days = Array.from({ length: 7 }, (_, index) => 'switch.day_' + index);
    const actions = [], queries = [], calendarQueries = [];
    const hass = {
      connection: {}, language: 'fr', config: { time_zone: 'Europe/Paris' }, states: {
        'sensor.moisture': state('23', { unit_of_measurement: '%' }),
        'sensor.ec': state('240', { unit_of_measurement: 'µS/cm' }),
        'calendar.garden': state('on'),
        'binary_sensor.running': state('off'),
        'switch.station': state('on'),
        'switch.logs': state('on', { logging_enabled: true }),
        'switch.program': state('on'),
        'number.duration': number('1800', 's', 60),
        'number.offset': number('90', 'min', 1),
        'select.mode': state('Sunset', { options: ['Fixed', 'Sunrise', 'Sunset'] }),
        'select.restriction': state('None', { options: ['None', 'Odd', 'Even'] }),
        ...Object.fromEntries(days.map(id => [id, state('on')])),
      },
      async callApi(method, url) {
        calendarQueries.push(url);
        return [
          { summary: 'Potager', start: new Date(now + day).toISOString(), end: new Date(now + day).toISOString() },
          { summary: 'Potager', start: new Date(now - 2*day).toISOString(), end: new Date(now - 2*day + 1_200_000).toISOString(), description: 'Run once' },
          { summary: 'Potager', start: new Date(now - 28*day).toISOString(), end: new Date(now - 28*day + 600_000).toISOString() },
          { summary: 'Potager', start: new Date(now - 31*day).toISOString(), end: new Date(now - 31*day + 60_000).toISOString() },
        ];
      },
      async callWS(request) {
        queries.push(request);
        const lu = Math.round(now / 1000) - 7200;
        return {
          'sensor.moisture': [{ s: '20', lu }, { s: '23', lu: lu + 3600 }],
          'sensor.ec': [{ s: '240', lu }],
          'binary_sensor.running': [{ s: 'off', lu }, { s: 'on', lu: lu + 1000 }],
        };
      },
    };
    const config = {
      type: 'custom:signature-irrigation', role: 'zone', name: 'Potager', entity: 'sensor.moisture',
      illustration: 'https://garden.example/plant.webp',
      conductivity_entity: 'sensor.ec', calendar: 'calendar.garden', stations: ['Potager'], logging_entity: 'switch.logs',
      running_entity: 'binary_sensor.running', station_entity: 'switch.station', program_entity: 'switch.program',
      duration_entity: 'number.duration', offset_entity: 'number.offset', start_mode_entity: 'select.mode',
      restriction_entity: 'select.restriction', day_entities: days,
    };
    const card = document.createElement('signature-irrigation');
    card.addEventListener('hass-action', event => actions.push(event.detail.config.tap_action));
    card.hass = hass;
    card.setConfig(config);
    document.querySelector('main').append(card);
    window.zone = { hass, actions, queries, calendarQueries, card, config };
  });
  const card = page.locator('signature-irrigation');
  await card.locator('.access .subtitle').filter({ hasText: /Demain/ }).waitFor();
  assert.equal(await card.locator('ha-card').evaluate(el => el.offsetHeight), 56);
  assert.equal(await page.evaluate(() => window.zone.queries.length), 0);
  await card.locator('.access').click();
  const dialog = card.locator('dialog[open]');
  await dialog.locator('canvas').first().waitFor();
  assert.equal(await dialog.locator('canvas:visible').count(), 2);
  assert.equal(await dialog.evaluate(el => el.offsetWidth), 390);
  assert.deepEqual(await dialog.locator('.history-body .metric strong').allTextContents(), ['2', '30 min', '1 min']);
  assert.equal(await dialog.locator('.history-body .bar').count(), 30);
  assert.equal(await dialog.locator('.history-body .bar.empty').count(), 28);
  assert.equal(await dialog.locator('.history-body .bars.has-mean').count(), 1);
  assert.equal(await dialog.locator('.history-body .axis small').count(), 5);
  const calendarQueries = await page.evaluate(() => window.zone.calendarQueries);
  assert.equal(calendarQueries.length, 1);
  const start = Date.parse(new URL(calendarQueries[0], 'https://garden.example/').searchParams.get('start'));
  assert.ok(Date.now() - start >= 29 * 86_400_000 && Date.now() - start <= 32 * 86_400_000);
  const centerOffset = await dialog.locator('.hero .art').evaluate(art => {
    const image = art.getBoundingClientRect();
    const hero = art.parentElement.getBoundingClientRect();
    return Math.abs(image.top + image.height / 2 - hero.top - hero.height / 2);
  });
  assert.ok(centerOffset <= 1);
  assert.deepEqual(await dialog.locator('ha-dropdown .caption').allTextContents(),
    ['24 h', 'Coucher du soleil', 'Aucune', '30 derniers jours']);
  assert.equal(await dialog.locator('ha-dropdown-item[selected]').count(), 4);
  const daySizes = await dialog.locator('.day').evaluateAll(days => days.map(el => [el.offsetWidth, el.offsetHeight, el.offsetTop]));
  assert.equal(daySizes.length, 7);
  assert.ok(daySizes.every(([width, height, top]) => width >= 44 && height >= 44 && top === daySizes[0][2]));
  assert.match(await dialog.locator('.step output').first().innerText(), /30 min/);
  await dialog.getByRole('button', { name: '5 min' }).click();
  await dialog.getByRole('button', { name: 'Augmenter · Durée' }).click();
  await dialog.getByRole('combobox', { name: 'Départ' }).selectOption('Sunrise');
  await dialog.getByRole('combobox', { name: 'Restriction' }).selectOption('Odd');
  await dialog.getByRole('button', { name: 'Lun' }).click();
  await page.evaluate(() => {
    const { card, hass } = window.zone;
    const states = { ...hass.states, 'binary_sensor.running': { state: 'on',
      attributes: { end_time: new Date(Date.now() + 300_000).toISOString() } } };
    card.hass = { ...hass, states };
  });
  await dialog.getByRole('button', { name: 'Arrêter' }).click();
  assert.equal(await dialog.getByRole('button', { name: '5 min' }).isVisible(), false);
  const { queries, actions } = await page.evaluate(() => ({ queries: window.zone.queries, actions: window.zone.actions }));
  assert.equal(queries.length, 1);
  assert.deepEqual(queries[0].entity_ids, ['sensor.moisture', 'sensor.ec', 'binary_sensor.running']);
  assert.deepEqual(actions.map(action => [action.perform_action || action.action, action.data]), [
    ['opensprinkler.run', { entity_id: 'switch.station', run_seconds: 300 }],
    ['number.set_value', { value: 1860 }],
    ['select.select_option', { option: 'Sunrise' }],
    ['select.select_option', { option: 'Odd' }],
    ['toggle', undefined],
    ['opensprinkler.stop', { entity_id: 'switch.station' }],
  ]);
  await dialog.getByRole('combobox', { name: 'Période des mesures' }).selectOption('6');
  await dialog.getByRole('combobox', { name: 'Période d’arrosage' }).selectOption('1');
  assert.equal(await dialog.locator('ha-dropdown .caption').first().textContent(), '6 h');
  assert.equal(await dialog.locator('ha-dropdown .caption').last().textContent(), 'Hier');
  assert.equal(await dialog.locator('.history-body .bar').count(), 1);
  const measureQueries = await page.evaluate(() => window.zone.queries);
  assert.equal(measureQueries.length, 2);
  assert.equal(Date.parse(measureQueries[1].end_time) - Date.parse(measureQueries[1].start_time), 6 * 3_600_000);
  await page.keyboard.press('Escape');
  await dialog.waitFor({ state: 'hidden' });
  await page.evaluate(() => {
    const { card, config } = window.zone;
    const { conductivity_entity, ...singleSensor } = config;
    card.style.width = '172px';
    card.setConfig({ ...singleSensor, tile_layout: 'square' });
  });
  assert.deepEqual(await card.evaluate(el => el.getGridOptions()), { columns: 6, rows: 2, min_columns: 3, min_rows: 2 });
  assert.equal(await card.evaluate(el => el.getCardSize()), 2);
  assert.equal(await card.locator('ha-card.square').evaluate(el => el.offsetHeight), 120);
  assert.equal(await card.locator('.tile-moisture').innerText(), '23%');
  await card.locator('.access').click();
  await dialog.locator('canvas').first().waitFor();
  assert.equal(await dialog.locator('canvas').count(), 1);
  assert.equal(await dialog.locator('.readings .metric').count(), 2);
});

test('calendar companion shows next and 30-day bars only on its popup route, with one calendar read', { skip: !source }, async t => {
  const page = await fixture(t, { prepare: null, viewport: { width: 390, height: 844 } });
  await page.setContent('<!doctype html><main></main>');
  await page.addScriptTag({ path: bundle, type: 'module' });
  await page.evaluate(() => {
    const now = Date.now(), day = 86_400_000;
    const event = (offset, minutes) => ({
      summary: 'Citronnier',
      start: new Date(now + offset * day).toISOString(),
      end: new Date(now + offset * day + minutes * 60_000).toISOString(),
    });
    const base = {
      type: 'custom:signature-irrigation', calendar: 'calendar.garden', stations: ['Citronnier'],
      logging_entity: 'switch.logs', popup: '#citronnier-details', history_days: 30,
    };
    const hass = {
      connection: {}, language: 'fr', config: { time_zone: 'Europe/Paris' }, states: {
        'calendar.garden': { state: 'on', attributes: {} },
        'switch.logs': { state: 'on', attributes: { logging_enabled: true } },
      },
      async callApi() { window.calendarReads++; return [event(-25, 30), event(-31, 10), event(1, 0)]; },
    };
    window.calendarReads = 0;
    for (const role of ['next', 'history']) {
      const card = document.createElement('signature-irrigation');
      card.setConfig({ ...base, role, ...(role === 'history' ? { history_presentation: 'bars' } : { name: 'Prochain arrosage' }) });
      card.hass = hass;
      document.querySelector('main').append(card);
    }
  });
  const cards = page.locator('signature-irrigation');
  await cards.first().waitFor({ state: 'hidden' });
  await cards.last().waitFor({ state: 'hidden' });
  assert.equal(await page.evaluate(() => window.calendarReads), 0);
  await page.evaluate(() => { location.hash = '#citronnier-details'; });
  const history = cards.last();
  await history.locator('.bar').first().waitFor();
  assert.equal(await cards.first().locator('.name').innerText(), 'Prochain arrosage');
  assert.match(await cards.first().locator('.reading').innerText(), /Demain/);
  assert.equal(await history.locator('.bar').count(), 30);
  assert.deepEqual(await history.locator('.history-body .metric strong').allTextContents(), ['1', '30 min', '1 min']);
  await history.getByRole('combobox', { name: 'Période d’arrosage' }).selectOption('7');
  assert.equal(await history.locator('.bar').count(), 7);
  assert.deepEqual(await history.locator('.history-body .metric strong').allTextContents(), ['0', '0 min', '0 min']);
  await history.evaluate(card => card.setConfig({ ...card._config, show_period_selector: false }));
  assert.equal(await history.getByRole('combobox').count(), 0);
  assert.equal(await history.locator('.bar').count(), 30);
  assert.deepEqual(await history.locator('.history-body .metric strong').allTextContents(), ['1', '30 min', '1 min']);
  assert.equal(await page.evaluate(() => window.calendarReads), 1);
  await page.evaluate(() => { location.hash = ''; });
  await cards.first().waitFor({ state: 'hidden' });
  await history.waitFor({ state: 'hidden' });
});
