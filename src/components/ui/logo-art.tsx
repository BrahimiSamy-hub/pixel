import { useId } from 'react'
import { cn } from '@/lib/cn'

/**
 * Drawings made from the Pixel P (the exact outline of the logo file). They take the colours of the
 * page's sub-brand, and are never mirrored in Arabic: it is a logo.
 */
const W = 1021.4
const H = 1153.8
const P =
  'M1021.4 337.3L1021.4 661.9L1016.5 666.8L1006.6 676.7L722.1 960.8L698.3 984.5L686.4 996.4L616.3 944.3L581.4 918.2L386.1 761.9L386.1 1153.8L361.7 1141.5L313 1116.7L27.5 971.8L9.2 962.5L0 957.8L0 88.8L25.7 104.8L77 136.9L328.7 294.1L588 83.2L618.1 59.5L687.2 -0L699.1 12L722.9 36L1006.8 322.6L1016.5 332.4Z'

function BrandGradient({ id }: { id: string }) {
  return (
    <linearGradient id={id} x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="var(--color-ember)" />
      <stop offset="0.5" stopColor="var(--color-flame)" />
      <stop offset="1" stopColor="var(--color-amber)" />
    </linearGradient>
  )
}

const CELL = 64
const GAP = 7

/** Corners of the outline, for the point-in-shape test below. */
const corners = [...P.matchAll(/(-?[\d.]+) (-?[\d.]+)/g)].map((m) => [Number(m[1]), Number(m[2])] as const)

function inside(x: number, y: number) {
  let hit = false
  for (let i = 0, j = corners.length - 1; i < corners.length; j = i++) {
    const [xi, yi] = corners[i]!
    const [xj, yj] = corners[j]!
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) hit = !hit
  }
  return hit
}

/** Same "random" value for the same pixel at every render. */
const noise = (a: number, b: number) => {
  const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453
  return v - Math.floor(v)
}

const pixels = Array.from({ length: Math.ceil(H / CELL) }, (_, row) =>
  Array.from({ length: Math.ceil(W / CELL) }, (_, col) => {
    const x = col * CELL
    const y = row * CELL
    if (!inside(x + CELL / 2, y + CELL / 2)) return null
    // From 0 (still in place) at the lower left to 1 (blown away) at the upper right.
    const reach = Math.max(0, (x / W) * 0.75 + (1 - y / H) * 0.55 - 0.52) / 0.78
    const push = reach ** 1.5
    const a = noise(col, row)
    const b = noise(row + 40, col)
    const fixed = (n: number) => Number(n.toFixed(1))
    return {
      key: `${col}-${row}`,
      x: fixed(x + push * (180 + a * 420)),
      y: fixed(y - push * (60 + b * 420) + push * a * 160),
      size: fixed((CELL - GAP) * (1 - push * 0.55)),
      turn: fixed(push * (a - 0.5) * 160),
      fade: fixed(1 - push * 0.5),
    }
  }),
).flat().filter((pixel) => pixel !== null)

/** The P made of pixels, coming apart. */
export function LogoScatter({ label, className }: { label: string; className?: string }) {
  const id = useId()
  return (
    <svg viewBox="-20 -290 1500 1460" role="img" aria-label={label} className={cn('overflow-visible', className)}>
      <defs>
        <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" x2={W} y1="0" y2="0">
          <stop offset="0" stopColor="var(--color-ember)" />
          <stop offset="0.5" stopColor="var(--color-flame)" />
          <stop offset="1" stopColor="var(--color-amber)" />
        </linearGradient>
      </defs>
      <g fill={`url(#${id})`}>
        {pixels.map((pixel) => (
          <rect
            key={pixel.key}
            x={pixel.x}
            y={pixel.y}
            width={pixel.size}
            height={pixel.size}
            opacity={pixel.fade}
            transform={pixel.turn ? `rotate(${pixel.turn} ${pixel.x + pixel.size / 2} ${pixel.y + pixel.size / 2})` : undefined}
          />
        ))}
      </g>
    </svg>
  )
}

/** The P as an empty dotted outline; `full` pours the colour in and ticks it. */
export function LogoFill({ full = false, className }: { full?: boolean; className?: string }) {
  const id = useId()
  return (
    <svg viewBox={`-20 -20 ${W + 40} ${H + 40}`} aria-hidden className={className}>
      <defs>
        <BrandGradient id={id} />
      </defs>
      {full ? (
        <>
          <path d={P} fill={`url(#${id})`} className="logo-pour" />
          <path d="M300 520 455 675 745 385" fill="none" stroke="#0f1010" strokeWidth="78" pathLength="1" className="logo-tick" />
        </>
      ) : (
        <path d={P} fill="none" stroke="var(--color-mist)" strokeWidth="16" strokeDasharray="6 34" strokeLinecap="round" strokeLinejoin="round" />
      )}
    </svg>
  )
}
