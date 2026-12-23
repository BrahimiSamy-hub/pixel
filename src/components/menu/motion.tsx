'use client'

import { animate, cancelFrame, frame, type MotionValue, springValue } from 'motion'
import { useEffect } from 'react'

/**
 * How the pictures of a menu move, in every design. The markup says what a thing is with
 * data-move; the first picture inside it is what moves:
 *  - dish: a large photo. Swings in from its side, then leans in 3D as the page scrolls.
 *  - spin: a pizza seen from above. The same, but it rolls with the scroll.
 *  - card: a small picture in a grid. Tips up into place, one after the other.
 *  - wide: a banner. Rises and drifts a little.
 *  - stamp, title: text that lands or slides into place, once.
 * Everything goes through springs, so nothing is ever stuck to the finger or stops dead.
 */
export type Move = 'dish' | 'spin' | 'card' | 'wide' | 'stamp' | 'title'

type Item = {
  host: Element
  node: HTMLElement | SVGElement
  move: Move
  /** 0 before it has come in, 1 once in place; a spring takes it past 1 and back. */
  enter: number
  /** Where it is on the screen: -1 at the top, 1 at the bottom, late by a spring. */
  sway: MotionValue<number>
  /** A tilt from the design's own stylesheet, kept under the movement. */
  base: string
}

const sways = new Set<Move>(['dish', 'spin', 'card', 'wide'])
const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

const picturesOf = ({ node }: Item) => (node instanceof HTMLImageElement ? [node] : [...node.querySelectorAll('img')])

function draw({ node, move, enter, sway, base }: Item, side: number) {
  const p = sway.get()
  const out = 1 - enter
  let transform: string
  switch (move) {
    case 'dish':
      transform = `perspective(900px) translate3d(${out * 90 * side}px, ${p * -16 + out * 24}px, 0) rotateX(${p * 11}deg) rotateY(${(p * -15 - out * 62) * side}deg) rotateZ(${(p * 4 + out * 20) * side}deg) scale(${(0.62 + 0.38 * enter) * (1.03 - Math.abs(p) * 0.06)})`
      break
    case 'spin':
      transform = `perspective(900px) translate3d(${out * 90 * side}px, ${p * -12}px, 0) rotateX(${p * 9}deg) rotateZ(${(p * 60 + out * 150) * side}deg) scale(${0.62 + 0.38 * enter})`
      break
    case 'card':
      transform = `perspective(600px) translate3d(0, ${out * 38 - p * 5}px, 0) rotateX(${out * -48 + p * 7}deg) rotateY(${p * -9 * side}deg) scale(${0.72 + 0.28 * enter})`
      break
    case 'wide':
      transform = `translate3d(0, ${out * 34 - p * 8}px, 0) scale(${0.95 + 0.05 * enter})`
      break
    case 'stamp':
      transform = `rotate(${out * 26}deg) scale(${1 + out * 0.9})`
      break
    case 'title':
      transform = `translate3d(${out * -34 * side}px, 0, 0)`
      break
  }
  node.style.transform = base ? `${transform} ${base}` : transform
  node.style.opacity = enter >= 0.6 ? '' : String(Math.max(0, enter / 0.6))
}

export function MenuMotion() {
  useEffect(() => {
    if (still()) return
    const side = getComputedStyle(document.querySelector('main') ?? document.documentElement).direction === 'rtl' ? -1 : 1
    const items = new Map<Element, Item>()
    const live = new Set<Item>()
    let gone = false
    const running = new Set<{ stop: () => void }>()

    const place = (host: Element) => {
      const { top, height } = host.getBoundingClientRect()
      const half = window.innerHeight / 2
      return Math.max(-1, Math.min(1, (top + height / 2 - half) / (half + height / 2)))
    }

    // One read of the page per frame, however many scroll events arrive.
    const follow = () => {
      for (const item of live) if (sways.has(item.move)) item.sway.set(place(item.host))
    }
    const onScroll = () => frame.read(follow)

    for (const marked of document.querySelectorAll<HTMLElement>('[data-move]')) {
      const move = marked.dataset.move as Move
      // What is watched must not be what moves: a photo pushed aside counts as off screen.
      const host = marked instanceof HTMLImageElement ? marked.parentElement! : marked
      const picture = sways.has(move) && host === marked ? host.querySelector<HTMLElement | SVGElement>(':scope > img, :scope > svg') : null
      // A photo cut by its frame moves with the frame, or the frame would show empty corners.
      const frameStyle = getComputedStyle(host)
      const cut = frameStyle.overflow !== 'visible' || frameStyle.clipPath !== 'none'
      const node = host !== marked ? marked : picture && !cut ? picture : host
      const { transform } = getComputedStyle(node)
      const item: Item = { host, node, move, enter: 1, sway: springValue<number>(0, { stiffness: 85, damping: 17, mass: 0.7 }), base: transform === 'none' ? '' : transform }
      const { top, bottom } = host.getBoundingClientRect()
      const p = place(host)
      item.sway.on('change', () => frame.render(() => draw(item, side)))
      if (top > window.innerHeight) {
        item.enter = 0
        item.sway.jump(p)
      } else if (bottom > 0) {
        // Already on screen: it must not vanish to come back, so it leans in from where it is.
        item.sway.set(p)
      } else item.sway.jump(p)
      draw(item, side)
      items.set(host, item)
    }

    // Awake, and loading, well before it shows, asleep once it has left.
    const near = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          const item = items.get(target)!
          if (isIntersecting) {
            live.add(item)
            // Lazy loading looks at where the photo itself is, so it would wait for ever.
            for (const image of picturesOf(item)) image.loading = 'eager'
          } else live.delete(item)
          item.node.style.willChange = isIntersecting ? 'transform' : ''
        }
        follow()
      },
      { rootMargin: '70% 0px' },
    )

    const shown = new IntersectionObserver(
      (entries) => {
        let turn = 0
        for (const { target, isIntersecting, boundingClientRect } of entries) {
          const item = items.get(target)!
          if (!isIntersecting && boundingClientRect.top > 0) continue
          shown.unobserve(target)
          if (item.enter === 1) continue
          const order = turn++
          const start = () => {
            if (gone) return
            const quick = item.move === 'stamp' || item.move === 'title'
            const run = animate(0, 1, {
              type: 'spring',
              visualDuration: quick ? 0.42 : 0.62,
              bounce: item.move === 'wide' || item.move === 'title' ? 0.12 : 0.34,
              delay: Math.min(order * 0.055, 0.4),
              onUpdate: (value) => {
                item.enter = value
                draw(item, side)
              },
              onComplete: () => running.delete(run),
            })
            running.add(run)
          }
          // A picture still on its way would make its entrance unseen.
          const image = picturesOf(item)[0]
          if (!image || image.complete) start()
          else for (const event of ['load', 'error']) image.addEventListener(event, start, { once: true })
        }
      },
      { threshold: 0.12 },
    )

    for (const host of items.keys()) {
      near.observe(host)
      shown.observe(host)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      gone = true
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelFrame(follow)
      near.disconnect()
      shown.disconnect()
      for (const run of running) run.stop()
      for (const { node, sway } of items.values()) {
        sway.destroy()
        node.style.transform = node.style.opacity = node.style.willChange = ''
      }
    }
  }, [])
  return null
}

/** The part of the box an image really covers, whatever its object-fit. */
function painted(image: HTMLImageElement) {
  const box = image.getBoundingClientRect()
  const style = getComputedStyle(image)
  const [top, right, bottom, left] = [style.paddingTop, style.paddingRight, style.paddingBottom, style.paddingLeft].map(parseFloat) as [number, number, number, number]
  // offsetWidth is free of the tilt the picture may have at this moment.
  const width = image.offsetWidth - left - right
  const height = image.offsetHeight - top - bottom
  const x = box.left + box.width / 2 + (left - right) / 2
  const y = box.top + box.height / 2 + (top - bottom) / 2
  const ratio = image.naturalWidth / image.naturalHeight || Number(image.getAttribute('width')) / Number(image.getAttribute('height')) || width / height
  if (style.objectFit !== 'contain') return { x, y, width, height }
  const fit = Math.min(width, height * ratio)
  const [, down = 50] = style.objectPosition.split(' ').map(parseFloat)
  return { x, y: y + ((height - fit / ratio) * (down - 50)) / 100, width: fit, height: fit / ratio }
}

/** Carries a picture from one place to another above everything, the dialog included. */
export function fly(from: HTMLImageElement, to: HTMLImageElement, done: () => void) {
  if (still() || !('showPopover' in from)) {
    done()
    return () => {}
  }
  const start = painted(from)
  const end = painted(to)
  const copy = document.createElement('img')
  // The small one is already loaded; the large one may still be on its way.
  copy.src = from.complete ? from.currentSrc || from.src : to.src
  copy.alt = ''
  copy.popover = 'manual'
  Object.assign(copy.style, {
    position: 'fixed', inset: 'auto', margin: '0', padding: '0', border: '0', background: 'none', overflow: 'visible', pointerEvents: 'none',
    left: `${end.x - end.width / 2}px`, top: `${end.y - end.height / 2}px`, width: `${end.width}px`, height: `${end.height}px`, maxWidth: 'none', maxHeight: 'none', objectFit: 'cover', willChange: 'transform',
  })
  // One scale for both sides: a photo cropped in the list must not look squashed on its way.
  const small = Math.max(start.width / end.width, start.height / end.height)
  document.body.append(copy)
  copy.showPopover()
  const draw = (t: number) => {
    const out = 1 - t
    // An arc rather than a straight line, with a turn in depth half-way.
    const lift = Math.sin(Math.PI * Math.min(1, Math.max(0, t))) * -26
    copy.style.transform = `perspective(1100px) translate3d(${(start.x - end.x) * out}px, ${(start.y - end.y) * out + lift}px, 0) rotateY(${Math.sin(Math.PI * t) * 22}deg) scale(${1 + (small - 1) * out})`
  }
  draw(0)
  let over = false
  const finish = () => {
    if (over) return
    over = true
    done()
    copy.remove()
  }
  const run = animate(0, 1, { type: 'spring', visualDuration: 0.42, bounce: 0.18, onUpdate: draw, onComplete: finish })
  return () => {
    run.stop()
    finish()
  }
}

/** A picture that leans towards the finger, and swings back when it is let go. */
export function useTilt(target: React.RefObject<HTMLElement | null>, key: unknown) {
  useEffect(() => {
    const node = target.current
    if (!node || still()) return
    const x = springValue<number>(0, { stiffness: 170, damping: 14 })
    const y = springValue<number>(0, { stiffness: 170, damping: 14 })
    const paint = () => (node.style.transform = `perspective(800px) rotateX(${x.get()}deg) rotateY(${y.get()}deg)`)
    const render = () => frame.render(paint)
    x.on('change', render)
    y.on('change', render)
    const lean = (event: PointerEvent) => {
      const box = node.getBoundingClientRect()
      x.set(((event.clientY - box.top) / box.height - 0.5) * -26)
      y.set(((event.clientX - box.left) / box.width - 0.5) * 34)
    }
    const rest = () => {
      x.set(0)
      y.set(0)
    }
    node.addEventListener('pointermove', lean)
    for (const end of ['pointerleave', 'pointerup', 'pointercancel']) node.addEventListener(end, rest)
    return () => {
      node.removeEventListener('pointermove', lean)
      for (const end of ['pointerleave', 'pointerup', 'pointercancel']) node.removeEventListener(end, rest)
      cancelFrame(paint)
      x.destroy()
      y.destroy()
      node.style.transform = ''
    }
  }, [target, key])
}

/** The dish sheet comes up on a spring, and goes down quickly. */
export function slideSheet(sheet: HTMLElement, way: 'in' | 'out', done?: () => void) {
  if (still()) {
    done?.()
    return () => {}
  }
  const move = (t: number) => (sheet.style.transform = t === 0 ? '' : `translate3d(0, ${t * 100}%, 0)`)
  const run =
    way === 'in'
      ? animate(1, 0, { type: 'spring', visualDuration: 0.36, bounce: 0, onUpdate: move, onComplete: () => move(0) })
      : animate(0, 1, { duration: 0.22, ease: [0.4, 0, 1, 1], onUpdate: move, onComplete: () => done?.() })
  if (way === 'in') move(1)
  return () => {
    run.stop()
    move(0)
  }
}

/** Scrolls the page to a section: leaves gently, arrives gently, and longer for a longer way. */
export function glide(section: HTMLElement, done: () => void) {
  const from = window.scrollY
  // Read again on the way: the page can still change height above the section.
  const target = () => {
    const top = section.getBoundingClientRect().top + window.scrollY - (parseFloat(getComputedStyle(section).scrollMarginTop) || 0)
    return Math.max(0, Math.min(top, document.documentElement.scrollHeight - window.innerHeight))
  }
  const go = (top: number) => window.scrollTo({ top, behavior: 'instant' })
  if (still()) {
    go(target())
    done()
    return () => {}
  }
  const run = animate(0, 1, {
    duration: Math.min(1.15, 0.5 + Math.abs(target() - from) / 9000),
    ease: [0.5, 0, 0.1, 1],
    onUpdate: (t) => go(from + (target() - from) * t),
    onComplete: done,
  })
  return () => run.stop()
}
