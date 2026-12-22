const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

let MapCard;
global.HTMLElement = class {};
global.customElements = { define: (_name, card) => { MapCard = card; } };
global.window = {};
vm.runInThisContext(fs.readFileSync(
  path.join(__dirname, '..', 'custom_components', 'whats_that_plane', 'www', 'whats-that-plane-map.js'),
  'utf8',
));

function cardWithStatus() {
  const card = Object.create(MapCard.prototype);
  const status = { textContent: '', hidden: true };
  card.shadowRoot = { getElementById: () => status };
  card._config = { entity: 'sensor.visible_flights' };
  card._map = { setView() {} };
  card.mapInitialized = true;
  card.staticElementsDrawn = true;
  card._updateTileLayer = () => {};
  card.drawFlightElements = () => { card.drawCount = (card.drawCount || 0) + 1; };
  return { card, status };
}

test('only redraws for sensor changes and still uses the latest hass object', () => {
  const { card } = cardWithStatus();
  const frames = [];
  global.requestAnimationFrame = (callback) => { frames.push(callback); return frames.length; };
  global.cancelAnimationFrame = () => {};
  const state = { state: '1', attributes: { config: {} } };
  card.hass = { states: { 'sensor.visible_flights': state } };
  frames.shift()();
  const latest = { states: { 'sensor.visible_flights': state }, other: 'changed' };
  card.hass = latest;
  assert.equal(card.drawCount, 1);
  assert.equal(frames.length, 0);
  assert.equal(card._hass, latest);
  card.hass = { states: { 'sensor.visible_flights': { ...state } } };
  frames.shift()();
  assert.equal(card.drawCount, 2);
});

test('retains the last map through missing and unavailable states and recovers', () => {
  const { card, status } = cardWithStatus();
  const entity = 'sensor.visible_flights';
  const state = { state: '1', attributes: { config: {} } };
  card._hass = { states: { [entity]: state } };
  card.updateMap();
  card._hass = { states: {} };
  card.updateMap();
  assert.match(status.textContent, /Entity not found/);
  assert.equal(card._state, state);
  card._hass = { states: { [entity]: { state: 'unavailable', attributes: {} } } };
  card.updateMap();
  assert.match(status.textContent, /last known flights/);
  assert.equal(card.drawCount, 1);
  card._hass = { states: { [entity]: state } };
  card.updateMap();
  assert.equal(status.hidden, true);
  assert.equal(card.drawCount, 2);
});

test('unknown route endpoints do not hide flight paths', () => {
  const { card } = cardWithStatus();
  let hidden = 0;
  card._temporarilyHidePaths = () => { hidden++; };
  card._map.flyTo = () => {};
  card._zoomToOrigin({});
  card._zoomToDestination({});
  assert.equal(hidden, 0);
  card._zoomToOrigin({ origin_latitude: 1, origin_longitude: 2 });
  card._zoomToDestination({ destination_latitude: 1, destination_longitude: 2 });
  assert.equal(hidden, 2);
});

test('shares pending script loads and retries failed loads', async () => {
  const scripts = [];
  global.window = {};
  global.document = {
    createElement: () => ({ remove() { this.removed = true; } }),
    head: { appendChild: (script) => scripts.push(script) },
  };
  const first = Object.create(MapCard.prototype);
  const second = Object.create(MapCard.prototype);
  const load = first._loadScript('leaflet.js');
  assert.equal(second._loadScript('leaflet.js'), load);
  assert.equal(scripts.length, 1);
  scripts[0].onerror(new Error('load failed'));
  await assert.rejects(load, /load failed/);
  assert.equal(scripts[0].removed, true);
  const retry = second._loadScript('leaflet.js');
  assert.equal(scripts.length, 2);
  scripts[1].onload();
  await retry;
});
