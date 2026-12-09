// Deterministic SVG keeps the linework crisp at any zoom or pixel density.
export function Contours() {
  return <svg aria-hidden="true" className="contours" viewBox="0 0 900 720" fill="none">
    {Array.from({length: 37}, (_, i) => {
      const r = 68 + i * 12
      const points = Array.from({length: 181}, (_, j) => {
        const a = j * Math.PI / 90
        const w = r * (1 + .11*Math.sin(3*a + r/148) + .043*Math.cos(6*a - r/170) + .024*Math.sin(9*a))
        const x = 486 + w*Math.cos(a) + 64*Math.sin(a*2 + r/160)
        const y = 345 + w*.79*Math.sin(a) - w*.22*Math.cos(a)
        return (j ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1)
      })
      return <path key={i} d={points.join('')+'Z'} stroke="currentColor" strokeWidth={i%5 ? .85 : 1.5}/>
    })}
  </svg>
}
