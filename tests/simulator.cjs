const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');

// Exercita os eventos do simulador com uma interface mínima de DOM.
const elements = [];
class Element {
  constructor(attributes = {}) {
    this.attributes = attributes;
    this.dataset = Object.fromEntries(Object.entries(attributes).filter(([k]) => k.startsWith('data-')).map(([k, v]) => [k.slice(5).replace(/-([a-z])/g, (_, c) => c.toUpperCase()), v]));
    this.style = {};
    this.events = {};
  }
  setAttribute(k, v) { this.attributes[k] = v; }
  getAttribute(k) { return this.attributes[k]; }
  addEventListener(k, fn) { this.events[k] = fn; }
  click() { this.events.click(); }
  set innerHTML(html) {
    if (this.attributes.id === 'tint-drawing') {
      for (let i = elements.length - 1; i >= 0; i--) if ('tintGlass' in elements[i].dataset) elements.splice(i, 1);
    }
    parse(html);
  }
}
function parse(html) {
  for (const match of html.matchAll(/<[a-z][^>]*>/gi)) {
    const attrs = Object.fromEntries([...match[0].matchAll(/([\w-]+)="([^"]*)"/g)].map(m => [m[1], m[2]]));
    if (attrs.id || Object.keys(attrs).some(k => k.startsWith('data-'))) elements.push(new Element(attrs));
  }
}
function all(selector) {
  if (selector.startsWith('#')) return elements.filter(e => e.attributes.id === selector.slice(1));
  const [, attr, value] = selector.match(/^\[([^=\]]+)(?:="([^"]*)")?\]$/);
  return elements.filter(e => attr in e.attributes && (value === undefined || e.attributes[attr] === value));
}
const context = vm.createContext({ document: { querySelector: s => all(s)[0], querySelectorAll: all } });
const main = fs.readFileSync('js/script.js', 'utf8');
vm.runInContext(main.match(/const WHATSAPP_NUMBER = .*;/)[0] + '\n' + main.match(/function generateWhatsAppMessage\(message\) \{[\s\S]*?\n\}/)[0], context);
vm.runInContext(fs.readFileSync('js/simulator.js', 'utf8'), context);
parse(vm.runInContext('renderSimulatorSection()', context));
vm.runInContext('initSimulator()', context);
const state = () => JSON.parse(vm.runInContext('JSON.stringify(getSimulation())', context));
const click = selector => all(selector)[0].click();
assert.equal(all('[data-tint-vehicle]').length, 6);
assert.equal(all('[data-tint-glass]').length, 4);
for (const vehicle of ['Sedan', 'SUV', 'Sport', 'Truck', 'Compact', 'CUV']) {
  click(`[data-tint-vehicle="${vehicle}"]`);
  assert.equal(state().vehicle, vehicle);
  const photo = vm.runInContext(`tintPhotos[${JSON.stringify(vehicle)}].file`, context);
  const png = fs.readFileSync(`assets/images/simulator-${photo}.png`);
  assert.equal(png.readUInt32BE(16), 1536);
  assert.equal(png.readUInt32BE(20), 1024);
  assert.equal(all('[data-tint-photo]').length, 3);
  for (const area of ['rearSide', 'frontSide', 'rear', 'windshield']) {
    click(`[data-tint-area="${area}"]`);
    for (const tone of ['G5', 'G20', 'G35', 'G50', 'G70', 'clear']) {
      const before = state().tones;
      click(`[data-tint-tone="${tone}"]`);
      assert.equal(state().tones[area], tone);
      for (const other of Object.keys(before).filter(k => k !== area)) assert.equal(state().tones[other], before[other]);
      assert.equal(all(`[data-tint-tone="${tone}"]`)[0].attributes['aria-pressed'], 'true');
    }
  }
}
click('[data-tint-tone="G5"]');
const dark = all('[data-tint-glass="windshield"]')[0].style.fill;
click('#tint-compare');
assert.notEqual(all('[data-tint-glass="windshield"]')[0].style.fill, dark);
assert.equal(state().tones.windshield, 'G5');
click('#tint-compare');
assert.equal(all('[data-tint-glass="windshield"]')[0].style.fill, dark);
const message = new URL(all('#sim-whatsapp')[0].href).searchParams.get('text');
assert.match(message, /CUV/);
assert.match(message, /Para-brisa: G5/);
click('#tint-reset');
assert.equal(state().vehicle, 'Sedan');
assert.ok(Object.values(state().tones).every(t => t === 'clear'));
assert.ok(all('[data-tint-photo]').every(glass => glass.style.fill === 'rgba(8, 15, 21, 0)'));
const html = fs.readFileSync('index.html', 'utf8');
assert.ok(html.indexOf('src="js/simulator.js"') < html.indexOf('src="js/script.js"'));
assert.ok(main.includes('${renderSimulatorSection()}'));
assert.ok(!main.includes('#sim-tone'));
console.log('OK: 6 veículos × 4 áreas × 6 tonalidades; isolamento entre áreas, comparação, reinício, WhatsApp e carregamento.');
