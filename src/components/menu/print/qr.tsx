/* eslint-disable @next/next/no-img-element -- already resized WebP from the Pixel API's file server */
import { create } from 'qrcode'

/**
 * A plain black and white QR code whose centre is left empty for the client's logo.
 * Level H rebuilds up to 30 % of a code; the empty square takes about 9 %, so it still scans
 * when the print is scratched or stained.
 */
export function QrWithLogo({ url, logo, name, tile, className }: { url: string; logo: string | null; name: string; tile: string; className?: string }) {
  const { size, data } = create(url, { errorCorrectionLevel: 'H' }).modules
  // Odd like the code itself, so the square falls exactly on whole modules.
  const hole = Math.round((size * 0.31 - 1) / 2) * 2 + 1
  const start = (size - hole) / 2
  const empty = (at: number) => logo !== null && at >= start && at < start + hole
  let path = ''
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const dark = (column: number) => column < size && data[y * size + column] && !(empty(column) && empty(y))
      if (!dark(x)) continue
      let run = 1
      while (dark(x + run)) run++
      path += `M${x} ${y}h${run}v1h-${run}z`
      x += run
    }
  }
  const percent = (modules: number) => `${(modules / size) * 100}%`
  return (
    <div className={className} style={{ position: 'relative' }}>
      <svg viewBox={`0 0 ${size} ${size}`} shapeRendering="crispEdges" role="img" aria-label={`QR code: ${url}`} style={{ display: 'block', width: '100%' }}>
        <path d={path} fill="#000" />
      </svg>
      {logo && (
        <div
          style={{ position: 'absolute', inset: percent(start + 0.6), display: 'grid', placeItems: 'center', padding: '0.9%', borderRadius: '14%', background: tile, overflow: 'hidden' }}
        >
          <img src={logo} alt={name} style={{ width: '100%', height: '100%', objectFit: 'contain', minHeight: 0 }} />
        </div>
      )}
    </div>
  )
}
