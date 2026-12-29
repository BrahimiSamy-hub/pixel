'use client'

import Image from 'next/image'
import { useLocale } from 'next-intl'
import { useState } from 'react'
import { type Sign, enseigne, signCatalog } from '@/shared/catalog/enseigne'
import type { Lang } from '@/shared/catalog/core'
import { signImages } from '@/data/sign-images'
import { cn } from '@/lib/cn'

/** Gallery of real signs; one switch lights them all, a click lights one. */
export function SignsGallery() {
  const lang = useLocale() as Lang
  const [lightsOn, setLightsOn] = useState(false)
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-1.5">
          <h3 className="text-2xl font-semibold tracking-[-0.02em]">{enseigne.galleryTitle[lang]}</h3>
          <p className="text-mist">{enseigne.galleryHint[lang]}</p>
        </div>
        <label className="flex items-center gap-3 font-mono text-sm font-bold tracking-[0.12em] uppercase">
          <span className={lightsOn ? 'text-orange' : 'text-mist'}>{enseigne.lightsOn[lang]}</span>
          <input type="checkbox" role="switch" checked={lightsOn} onChange={(e) => setLightsOn(e.target.checked)} className="size-5 accent-orange" />
        </label>
      </div>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(min(16rem,100%),1fr))] gap-4">
        {signCatalog.map((sign) => (
          <SignCard key={sign.id} sign={sign} lit={lightsOn} />
        ))}
      </div>
    </div>
  )
}

function SignCard({ sign, lit }: { sign: Sign; lit: boolean }) {
  // A click only overrides the global switch until the switch moves again.
  const [override, setOverride] = useState<{ lit: boolean; on: boolean } | null>(null)
  const on = override && override.lit === lit ? override.on : lit
  const image = signImages[sign.id]
  if (!image) return null
  const ratio = (sign.pair ? sign.w / 2 : sign.w) / sign.h
  return (
    <button type="button" role="switch" aria-checked={on} aria-label={sign.name} onClick={() => sign.pair && setOverride({ lit, on: !on })} className="group flex flex-col gap-2 text-start">
      <span className="relative block w-full overflow-hidden rounded-card border border-line bg-white" style={{ aspectRatio: ratio }}>
        <Image src={image} alt="" fill sizes="(min-width: 1024px) 320px, 50vw" className="object-cover" style={{ objectPosition: sign.pair ? 'left center' : 'center' }} />
        {sign.pair ? (
          <Image src={image} alt="" fill sizes="(min-width: 1024px) 320px, 50vw" className={cn('object-cover transition-opacity duration-500', on ? 'opacity-100' : 'opacity-0')} style={{ objectPosition: 'right center' }} />
        ) : null}
      </span>
      <span className="text-sm text-mist group-hover:text-white">{sign.name}</span>
    </button>
  )
}
