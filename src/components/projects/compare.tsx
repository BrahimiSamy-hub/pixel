'use client'

import Image, { type StaticImageData } from 'next/image'
import { useState } from 'react'

const sizes = '(min-width: 1360px) 1280px, 100vw'

/**
 * Two versions of the same page under one slider: a native range input over the picture, so it
 * works with a finger, a mouse and the arrow keys. Always left to right: V1 left, V2 right.
 */
export function Compare({ before, after, label, beforeAlt, afterAlt }: { before: StaticImageData; after: StaticImageData; label: string; beforeAlt: string; afterAlt: string }) {
  const [at, setAt] = useState(50)
  const tag = 'pointer-events-none absolute top-3 rounded-md px-3 py-1.5 text-sm leading-none font-bold sm:top-5 sm:text-base'
  return (
    <div dir="ltr" className="relative overflow-hidden rounded-tile border border-line bg-white select-none">
      <Image src={after} alt={afterAlt} sizes={sizes} className="h-auto w-full" draggable={false} />
      <Image src={before} alt={beforeAlt} sizes={sizes} className="absolute inset-0 size-full" style={{ clipPath: `inset(0 ${100 - at}% 0 0)` }} draggable={false} />
      <span className={`${tag} left-3 bg-ink text-white transition-opacity sm:left-5`} style={{ opacity: at < 12 ? 0 : 1 }} aria-hidden>
        V1
      </span>
      <span className={`${tag} right-3 bg-orange text-ink transition-opacity sm:right-5`} style={{ opacity: at > 88 ? 0 : 1 }} aria-hidden>
        V2
      </span>
      <input
        type="range"
        min={0}
        max={100}
        value={at}
        onChange={(event) => setAt(Number(event.target.value))}
        aria-label={label}
        aria-valuetext={`V1 ${at} %, V2 ${100 - at} %`}
        className="peer absolute inset-0 z-10 m-0 size-full cursor-ew-resize touch-pan-y opacity-0"
      />
      <span className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-orange peer-focus-visible:[&>span]:outline-3" style={{ left: `${at}%` }} aria-hidden>
        <span className="absolute top-1/2 left-1/2 flex size-11 -translate-1/2 items-center justify-center rounded-full bg-orange text-ink outline-offset-3 outline-ink shadow-lg">
          <svg viewBox="0 0 24 24" className="size-6 fill-none stroke-current stroke-2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m9 7-5 5 5 5M15 7l5 5-5 5" />
          </svg>
        </span>
      </span>
    </div>
  )
}
