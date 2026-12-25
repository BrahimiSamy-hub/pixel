'use client'

import Image, { type StaticImageData } from 'next/image'
import { type KeyboardEvent, useId, useRef, useState } from 'react'
import { cn } from '@/lib/cn'
import { Till } from './till'

export type TourScreen = { key: string; label: string; text: string; image: StaticImageData }

/** The real screens of the POS, one tab each. On a phone the picture scrolls sideways, to stay readable. */
export function PosTour({ screens, label }: { screens: TourScreen[]; label: string }) {
  const [index, setIndex] = useState(0)
  const id = useId()
  const tabs = useRef<(HTMLButtonElement | null)[]>([])

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const forward = getComputedStyle(event.currentTarget).direction === 'rtl' ? 'ArrowLeft' : 'ArrowRight'
    const back = forward === 'ArrowRight' ? 'ArrowLeft' : 'ArrowRight'
    const last = screens.length - 1
    const next = { [forward]: index === last ? 0 : index + 1, [back]: index === 0 ? last : index - 1, Home: 0, End: last }[event.key]
    if (next === undefined) return
    event.preventDefault()
    setIndex(next)
    tabs.current[next]?.focus()
  }

  return (
    <div>
      <div role="tablist" aria-label={label} onKeyDown={onKeyDown} className="mb-8 flex flex-wrap gap-2">
        {screens.map((screen, i) => (
          <button
            key={screen.key}
            ref={(node) => {
              tabs.current[i] = node
            }}
            type="button"
            role="tab"
            id={`${id}-tab-${i}`}
            aria-selected={i === index}
            aria-controls={`${id}-panel-${i}`}
            tabIndex={i === index ? 0 : -1}
            onClick={() => setIndex(i)}
            className={cn(
              'min-h-11 cursor-pointer border px-5 text-[0.9375rem] font-semibold transition-colors',
              i === index ? 'border-orange bg-orange text-ink' : 'border-line bg-ink-2 text-lavender hover:border-line-strong hover:text-white',
            )}
          >
            {screen.label}
          </button>
        ))}
      </div>
      {screens.map((screen, i) => (
        <div key={screen.key} role="tabpanel" id={`${id}-panel-${i}`} aria-labelledby={`${id}-tab-${i}`} hidden={i !== index}>
          <p className="mb-7 max-w-3xl text-lg leading-relaxed text-lavender">{screen.text}</p>
          <div tabIndex={0} role="group" aria-label={screen.label} className="-mx-4 overflow-x-auto px-4 pb-3 md:mx-0 md:overflow-visible md:px-0">
            <Till className="w-[44rem] md:w-full">
              <Image src={screen.image} alt={screen.label} sizes="(min-width: 80rem) 1200px, (min-width: 48rem) 92vw, 704px" className="h-auto w-full" />
            </Till>
          </div>
        </div>
      ))}
    </div>
  )
}
