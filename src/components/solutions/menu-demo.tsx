'use client'

import { Play } from 'lucide-react'
import Image, { type StaticImageData } from 'next/image'
import { type ReactNode, useState } from 'react'
import { cn } from '@/lib/cn'
import { Phone } from './phone'

export type DemoMenu = { slug: string; name: string; image: StaticImageData; qr: ReactNode }

/** Real client menus in a phone: a picture first, the menu itself once the visitor asks for it. */
export function MenuDemo({ menus, locale, labels }: { menus: DemoMenu[]; locale: string; labels: { live: string; try: string; loading: string; scan: string; pick: string } }) {
  const [slug, setSlug] = useState(menus[0]?.slug)
  const [live, setLive] = useState(false)
  const menu = menus.find((item) => item.slug === slug) ?? menus[0]
  if (!menu) return null

  return (
    <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-8 lg:flex-nowrap">
      <Phone className="w-[min(19.5rem,82vw)] shrink-0">
        <Image key={menu.slug} src={menu.image} alt={menu.name} preload={menu === menus[0]} sizes="312px" className="absolute inset-0 size-full object-cover object-top" />
        {live ? (
          <>
            <p role="status" className="sr-only">{labels.loading}</p>
            {/* Laid out at a phone's real width, then scaled down to this frame. */}
            <iframe
              key={`live-${menu.slug}`}
              src={`/m/${menu.slug}/${locale}?demo=1`}
              title={menu.name}
              // A phone shows no scrollbar.
              onLoad={(event) => event.currentTarget.contentDocument?.documentElement.style.setProperty('scrollbar-width', 'none')}
              className="absolute top-0 left-0 h-[844px] w-[390px] origin-top-left"
              style={{ scale: 'calc((min(19.5rem, 82vw) - 1.25rem - 2px) / 390px)' }}
            />
          </>
        ) : (
          <div className="absolute inset-x-0 bottom-0 flex justify-center bg-linear-to-t from-black/85 to-transparent px-4 pt-20 pb-7">
            <button type="button" onClick={() => setLive(true)} className="flex min-h-12 cursor-pointer items-center gap-2.5 rounded-full bg-white px-6 text-base font-bold text-ink transition-transform hover:scale-[1.03]">
              <Play size={16} fill="currentColor" aria-hidden className="flip-rtl text-orange-deep" />
              {labels.try}
            </button>
          </div>
        )}
      </Phone>
      <div className="flex w-full min-w-0 flex-col gap-4 lg:w-44">
        <p className="text-label text-mist">{labels.live}</p>
        <div role="group" aria-label={labels.pick} className="flex flex-wrap gap-2 lg:flex-col">
          {menus.map((item) => (
            <button
              key={item.slug}
              type="button"
              aria-pressed={item === menu}
              onClick={() => setSlug(item.slug)}
              className={cn(
                'min-h-11 cursor-pointer border px-4 text-start text-[0.9375rem] font-semibold transition-colors',
                item === menu ? 'border-orange bg-orange text-ink' : 'border-line bg-ink-2 text-lavender hover:border-line-strong hover:text-white',
              )}
            >
              {item.name}
            </button>
          ))}
        </div>
        <div className="mt-2 hidden flex-col gap-3 lg:flex">
          <div className="w-32 bg-white p-2.5">{menu.qr}</div>
          <p className="text-sm leading-snug text-mist">{labels.scan}</p>
        </div>
      </div>
    </div>
  )
}
