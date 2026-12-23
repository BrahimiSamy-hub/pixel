'use client'
/* eslint-disable @next/next/no-img-element -- already resized WebP from the Pixel API's file server */

import { X } from 'lucide-react'
import { createContext, type ReactNode, use, useMemo, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import type { CardLang } from '@/lib/card-types'
import { dirOf, menuDict } from '@/lib/menu-i18n'
import { Art } from './art'
import type { Dish, Section } from './model'
import { fly, MenuMotion, slideSheet, useTilt } from './motion'
import { Price, Tags } from './parts'
import { sheetPhoto } from './photo'
import styles from './shell.module.css'

type Shell = { openDish: (id: string, from?: HTMLImageElement | null) => void }
const ShellContext = createContext<Shell | null>(null)
const useShell = () => {
  const shell = use(ShellContext)
  if (!shell) throw new Error('Menu parts must be inside <MenuShell>')
  return shell
}

/**
 * What every world shares: the dish detail, as a native dialog (focus, Escape and the
 * back layer come from the browser). Its colours come from the world's --sheet-* variables.
 */
export function MenuShell({ sections, lang, children }: { sections: Section[]; lang: CardLang; children: ReactNode }) {
  const t = menuDict(lang)
  const dishDialog = useRef<HTMLDialogElement>(null)
  const picture = useRef<HTMLElement>(null)
  const stops = useRef<(() => void)[]>([])
  const [dish, setDish] = useState<Dish | null>(null)
  useTilt(picture, dish)

  const shell = useMemo<Shell>(
    () => ({
      openDish: (id, from) => {
        const section = sections.find((candidate) => candidate.items.some((item) => item.id === id))
        const found = section?.items.find((item) => item.id === id)
        if (!section || !found) return
        // Without a photo of its own, a dish borrows its category's.
        flushSync(() => setDish({ ...found, image: found.image ?? section.image }))
        const sheet = dishDialog.current
        if (!sheet || sheet.open) return
        delete sheet.dataset.closing
        sheet.showModal()
        sheet.scrollTop = 0
        const photo = picture.current
        // Measured before the sheet starts to move: the photo flies to where it will end up.
        if (found.image && from && photo instanceof HTMLImageElement) {
          photo.style.visibility = 'hidden'
          stops.current.push(fly(from, photo, () => (photo.style.visibility = '')))
        }
        stops.current.push(slideSheet(sheet, 'in'))
      },
    }),
    [sections],
  )

  const settle = () => {
    for (const stop of stops.current.splice(0)) stop()
  }
  const close = () => {
    const sheet = dishDialog.current
    if (!sheet?.open || 'closing' in sheet.dataset) return
    settle()
    sheet.dataset.closing = ''
    stops.current.push(slideSheet(sheet, 'out', () => sheet.close()))
  }

  // A click on the dialog element itself is a click on the dark area around the sheet.
  const closeOutside = (event: React.MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) close()
  }

  return (
    <ShellContext value={shell}>
      {children}
      <MenuMotion />

      <dialog ref={dishDialog} className={styles.sheet} onClick={closeOutside} onClose={settle} onCancel={(event) => (event.preventDefault(), close())} aria-labelledby="dish-name">
        {dish && (
          <div className={styles.body}>
            <button type="button" className={styles.close} onClick={close} aria-label={t.close}>
              <X size={22} aria-hidden />
            </button>
            {!dish.image && dish.art && (
              <div ref={picture as React.RefObject<HTMLDivElement | null>} className={styles.drawing}>
                <Art name={dish.art} />
              </div>
            )}
            {dish.image && (
              <img key={dish.id} ref={picture as React.RefObject<HTMLImageElement | null>} className={styles.photo} data-cutout={dish.image.cutout || undefined} {...sheetPhoto(dish.image)} alt="" />
            )}
            <div className={styles.text}>
              <Tags tags={dish.tags} lang={lang} className={styles.tags} />
              <h2 id="dish-name" className={styles.name} dir={dirOf(dish.name, lang)}>
                {dish.name}
              </h2>
              {dish.description && (
                <p className={styles.description} dir={dirOf(dish.description, lang)}>
                  {dish.description}
                </p>
              )}
              <div className={styles.price}>
                {!dish.available && <strong className={styles.soldOut}>{t.soldOut}</strong>}
                <Price dish={dish} lang={lang} />
              </div>
            </div>
          </div>
        )}
      </dialog>
    </ShellContext>
  )
}

/** Any dish, in any world: opens its detail. */
export function DishButton({ dish, className, style, children }: { dish: Pick<Dish, 'id' | 'available'>; className?: string; style?: React.CSSProperties; children: ReactNode }) {
  const { openDish } = useShell()
  return (
    <button type="button" className={className} style={style} data-sold-out={!dish.available || undefined} onClick={(event) => openDish(dish.id, event.currentTarget.querySelector('img'))}>
      {children}
    </button>
  )
}
