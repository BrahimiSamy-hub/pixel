// Neutral grey textures for the digital menus (public/menu/*.webp). The pages tint them with the
// client's colours (background-blend-mode: hard-light), so mid-grey (128) means "no change".
// Mirrored on both axes, so they tile without a seam.   node scripts/make-menu-textures.mjs
import sharp from 'sharp'

let seed = 7
const random = () => {
  seed = (seed * 16807) % 2147483647
  return seed / 2147483647
}
const grid = Array.from({ length: 65536 }, random)
const at = (x, y) => grid[((y & 255) << 8) | (x & 255)]
const smooth = (t) => t * t * (3 - 2 * t)
function noise(x, y) {
  const xi = Math.floor(x)
  const yi = Math.floor(y)
  const u = smooth(x - xi)
  const v = smooth(y - yi)
  const a = at(xi, yi) + (at(xi + 1, yi) - at(xi, yi)) * u
  const b = at(xi, yi + 1) + (at(xi + 1, yi + 1) - at(xi, yi + 1)) * u
  return a + (b - a) * v
}
const fbm = (x, y, octaves = 4) => {
  let sum = 0
  let size = 0.5
  for (let i = 0; i < octaves; i++, size /= 2) sum += noise(x * 2 ** i + i * 37, y * 2 ** i + i * 91) * size
  return sum
}

async function save(name, width, height, value, quality = 62) {
  const w = width * 2
  const data = Buffer.alloc(w * height * 2)
  for (let y = 0; y < height; y++)
    for (let x = 0; x < width; x++) {
      const v = Math.max(0, Math.min(255, Math.round(value(x, y))))
      for (const yy of [y, height * 2 - 1 - y]) for (const xx of [x, w - 1 - x]) data[yy * w + xx] = v
    }
  const { size } = await sharp(data, { raw: { width: w, height: height * 2, channels: 1 } }).webp({ quality }).toFile(`public/menu/${name}.webp`)
  console.log(name, `${w}x${height * 2}`, `${Math.round(size / 1024)} kB`)
}

// Vertical planks: long fibres, growth rings around a few knots, dark gaps.
const plank = 112
const wood = (x, y) => {
  const n = Math.floor(x / plank)
  const px = x - n * plank
  let dx = px + (fbm(x / 90, y / 260 + n * 9) - 0.5) * 60
  const knotY = 120 + at(n, 3) * 260
  const d = Math.hypot((px - plank * (0.3 + at(n, 5) * 0.4)) * 1.6, (y - knotY) * 0.55)
  dx += 900 / (d + 22)
  const rings = Math.sin(dx * 0.42 + fbm(dx / 14, y / 200) * 9)
  const fibre = noise(x * 0.9 + n * 50, y * 0.018) * 0.6 + noise(x * 2.1, y * 0.05) * 0.4
  const gap = Math.min(px, plank - px)
  return 104 + rings * 17 + (fibre - 0.5) * 78 + (at(n, 8) - 0.5) * 34 - (d < 11 ? 46 : 0) - Math.max(0, 5 - gap) * 21
}

// Crumpled paper: the sum of many folds, lit from the top left.
const folds = Array.from({ length: 95 }, () => {
  const a = random() * Math.PI * 2
  return { x: random() * 420, y: random() * 420, c: Math.cos(a), s: Math.sin(a), reach: 40 + random() * 170, k: (random() - 0.5) * 2 }
})
const height = (x, y) => {
  let h = 0
  for (const f of folds) {
    const across = (x - f.x) * f.c + (y - f.y) * f.s
    const along = (x - f.x) * -f.s + (y - f.y) * f.c
    const fade = Math.max(0, 1 - Math.hypot(across, along) / (f.reach * 1.5))
    h += Math.abs(across) * f.k * fade
  }
  return h
}
const crumple = (x, y) => {
  const h = height(x, y)
  const slope = (h - height(x + 1, y)) * 0.9 + (h - height(x, y + 1)) * 1.1
  return 130 + slope * 9.5 + (noise(x * 1.3, y * 1.3) - 0.5) * 12
}

// Brushed slate: fine vertical scratches over soft clouds.
const slate = (x, y) => 112 + (noise(x * 0.8, y * 0.05) - 0.5) * 62 + (noise(x * 1.7, y * 0.3) - 0.5) * 34 + (fbm(x / 80, y / 80) - 0.47) * 90

// Paper grain, for the receipts and the booklet.
const grain = (x, y) => 128 + (noise(x * 1.1, y * 1.1) - 0.5) * 20 + (noise(x * 0.33, y * 0.4) - 0.5) * 14 + (fbm(x / 70, y / 70) - 0.47) * 24

await Promise.all([save('wood', 448, 500, wood), save('crumple', 420, 420, crumple), save('slate', 320, 420, slate, 50), save('grain', 240, 240, grain, 82)])
