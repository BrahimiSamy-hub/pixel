 
import type { CSSProperties } from 'react'
import type { CardLang } from '@/lib/card-types'
import { ensureContrast, mix, onColor } from '@/lib/color'
import { dirOf, menuDict } from '@/lib/menu-i18n'
import { Art, type ArtName } from '../art'
import { chars, lettering } from '../look'
import type { Dish, Section, WorldProps } from '../model'
import { ContactLinks, FooterEnd, Price, ReviewLink, Tags } from '../parts'
import { Brand, Photo } from '../photo'
import { CategoryNav } from '../category-nav'
import { DishButton, MenuShell } from '../shell'
import styles from './comptoir.module.css'

/** A cup seen from above, on its saucer: the coffee turns, the latte art draws itself. */
function CupFromAbove() {
  return (
    <svg className={styles.cup} viewBox="0 0 400 400" aria-hidden>
      <circle cx="200" cy="206" r="188" fill="#000" opacity=".3" />
      <circle cx="200" cy="200" r="188" fill="#f4eee4" />
      <circle cx="200" cy="200" r="188" fill="none" stroke="var(--a)" strokeWidth="7" />
      <circle cx="200" cy="200" r="150" fill="#e3dacb" />
      <path d="M306 128l54-34c14-8 30 12 18 23l-48 42z" fill="#fffaf1" />
      <path d="M312 138l52-34" stroke="#d8cdbb" strokeWidth="6" strokeLinecap="round" />
      <circle cx="204" cy="208" r="128" fill="#000" opacity=".16" />
      <circle cx="200" cy="200" r="126" fill="#fffaf1" />
      <circle cx="200" cy="200" r="110" fill="#3a1c0e" />
      <g className={styles.swirl}>
        <circle cx="200" cy="200" r="104" fill="#7a4522" />
        <path d="M200 96a104 104 0 0 1 104 104c0-46-40-74-84-66s-66 50-50 84 62 34 76 4" fill="none" stroke="#a5673a" strokeWidth="13" strokeLinecap="round" />
        <path d="M200 304A104 104 0 0 1 96 200c0 50 38 80 82 74" fill="none" stroke="#a5673a" strokeWidth="11" strokeLinecap="round" />
        <path d="M118 158c14-26 34-40 58-46M292 236c-10 24-26 40-46 50" stroke="#c98d58" strokeWidth="6" fill="none" strokeLinecap="round" />
      </g>
      <g className={styles.rosetta} fill="none" stroke="#f7e3c4" strokeLinecap="round" strokeWidth="11">
        <path pathLength="1" d="M200 278V128" />
        <path pathLength="1" d="M200 262c-34 2-58-14-62-40 26 0 50 12 62 32 12-20 36-32 62-32-4 26-28 42-62 40" />
        <path pathLength="1" d="M200 220c-28 0-46-14-50-36 22 0 40 12 50 28 10-16 28-28 50-28-4 22-22 36-50 36" />
        <path pathLength="1" d="M200 180c-20 0-32-10-36-28 16 0 28 8 36 20 8-12 20-20 36-20-4 18-16 28-36 28" />
      </g>
    </svg>
  )
}

/** The rings a cup leaves on paper. */
function Stain({ n }: { n: number }) {
  return (
    <svg className={styles.stain} data-n={n % 3} viewBox="0 0 200 200" aria-hidden>
      <path d="M100 14c50 0 86 38 86 87s-38 85-87 85-85-37-85-86 38-86 86-86zm0 9c-43 0-76 34-76 77s32 77 75 77 78-32 78-76-34-78-77-78z" />
      <path d="M100 30a70 70 0 1 1-60 34" fill="none" stroke="currentcolor" strokeWidth="1.6" />
      <circle cx="182" cy="172" r="5" /><circle cx="172" cy="186" r="2.6" />
    </svg>
  )
}

/** One continuous line that loops into cups: printed on the paper, tinted by the client. */
function pattern(color: string) {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='220' height='200' fill='none' stroke='${color}' stroke-width='3' stroke-linecap='round'><path d='M30 70c0 34 14 54 42 54s42-20 42-54c-20 12-64 12-84 0 10-14 74-14 84 0M112 78c22-8 28 26-4 30M50 70c-4-8 36-10 40 0-8 10-30 6-28-2s20-4 16 2'/><path d='M66 46c-10-12 10-18 0-32'/><path d='M150 160c0 22 10 34 27 34s27-12 27-34c-13 8-41 8-54 0 7-9 47-9 54 0M178 144c-7-9 7-13 0-23'/></svg>`
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`
}

export function Comptoir({ menu }: WorldProps) {
  const { settings, media, sections, lang } = menu
  const t = menuDict(lang)
  const { primary, accent } = settings.colors
  const paper = '#f7efe2'
  const ink = ensureContrast(mix(primary, '#1d1512', 0.55), paper, 9)
  const root = {
    ...lettering(settings.font, 'comptoir', lang),
    '--paper': paper,
    '--ink': ink,
    '--a': accent,
    '--on-a': onColor(accent),
    '--a-ink': ensureContrast(accent, paper),
    '--table': mix(accent, '#4a2a18', 0.72),
    '--loops': pattern(mix(accent, paper, 0.72)),
    '--sheet-bg': paper,
    '--sheet-ink': ink,
    '--sheet-accent': ensureContrast(accent, paper),
  } as CSSProperties

  return (
    <div className={styles.page} style={root}>
      <MenuShell sections={sections} lang={lang}>
        <header className={styles.hero}>
          <div className={styles.table}>
            <CupFromAbove />
            <div className={styles.steam} aria-hidden>
              <i />
              <i />
              <i />
            </div>
          </div>
          <div className={styles.napkin}>
            {media.logo && <Brand menu={menu} alt="" />}
            <h1 style={chars(settings.name, 5)} dir={dirOf(settings.name, lang)}>
              {settings.name}
            </h1>
            {settings.tagline && <p dir={dirOf(settings.tagline, lang)}>{settings.tagline}</p>}
          </div>
        </header>

        {sections.length > 0 && <CategoryNav items={sections.map(({ anchor, name }) => ({ anchor, name }))} label={t.categories} tone="light" />}

        <main className={styles.counter}>
          {sections.length === 0 && <p className={styles.empty}>{t.empty}</p>}
          {sections.map((section, index) => (
            <Receipt key={section.id} section={section} index={index} lang={lang} shop={settings.name} />
          ))}
        </main>

        <footer className={styles.footer}>
          <p className={styles.sign} dir={dirOf(settings.name, lang)}>
            {settings.name}
          </p>
          <p dir="auto">
            {settings.address}
            {settings.address && settings.hours && <br />}
            {settings.hours}
          </p>
          <ReviewLink menu={menu} />
          <ContactLinks menu={menu} className={styles.contact} />
          <FooterEnd menu={menu} className={styles.credit} />
        </footer>
      </MenuShell>
    </div>
  )
}

function Receipt({ section, index, lang, shop }: { section: Section; index: number; lang: CardLang; shop: string }) {
  const stars = section.items.filter((dish) => dish.featured)
  const lines = section.items.filter((dish) => !dish.featured)
  return (
    <section id={section.anchor} className={styles.receipt} data-lean={index % 2 ? 'start' : 'end'} aria-labelledby={`${section.anchor}-t`}>
      <div className={styles.paper}>
        <Stain n={index} />
        <p className={styles.stub} aria-hidden>
          <span dir={dirOf(shop, lang)}>{shop}</span>
          <span>N° {String(index + 1).padStart(3, '0')}</span>
        </p>
        <div className={styles.head}>
          <h2 id={`${section.anchor}-t`} style={chars(section.name, 7)} dir={dirOf(section.name, lang)}>
            {section.name}
          </h2>
          <span className={styles.stickerArt} data-move="dish">{section.image ? <Photo image={section.image} size="half" /> : <Art name={section.art} />}</span>
        </div>
        {section.description && (
          <p className={styles.note} dir={dirOf(section.description, lang)}>
            {section.description}
          </p>
        )}

        {stars.length > 0 && (
          <ul className={styles.photos}>
            {stars.map((dish) => (
              <li key={dish.id}>
                <Polaroid dish={dish} art={dish.art ?? section.art} lang={lang} />
              </li>
            ))}
          </ul>
        )}
        <ul className={styles.lines} data-kind={section.kind}>
          {lines.map((dish) => (
            <li key={dish.id}>
              <DishButton dish={dish} className={styles.line}>
                {dish.image && <Photo image={dish.image} size="thumb" />}
                <span className={styles.lineText}>
                  <span className={styles.lineTop}>
                    <strong dir={dirOf(dish.name, lang)}>{dish.name}</strong>
                    <i aria-hidden />
                    {dish.available ? <Price dish={dish} lang={lang} className={styles.price} /> : <em>{menuDict(lang).soldOut}</em>}
                  </span>
                  {dish.description && (
                    <span className={styles.about} dir={dirOf(dish.description, lang)}>
                      {dish.description}
                    </span>
                  )}
                  <Tags tags={dish.tags} lang={lang} className={styles.tags} />
                </span>
              </DishButton>
            </li>
          ))}
        </ul>
        <div className={styles.barcode} aria-hidden />
      </div>
    </section>
  )
}

function Polaroid({ dish, art, lang }: { dish: Dish; art: ArtName; lang: CardLang }) {
  return (
    <DishButton dish={dish} className={styles.polaroid}>
      <span className={styles.tape} aria-hidden />
      <span className={styles.frame} data-move="card">{dish.image ? <Photo image={dish.image} size="card" /> : <Art name={art} />}</span>
      <strong dir={dirOf(dish.name, lang)}>{dish.name}</strong>
      {dish.description && (
        <span className={styles.about} dir={dirOf(dish.description, lang)}>
          {dish.description}
        </span>
      )}
      <Tags tags={dish.tags} lang={lang} className={styles.tags} />
      <span className={styles.stamp} data-move="stamp">{dish.available ? <Price dish={dish} lang={lang} short /> : menuDict(lang).soldOut}</span>
    </DishButton>
  )
}
