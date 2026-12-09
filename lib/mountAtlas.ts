import type * as Leaflet from 'leaflet'
import type { locations } from './travel'

// Shared by the lazy-loaded React component and the standalone review file.
// The vector base and coordinates ship together. No tile requests or API keys.
export function mountAtlas(L: typeof Leaflet, host: HTMLElement, svg: string, places: typeof locations) {
  const toolbar = document.createElement('div')
  toolbar.className = 'atlas-toolbar'
  const select = document.createElement('select')
  select.setAttribute('aria-label', 'Find a visited place')
  select.add(new Option('Find a place…', ''))
  const reset = document.createElement('button')
  reset.type = 'button'
  reset.textContent = 'Show all'
  const canvas = document.createElement('div')
  canvas.className = 'atlas-canvas'
  canvas.setAttribute('aria-label', 'Map of visited places')
  canvas.setAttribute('role', 'region')
  const legend = document.createElement('div')
  legend.className = 'atlas-legend'
  for (const [kind, name] of [['regular','Cities & trips'],['mountain','Ski areas'],['park','National parks']]) {
    const item = document.createElement('span')
    item.className = 'atlas-' + kind
    item.textContent = name
    legend.append(item)
  }
  toolbar.append(select, reset)
  host.replaceChildren(toolbar, canvas, legend)
  const bounds: Leaflet.LatLngBoundsExpression = [[-85.05112878,-180],[85.05112878,180]]
  const map = L.map(canvas, {
    zoomSnap: .25, minZoom: 1, maxZoom: 9, scrollWheelZoom: false,
    maxBounds: bounds, maxBoundsViscosity: 1, zoomAnimation: false,
  })
  const frame = L.latLngBounds(places.map(p => L.latLng(p.lat, p.lng)))
  let showingAll = true
  function overview() {
    map.closePopup()
    select.value = ''
    map.fitBounds(frame, { padding: [26, 34], animate: false })
    showingAll = true
  }
  overview()
  // Keep all pins visible on rotation without undoing a visitor's zoom or pan.
  map.on('dragstart zoomstart', () => { showingAll = false })
  map.on('resize', () => {
    if (showingAll && !select.value) overview()
  })
  const vector = new DOMParser().parseFromString(svg, 'image/svg+xml').documentElement
  vector.setAttribute('aria-hidden', 'true')
  L.svgOverlay(vector as unknown as SVGElement, bounds, {
    attribution: '<a href="https://www.naturalearthdata.com/">Natural Earth</a>',
    interactive: false,
  }).addTo(map)
  const sorted = [...places].sort((a, b) => a.name.localeCompare(b.name, 'en'))
  const markers = sorted.map((p, i) => {
    select.add(new Option(p.name, String(i)))
    const marker = L.marker([p.lat,p.lng], {
      title: p.name, alt: p.name, riseOnHover: true,
      icon: L.divIcon({ className: 'atlas-pin atlas-' + p.type, iconSize: [24,24], iconAnchor: [12,12] }),
    }).addTo(map)
    marker.getElement()?.setAttribute('aria-label', p.name)
    marker.bindTooltip(p.name, {direction:'top', offset:[0,-6]})
    marker.bindPopup(p.name, {offset:[0,-6],autoPan:false})
    marker.on('click', () => {
      select.value = String(i)
      map.setView(marker.getLatLng(), Math.max(6,map.getZoom()), {animate:false})
      marker.openPopup()
    })
    return marker
  })
  select.onchange = () => {
    if (!select.value) return overview()
    const marker = markers[Number(select.value)]
    map.setView(marker.getLatLng(), 7, {animate:false})
    marker.openPopup()
  }
  reset.onclick = overview
  return map
}
