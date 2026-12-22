'use client'
/* eslint-disable @next/next/no-img-element -- already resized WebP from the Pixel API's file server */

import { X } from 'lucide-react'
import { createContext, type ReactNode, use, useMemo, useRef, useState } from 'react'
import type { CardLang } from '@/lib/card-types'
import { menuDict } from '@/lib/menu-i18n'
import { Art } from './art'
import type { Dish, Section } from './model'
import { Price, Tags } from './parts'
import styles from './shell.module.css'

type Shell = { openDish: (id: string) => void }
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
  const [dish, setDish] = useState<Dish | null>(null)

  const shell = useMemo<Shell>(
    () => ({
      openDish: (id) => {
        const section = sections.find((candidate) => candidate.items.some((item) => item.id === id))
        const found = section?.items.find((item) => item.id === id)
        if (!section || !found) return
        // Without a photo of its own, a dish borrows its category's.
        setDish({ ...found, image: found.image ?? section.image })
        dishDialog.current?.showModal()
      },
    }),
    [sections],
  )

  // A click on the dialog element itself is a click on the dark area around the sheet.
  const closeOutside = (event: React.MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) event.currentTarget.close()
  }

  return (
    <ShellContext value={shell}>
      {children}

      <dialog ref={dishDialog} className={styles.sheet} onClick={closeOutside} aria-labelledby="dish-name">
        {dish && (
          <div className={styles.body}>
            <button type="button" className={styles.close} onClick={() => dishDialog.current?.close()} aria-label={t.close}>
              <X size={22} aria-hidden />
            </button>
            {!dish.image && dish.art && (
              <div className={styles.drawing}>
                <Art name={dish.art} />
              </div>
            )}
            {dish.image && (
              <img key={dish.id} className={styles.photo} data-cutout={dish.image.cutout || undefined} src={dish.image.url} width={dish.image.width} height={dish.image.height} alt="" />
            )}
            <div className={styles.text}>
              <Tags tags={dish.tags} lang={lang} className={styles.tags} />
              <h2 id="dish-name" className={styles.name} dir="auto">
                {dish.name}
              </h2>
              {dish.description && (
                <p className={styles.description} dir="auto">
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
    <button type="button" className={className} style={style} data-sold-out={!dish.available || undefined} onClick={() => openDish(dish.id)}>
      {children}
    </button>
  )
}
