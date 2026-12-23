/* eslint-disable @next/next/no-img-element -- already resized WebP from the Pixel API's file server */
import type { CSSProperties } from 'react'
import type { CardLang } from '@/lib/card-types'
import { contrast, ensureContrast, luminance, mix } from '@/lib/color'
import { menuDict } from '@/lib/menu-i18n'
import { Art } from '../art'
import { chars, lettering } from '../look'
import type { Dish, Section, WorldProps } from '../model'
import { ContactLinks, Credit, LangSwitch, Price, ReviewLink, Tags } from '../parts'
import { CategoryNav } from '../category-nav'
import { DishButton, MenuShell } from '../shell'
import styles from './maison.module.css'

const n = (value: number) => value.toFixed(1)

/** One ring of petals around the centre, in fine line. */
function ring(count: number, inner: number, outer: number, spread: number) {
  return Array.from({ length: count }, (_, i) => {
    const at = (radius: number, turn: number) => {
      const angle = ((i + turn) / count) * Math.PI * 2
      return `${n(200 + radius * Math.cos(angle))} ${n(200 + radius * Math.sin(angle))}`
    }
    const middle = inner + (outer - inner) * 0.55
    return `M${at(inner, 0)}Q${at(middle, -spread)} ${at(outer, 0)}Q${at(middle, spread)} ${at(inner, 0)}`
  }).join('')
}
const mandala = [ring(8, 12, 66, 0.55), ring(8, 20, 48, 0.3), ring(16, 58, 104, 0.6), ring(16, 66, 92, 0.32), ring(24, 98, 146, 0.62), ring(24, 106, 134, 0.34), ring(32, 140, 194, 0.64), ring(32, 150, 180, 0.34)]

function Mandala({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 400 400" fill="none" stroke="currentcolor" strokeWidth="1.3" aria-hidden>
      {mandala.map((path, index) => (
        <path key={index} d={path} />
      ))}
      <circle cx="200" cy="200" r="8" />
      <circle cx="200" cy="200" r="197" />
    </svg>
  )
}

/** Eight-pointed stars and crosses, the zellige of the door. */
function zellige(line: string, fill: string) {
  const star = 'M40 6l9.9 10.1H64v14.1L74 40l-10 9.9V64H49.9L40 74l-9.9-10H16V49.9L6 40l10-9.8V16.1h14.1z'
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='80' height='80'><path d='${star}' fill='${fill}' stroke='${line}' stroke-width='2'/><path d='M40 22l5.3 5.2h7.5v7.5L58 40l-5.2 5.3v7.5h-7.5L40 58l-5.3-5.2h-7.5v-7.5L22 40l5.2-5.3v-7.5h7.5z' fill='none' stroke='${line}' stroke-width='1.4'/><path d='M0 0l16 16M80 0L64 16M0 80l16-16M80 80L64 64M40 0v6M40 74v6M0 40h6M74 40h6' stroke='${line}' stroke-width='2'/></svg>`
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`
}

/** A scrolled corner for the gold frame. */
function Corners() {
  return (
    <span className={styles.corners} aria-hidden>
      {[0, 1, 2, 3].map((corner) => (
        <svg key={corner} viewBox="0 0 90 90" fill="none" stroke="currentcolor" strokeWidth="2.4" strokeLinecap="round">
          <path d="M3 88V30C3 12 12 3 30 3h58M12 88V40c0-18 10-28 28-28h48" />
          <path d="M20 58c0-24 14-38 38-38-2 14-10 20-18 18s-6-12 2-11M24 24c14 0 22 8 22 22M20 58c8-2 12-8 10-14" />
          <circle cx="24" cy="24" r="4" fill="currentcolor" />
        </svg>
      ))}
    </span>
  )
}

function Flourish() {
  return (
    <svg className={styles.flourish} viewBox="0 0 240 24" fill="none" stroke="currentcolor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
      <path d="M2 12h70c12 0 14-9 24-9 8 0 9 10 1 10s-6-6-2-6M238 12h-70c-12 0-14-9-24-9-8 0-9 10-1 10s6-6 2-6" />
      <path d="M120 2l8 10-8 10-8-10z" fill="currentcolor" />
    </svg>
  )
}

export function Maison({ menu }: WorldProps) {
  const { settings, media, sections, lang } = menu
  const t = menuDict(lang)
  // Always a deep ground: a light brand colour is darkened rather than refused.
  const { primary } = settings.colors
  const ground = luminance(primary) > 0.05 ? mix(primary, '#080a09', 0.74) : primary
  const gold = contrast(ground, settings.colors.accent) < 3.5 ? ensureContrast(settings.colors.accent, ground, 5) : settings.colors.accent
  const deep = mix(ground, '#000000', 0.42)
  const root = {
    ...lettering(settings.font, 'maison', lang),
    '--ground': ground,
    '--deep': deep,
    '--lift': mix(ground, '#ffffff', 0.07),
    '--gold': gold,
    '--gold-light': mix(gold, '#ffffff', 0.62),
    '--gold-dark': mix(gold, '#3a1e00', 0.42),
    '--tiles': zellige(gold, mix(ground, gold, 0.12)),
    '--sheet-bg': mix(ground, '#ffffff', 0.05),
    '--sheet-ink': '#fbf4e4',
    '--sheet-accent': gold,
  } as CSSProperties

  return (
    <div className={styles.page} style={root}>
      <MenuShell sections={sections} lang={lang}>
        <header className={styles.hero}>
          {media.cover && <img className={styles.cover} src={media.cover} alt="" />}
          <Mandala className={styles.heroMandala} />
          <LangSwitch menu={menu} className={styles.langs} />
          <div className={styles.name}>
            {media.logo && <img src={media.logo} alt="" />}
            <h1 className={styles.foil} style={chars(settings.name, 5)} dir="auto">
              {settings.name}
            </h1>
            <Flourish />
            {settings.tagline && <p dir="auto">{settings.tagline}</p>}
          </div>
          <Corners />
          <div className={styles.doors} aria-hidden>
            <span>
              <i />
            </span>
            <span>
              <i />
            </span>
          </div>
        </header>

        {sections.length > 0 && <CategoryNav items={sections.map(({ anchor, name }) => ({ anchor, name }))} label={t.categories} />}

        <main className={styles.pages}>
          {sections.length === 0 && <p className={styles.empty}>{t.empty}</p>}
          {sections.map((section, index) => (
            <Leaf key={section.id} section={section} index={index} lang={lang} />
          ))}
        </main>

        <footer className={styles.footer}>
          <Mandala className={styles.footerMandala} />
          <p className={`${styles.foil} ${styles.footerName}`} dir="auto">
            {settings.name}
          </p>
          <p dir="auto">
            {settings.address}
            {settings.address && settings.hours && <br />}
            {settings.hours}
          </p>
          <ReviewLink menu={menu} />
          <ContactLinks menu={menu} className={styles.contact} />
          <Credit lang={lang} className={styles.credit} />
        </footer>
      </MenuShell>
    </div>
  )
}

function Leaf({ section, index, lang }: { section: Section; index: number; lang: CardLang }) {
  const stars = section.items.filter((dish) => dish.featured)
  const rows = section.items.filter((dish) => !dish.featured)
  return (
    <section id={section.anchor} className={styles.section} aria-labelledby={`${section.anchor}-t`}>
      <div className={styles.leaf} data-side={index % 2 ? 'start' : 'end'}>
        <Mandala className={styles.leafMandala} />
        <Corners />
        <div className={styles.arch} aria-hidden>
          <span>{section.image ? <img src={section.image.url} alt="" loading="lazy" data-cutout={section.image.cutout || undefined} /> : <Art name={section.art} />}</span>
        </div>
        <h2 id={`${section.anchor}-t`} className={styles.foil} style={chars(section.name, 7)} dir="auto">
          {section.name}
        </h2>
        <Flourish />
        {section.description && (
          <p className={styles.note} dir="auto">
            {section.description}
          </p>
        )}
        {stars.map((dish) => (
          <Signature key={dish.id} dish={dish} section={section} lang={lang} />
        ))}
        <ul className={styles.rows} data-kind={section.kind}>
          {rows.map((dish) => (
            <li key={dish.id}>
              <DishButton dish={dish} className={styles.row}>
                {dish.image && <img src={dish.image.thumb} alt="" loading="lazy" />}
                <span className={styles.rowText}>
                  <span className={styles.rowTop}>
                    <strong dir="auto">{dish.name}</strong>
                    <i aria-hidden />
                    {dish.available ? <Price dish={dish} lang={lang} className={styles.price} /> : <em>{menuDict(lang).soldOut}</em>}
                  </span>
                  {dish.description && (
                    <span className={styles.about} dir="auto">
                      {dish.description}
                    </span>
                  )}
                  <Tags tags={dish.tags} lang={lang} className={styles.tags} />
                </span>
              </DishButton>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/** The dish of the house, on a gold plaque. */
function Signature({ dish, section, lang }: { dish: Dish; section: Section; lang: CardLang }) {
  return (
    <DishButton dish={dish} className={styles.signature}>
      <span className={styles.plate} data-move="dish">{dish.image ? <img src={dish.image.url} data-cutout={dish.image.cutout || undefined} alt="" loading="lazy" /> : <Art name={dish.art ?? section.art} />}</span>
      <span className={styles.signatureText}>
        <Tags tags={dish.tags} lang={lang} className={styles.tags} />
        <strong dir="auto">{dish.name}</strong>
        {dish.description && (
          <span className={styles.about} dir="auto">
            {dish.description}
          </span>
        )}
        {dish.available ? <Price dish={dish} lang={lang} className={styles.price} /> : <em>{menuDict(lang).soldOut}</em>}
      </span>
    </DishButton>
  )
}
