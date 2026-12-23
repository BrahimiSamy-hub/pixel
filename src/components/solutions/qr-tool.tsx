'use client'

import { Download, ImagePlus, Link2, Wifi, X } from 'lucide-react'
import { create } from 'qrcode'
import { useId, useMemo, useState } from 'react'
import { WhatsAppIcon } from '@/components/ui/brand-icons'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/cn'
import { linkText, whatsappText, wifiText } from '@/lib/qr-text'

const kinds = ['link', 'whatsapp', 'wifi'] as const
type Kind = (typeof kinds)[number]
const icons = { link: Link2, whatsapp: WhatsAppIcon, wifi: Wifi }

export type QrToolLabels = Record<
  'kind' | 'link' | 'whatsapp' | 'wifi' | 'url' | 'phone' | 'message' | 'network' | 'password' | 'logo' | 'logoHint' | 'removeLogo' | 'badLogo' | 'empty' | 'tooLong' | 'preview' | 'png' | 'svg',
  string
>

type Logo = { src: string; ratio: number }

/** The logo as a small PNG: it is embedded in the SVG, and a phone photo would make a huge file. */
async function readLogo(file: File): Promise<Logo> {
  const address = URL.createObjectURL(file)
  try {
    const image = new Image()
    image.src = address
    await image.decode()
    // An SVG may have no size of its own.
    const [width, height] = [image.naturalWidth || 512, image.naturalHeight || 512]
    const scale = 512 / Math.max(width, height)
    const canvas = document.createElement('canvas')
    canvas.width = Math.max(1, Math.round(width * scale))
    canvas.height = Math.max(1, Math.round(height * scale))
    canvas.getContext('2d')!.drawImage(image, 0, 0, canvas.width, canvas.height)
    return { src: canvas.toDataURL('image/png'), ratio: width / height }
  } finally {
    URL.revokeObjectURL(address)
  }
}

const MARGIN = 4

/** The code as SVG text, with an empty square in the middle for the logo; null when the text is too long. */
function drawQr(text: string, logo: Logo | null): string | null {
  let modules: ReturnType<typeof create>['modules']
  try {
    modules = create(text, { errorCorrectionLevel: 'H' }).modules
  } catch {
    return null
  }
  const { size, data } = modules
  // About 7 % of the code; level H rebuilds up to 30 %.
  const hole = Math.round((size * 0.27 - 1) / 2) * 2 + 1
  const start = (size - hole) / 2
  const inside = (at: number) => logo !== null && at >= start && at < start + hole
  let path = ''
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      if (data[y * size + x] && !(inside(x) && inside(y))) path += `M${x + MARGIN} ${y + MARGIN}h1v1h-1z`
    }
  }
  const full = size + MARGIN * 2
  let picture = ''
  if (logo) {
    const box = hole - 1
    const width = logo.ratio >= 1 ? box : box * logo.ratio
    const height = logo.ratio >= 1 ? box / logo.ratio : box
    picture = `<image href="${logo.src}" x="${(full - width) / 2}" y="${(full - height) / 2}" width="${width}" height="${height}"/>`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${full} ${full}" width="${full * 10}" height="${full * 10}"><rect width="${full}" height="${full}" fill="#fff"/><path d="${path}" fill="#000" shape-rendering="crispEdges"/>${picture}</svg>`
}

function save(blob: Blob, name: string) {
  const link = document.createElement('a')
  link.href = URL.createObjectURL(blob)
  link.download = name
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 10_000)
}

async function savePng(svg: string, name: string) {
  const image = new Image()
  image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
  await image.decode()
  // A whole number of pixels per square keeps every edge sharp; about 1 500 px in all.
  const squares = image.naturalWidth / 10
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = squares * Math.ceil(1500 / squares)
  const context = canvas.getContext('2d')!
  context.drawImage(image, 0, 0, canvas.width, canvas.height)
  const blob = await new Promise<Blob | null>((done) => canvas.toBlob(done, 'image/png'))
  if (blob) save(blob, name)
}

const field = 'min-h-13 w-full border border-line bg-ink px-4 text-base text-white focus:border-orange focus:outline-none'

/** Free QR code maker. Everything happens in the browser: nothing typed here is sent anywhere. */
export function QrTool({ labels: t }: { labels: QrToolLabels }) {
  const id = useId()
  const [kind, setKind] = useState<Kind>('link')
  const [form, setForm] = useState({ url: '', phone: '', message: '', network: '', password: '' })
  const [logo, setLogo] = useState<Logo | null>(null)
  const [badLogo, setBadLogo] = useState(false)

  const text = kind === 'link' ? linkText(form.url) : kind === 'whatsapp' ? whatsappText(form.phone, form.message) : wifiText(form.network, form.password)
  const svg = useMemo(() => (text ? drawQr(text, logo) : null), [text, logo])
  const name = `qr-code-${kind}`

  const input = (key: keyof typeof form, label: string, props: React.ComponentProps<'input'> = {}) => (
    <label className="flex flex-col gap-2 text-[0.9375rem] font-semibold">
      {label}
      <input {...props} value={form[key]} onChange={(event) => setForm({ ...form, [key]: event.target.value })} autoComplete="off" className={field} />
    </label>
  )

  return (
    <div className="grid w-full gap-px border border-line bg-line sm:grid-cols-[1.15fr_1fr]">
      <div className="flex min-w-0 flex-col gap-5 bg-ink-2 p-5 sm:p-7">
        <div role="group" aria-label={t.kind} className="grid grid-cols-3 gap-2">
          {kinds.map((key) => {
            const Icon = icons[key]
            return (
              <button
                key={key}
                type="button"
                aria-pressed={kind === key}
                onClick={() => setKind(key)}
                className={cn(
                  'flex min-h-18 cursor-pointer flex-col items-center justify-center gap-1.5 border text-sm font-bold transition-colors',
                  kind === key ? 'border-orange bg-orange text-ink' : 'border-line bg-ink text-lavender hover:border-line-strong hover:text-white',
                )}
              >
                <Icon size={20} aria-hidden />
                {t[key]}
              </button>
            )
          })}
        </div>
        {kind === 'link' && input('url', t.url, { type: 'url', inputMode: 'url', dir: 'ltr', placeholder: 'instagram.com/…' })}
        {kind === 'whatsapp' && (
          <>
            {input('phone', t.phone, { type: 'tel', dir: 'ltr', placeholder: '0770 00 00 00' })}
            {input('message', t.message, { type: 'text', dir: 'auto' })}
          </>
        )}
        {kind === 'wifi' && (
          <>
            {input('network', t.network, { type: 'text', dir: 'auto' })}
            {input('password', t.password, { type: 'text', dir: 'ltr' })}
          </>
        )}
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-3">
            <label
              htmlFor={`${id}-logo`}
              className="flex min-h-13 min-w-0 flex-1 cursor-pointer items-center gap-3 border border-dashed border-line-strong px-4 text-[0.9375rem] font-semibold text-lavender transition-colors focus-within:border-orange hover:border-orange hover:text-white"
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- the visitor's own file, already small */}
              {logo ? <img src={logo.src} alt="" className="size-8 shrink-0 bg-white object-contain p-0.5" /> : <ImagePlus size={20} aria-hidden className="shrink-0 text-orange" />}
              {t.logo}
              <input
                id={`${id}-logo`}
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={(event) => {
                  const file = event.target.files?.[0]
                  event.target.value = ''
                  if (!file) return
                  setBadLogo(false)
                  readLogo(file).then(setLogo, () => setBadLogo(true))
                }}
              />
            </label>
            {logo ? (
              <button type="button" onClick={() => setLogo(null)} aria-label={t.removeLogo} className="flex size-13 cursor-pointer items-center justify-center border border-line text-mist hover:text-white">
                <X size={18} aria-hidden />
              </button>
            ) : null}
          </div>
          <p role={badLogo ? 'alert' : undefined} className={cn('text-sm', badLogo ? 'text-orange-light' : 'text-mist')}>
            {badLogo ? t.badLogo : t.logoHint}
          </p>
        </div>
      </div>
      <div className="flex min-w-0 flex-col items-center justify-center gap-5 bg-ink p-5 sm:p-7">
        <div className="aspect-square w-full max-w-72 bg-white">
          {svg ? (
            // eslint-disable-next-line @next/next/no-img-element -- drawn here, nothing to optimise
            <img src={`data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`} alt={t.preview} data-qr className="size-full" />
          ) : (
            <p role="status" className="flex size-full items-center justify-center border-8 border-white bg-paper p-8 text-center text-[0.9375rem] font-semibold text-balance text-stone">
              {text ? t.tooLong : t.empty}
            </p>
          )}
        </div>
        <div className="grid w-full max-w-72 grid-cols-2 gap-2.5">
          <Button size="sm" className="gap-2 ps-3 pe-6" disabled={!svg} onClick={() => svg && savePng(svg, `${name}.png`)} aria-label={t.png}>
            <Download size={16} aria-hidden className="shrink-0" /> PNG
          </Button>
          <Button size="sm" className="gap-2 ps-3 pe-6" variant="secondary" disabled={!svg} onClick={() => svg && save(new Blob([svg], { type: 'image/svg+xml' }), `${name}.svg`)} aria-label={t.svg}>
            <Download size={16} aria-hidden className="shrink-0" /> SVG
          </Button>
        </div>
      </div>
    </div>
  )
}
