/* eslint-disable @typescript-eslint/no-require-imports -- Load the same TS modules used in the client. */
const assert = require('node:assert/strict')
const { test } = require('node:test')
const { readFileSync } = require('node:fs')
const { JSDOM } = require('jsdom')
const ts = require('typescript')

function clientModule(path) {
  const source = readFileSync(require.resolve(path), 'utf8')
  return ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  }).outputText
}

for (const [width, height] of [[340, 340], [976, 420]]) {
  test('Travel map works without external tiles at ' + width + 'px', () => {
    const dom = new JSDOM('<div id="map"></div>', {runScripts:'outside-only'})
    try {
      const w = dom.window
      w.fetch = w.XMLHttpRequest.prototype.open = () => assert.fail('Unexpected map request')
      const size = {clientWidth:width,clientHeight:height}
      for (const key of Object.keys(size)) {
        Object.defineProperty(w.HTMLElement.prototype, key, {
          get() { return this.classList.contains('atlas-canvas') ? size[key] : 0 },
        })
      }
      w.eval(readFileSync(require.resolve('leaflet'), 'utf8'))
      w.exports = {}
      w.eval(clientModule('../lib/mountAtlas.ts'))
      w.eval(clientModule('../lib/travel.ts'))
      const {mountAtlas, locations} = w.exports
      const host = w.document.querySelector('#map')
      const {svg} = require('../lib/travel-geography.json')
      const map = mountAtlas(w.L, host, svg, locations)
      assert.equal(host.querySelectorAll('.atlas-canvas img,.leaflet-tile').length, 0)
      assert.ok(host.querySelector('svg.leaflet-image-layer path'))
      const pins = host.querySelectorAll('.atlas-pin')
      assert.equal(pins.length, locations.length)
      for (const pin of pins) {
        const x = parseFloat(pin.style.left)
        const y = parseFloat(pin.style.top)
        assert.ok(x > 0 && x < width && y > 0 && y < height, pin.title)
      }
      const picker = host.querySelector('select')
      assert.equal(picker.options.length, locations.length + 1)
      const originalZoom = map.getZoom()
      for (let index = 1; index < picker.options.length; index++) {
        picker.selectedIndex = index
        picker.dispatchEvent(new w.Event('change'))
        assert.equal(host.querySelector('.leaflet-popup-content').textContent, picker.options[index].textContent)
      }
      host.querySelector('.atlas-toolbar button').click()
      assert.equal(picker.value, '')
      assert.equal(map.getZoom(), originalZoom)
      assert.equal(host.querySelector('.leaflet-popup-content'), null)
      size.clientWidth = width === 976 ? 320 : 976
      map.invalidateSize()
      for (const place of locations) {
        assert.ok(map.getBounds().contains([place.lat, place.lng]), place.name)
      }
      picker.selectedIndex = 1
      picker.dispatchEvent(new w.Event('change'))
      size.clientWidth = width
      map.invalidateSize()
      assert.equal(picker.selectedIndex, 1)
      assert.equal(host.querySelector('.leaflet-popup-content').textContent, picker.options[1].textContent)
      map.remove()
    } finally {
      dom.window.close()
    }
  })
}
