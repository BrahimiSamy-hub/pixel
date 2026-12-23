import type { PrintFormat } from './table-cards'

const DPI = 300
const PT_PER_PX = 72 / 96
const PT_PER_MM = 72 / 25.4

/**
 * The file server gives pictures to show, not to read, and a PDF needs to read them. The website's
 * own image service hands out the same pictures from our address.
 */
const readable = (address: string) => {
  const url = new URL(address, location.href)
  return url.origin === location.origin ? url.href : `/_next/image?url=${encodeURIComponent(url.href)}&w=1920&q=75`
}

const jpeg = (canvas: HTMLCanvasElement) =>
  new Promise<ArrayBuffer>((resolve, reject) => canvas.toBlob((blob) => (blob ? resolve(blob.arrayBuffer()) : reject(new Error('empty picture'))), 'image/jpeg', 0.94))

/**
 * The sheets on this page as a PDF at their real size, 300 dots per inch. Cards differ only by
 * their code and number: the rest is stored once, so a hundred tables stay a small file.
 */
export async function makePdf(format: PrintFormat, bleed: number, title: string, progress: (done: number, total: number) => void) {
  const [{ createContext, destroyContext, domToCanvas }, { PDFDocument }] = await Promise.all([import('modern-screenshot'), import('pdf-lib')])
  await Promise.all([document.fonts.ready, ...[...document.images].map((image) => image.decode())])

  const pdf = await PDFDocument.create()
  pdf.setTitle(title)
  const sheets = [...document.querySelectorAll<HTMLElement>('[data-sheet]')]
  const total = document.querySelectorAll('[data-sheet] > article').length
  const pictures = new Map<string, Promise<string>>()
  let base: Awaited<ReturnType<typeof pdf.embedJpg>> | undefined
  let done = 0

  for (const sheet of sheets) {
    const edge = sheet.getBoundingClientRect()
    const height = edge.height * PT_PER_PX
    const page = pdf.addPage([edge.width * PT_PER_PX, height])
    if (bleed > 0) {
      // Where the printer cuts.
      const cut = bleed * PT_PER_MM
      page.setTrimBox(cut, cut, edge.width * PT_PER_PX - cut * 2, height - cut * 2)
    }
    for (const card of sheet.querySelectorAll<HTMLElement>(':scope > article')) {
      const context = await createContext(card, {
        scale: DPI / 96,
        fetchFn: (address) => {
          if (address.startsWith('data:')) return Promise.resolve(address)
          const known = pictures.get(address) ?? read(readable(address))
          pictures.set(address, known)
          return known
        },
      })
      const canvas = await domToCanvas(context)
      destroyContext(context)
      // A card is rarely a whole number of dots: fill the last, half-covered row and column.
      const pen = canvas.getContext('2d')
      pen?.drawImage(canvas, 0, canvas.height - 3, canvas.width, 1, 0, canvas.height - 2, canvas.width, 2)
      pen?.drawImage(canvas, canvas.width - 3, 0, 1, canvas.height, canvas.width - 2, 0, 2, canvas.height)

      const box = card.getBoundingClientRect()
      const left = (box.left - edge.left) * PT_PER_PX
      const bottom = height - (box.bottom - edge.top) * PT_PER_PX
      const wide = box.width * PT_PER_PX
      const tall = box.height * PT_PER_PX
      const own = card.querySelector('[data-own]')?.getBoundingClientRect()
      if (!base || !own) {
        const whole = await pdf.embedJpg(await jpeg(canvas))
        base ??= whole
        page.drawImage(whole, { x: left, y: bottom, width: wide, height: tall })
      } else {
        page.drawImage(base, { x: left, y: bottom, width: wide, height: tall })
        // Whole dots, so the piece falls exactly on the picture under it.
        const dots = canvas.width / box.width
        const x = Math.max(0, Math.floor((own.left - box.left) * dots))
        const y = Math.max(0, Math.floor((own.top - box.top) * dots))
        const piece = document.createElement('canvas')
        piece.width = Math.min(canvas.width - x, Math.ceil(own.width * dots) + 1)
        piece.height = Math.min(canvas.height - y, Math.ceil(own.height * dots) + 1)
        piece.getContext('2d')?.drawImage(canvas, -x, -y)
        const pt = wide / canvas.width
        page.drawImage(await pdf.embedJpg(await jpeg(piece)), { x: left + x * pt, y: bottom + tall - (y + piece.height) * pt, width: piece.width * pt, height: piece.height * pt })
      }
      progress(++done, total)
    }
  }
  return new Blob([new Uint8Array(await pdf.save())], { type: 'application/pdf' })
}

async function read(address: string): Promise<string> {
  // Without this the image service answers in JPEG, which turns see-through logos black.
  const response = await fetch(address, { headers: { Accept: 'image/webp,*/*' } })
  // A card with a hole in it must not reach the printer.
  if (!response.ok) throw new Error(`${response.status} ${address}`)
  const blob = await response.blob()
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result))
    reader.onerror = () => reject(reader.error ?? new Error('unreadable'))
    reader.readAsDataURL(blob)
  })
}
