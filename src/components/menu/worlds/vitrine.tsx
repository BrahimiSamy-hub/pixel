 
import type { CSSProperties } from 'react'
import type { CardLang } from '@/lib/card-types'
import { contrast, ensureContrast, mix, onColor } from '@/lib/color'
import { dirOf, menuDict } from '@/lib/menu-i18n'
import { Art } from '../art'
import { chars, lettering } from '../look'
import type { Dish, Section, WorldProps } from '../model'
import { ContactLinks, FooterEnd, Price, ReviewLink, Tags } from '../parts'
import { Brand, Photo } from '../photo'
import { CategoryNav } from '../category-nav'
import { DishButton, MenuShell } from '../shell'
import styles from './vitrine.module.css'

/** Icing running down: each drop grows on its own. */
const drops = [
  [0, 40, 60], [46, 34, 128], [86, 44, 74], [134, 30, 164], [170, 46, 92], [220, 32, 58], [256, 40, 142], [300, 34, 84], [338, 44, 116], [386, 34, 62],
] as const
function Drip() {
  return (
    <svg className={styles.drip} viewBox="0 0 420 190" preserveAspectRatio="none" aria-hidden>
      <path d="M0 0h420v44c-12 12-24 12-34 0-10 14-34 14-46 0-10 12-28 12-40 0-12 14-32 14-44 0-10 10-24 10-36 0-14 14-36 14-50 0-10 10-26 10-36 0-12 14-34 14-48 0-12 10-26 10-40 0-14 12-32 12-46 0z" fill="var(--choc)" />
      {drops.map(([x, w, h], i) => (
        <g key={i} className={styles.drop} style={{ '--i': i } as CSSProperties}>
          <rect x={x} y="0" width={w} height={h} rx={w / 2} fill="var(--choc)" />
          <rect x={x + w * 0.2} y={h * 0.5} width={w * 0.16} height={h * 0.32} rx={w * 0.08} fill="#fff" opacity=".34" />
        </g>
      ))}
      <path d="M0 8h420" stroke="#fff" strokeWidth="5" opacity=".16" />
    </svg>
  )
}

export function Vitrine({ menu }: WorldProps) {
  const { settings, media, sections, lang } = menu
  const t = menuDict(lang)
  const { primary } = settings.colors
  const choc = mix(primary, '#1c0d06', 0.35)
  const accent = contrast(choc, settings.colors.accent) < 2.4 ? '#f0b46c' : settings.colors.accent
  const cream = mix(accent, '#fff6ea', 0.84)
  const root = {
    ...lettering(settings.font, 'vitrine', lang),
    '--p': primary,
    '--choc': choc,
    '--deep': mix(primary, '#120804', 0.62),
    '--a': accent,
    '--on-a': onColor(accent),
    '--cream': cream,
    '--ink': ensureContrast(choc, cream, 8),
    '--glow': mix(accent, '#ffffff', 0.55),
    '--sheet-bg': cream,
    '--sheet-ink': ensureContrast(choc, cream, 8),
    '--sheet-accent': ensureContrast(accent, cream),
    '--sheet-radius': '26px',
  } as CSSProperties
  // The centrepiece turns on its stand: a starred cutout first, else the first section's drawing.
  const all = sections.flatMap((section) => section.items)
  const centre = all.find((dish) => dish.featured && dish.image?.cutout)?.image ?? all.find((dish) => dish.image?.cutout)?.image

  return (
    <div className={styles.page} style={root}>
      <MenuShell sections={sections} lang={lang}>
        <header className={styles.hero}>
          <Drip />
          <div className={styles.sprinkles} aria-hidden>
            {Array.from({ length: 18 }, (_, i) => (
              <i key={i} style={{ '--x': `${(i * 37) % 100}%`, '--d': `${-((i * 1.7) % 9)}s`, '--t': `${7 + (i % 5)}s`, '--h': ['var(--a)', 'var(--cream)', '#f46f9c', '#7cc7b8'][i % 4] } as CSSProperties} />
            ))}
          </div>
          <div className={styles.sign}>
            {media.logo && <Brand menu={menu} alt="" />}
            <h1 style={chars(settings.name, 6)} dir={dirOf(settings.name, lang)}>
              {settings.name}
            </h1>
            {settings.tagline && <p dir={dirOf(settings.tagline, lang)}>{settings.tagline}</p>}
          </div>
          <div className={styles.centre} aria-hidden>
            <span className={styles.beam} />
            {media.cover ? <Brand menu={menu} kind="cover" className={styles.cover} alt="" size="wide" /> : centre ? <Photo image={centre} size="half" first /> : <Art name={sections[0]?.art ?? 'cake'} />}
            <Stand />
          </div>
        </header>

        <div className={styles.awning} aria-hidden />
        {sections.length > 0 && <CategoryNav items={sections.map(({ anchor, name }) => ({ anchor, name }))} label={t.categories} className={styles.nav} />}

        <main className={styles.shop}>
          {sections.length === 0 && <p className={styles.empty}>{t.empty}</p>}
          {sections.map((section) => (
            <Shelf key={section.id} section={section} lang={lang} />
          ))}
        </main>

        <footer className={styles.footer}>
          <p className={styles.footerName} dir={dirOf(settings.name, lang)}>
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

/** A cake stand in glass and gold. */
function Stand() {
  return (
    <svg className={styles.stand} viewBox="0 0 240 78" aria-hidden>
      <path d="M96 28h48l-8 18c-2 10 6 20 22 24H82c16-4 24-14 22-24z" fill="var(--a)" />
      <path d="M124 28h20l-8 18c-2 10 6 20 22 24h-26c-8-12-10-26-8-42z" fill="#000" opacity=".22" />
      <ellipse cx="120" cy="72" rx="46" ry="6" fill="var(--a)" />
      <path d="M4 16c0 12 52 20 116 20s116-8 116-20z" fill="var(--a)" />
      <ellipse cx="120" cy="15" rx="116" ry="14" fill="var(--glow)" />
      <ellipse cx="120" cy="13" rx="104" ry="10" fill="#fff" opacity=".6" />
    </svg>
  )
}

function Shelf({ section, lang }: { section: Section; lang: CardLang }) {
  // Dishes with a picture, or a drawing of their own, go on the shelf; the rest on the slate.
  const shown = section.kind === 'DISHES' ? section.items.filter((dish) => dish.image || dish.featured) : []
  const listed = section.items.filter((dish) => !shown.includes(dish))
  return (
    <section id={section.anchor} className={styles.section} aria-labelledby={`${section.anchor}-t`}>
      <div className={styles.head}>
        <h2 id={`${section.anchor}-t`} style={chars(section.name, 8)} dir={dirOf(section.name, lang)}>
          {section.name}
        </h2>
        {section.description && <p dir={dirOf(section.description, lang)}>{section.description}</p>}
      </div>
      {shown.length > 0 && (
        <div className={styles.case}>
          <ul className={styles.shelf} tabIndex={0} aria-labelledby={`${section.anchor}-t`}>
            {shown.map((dish) => (
              <li key={dish.id}>
                <Piece dish={dish} section={section} lang={lang} />
              </li>
            ))}
          </ul>
          <span className={styles.glass} aria-hidden />
        </div>
      )}
      {listed.length > 0 && (
        <div className={styles.slate}>
          {shown.length === 0 && (
            <span className={styles.slateArt} data-move="dish" aria-hidden>
              {section.image ? <Photo image={section.image} size="half" /> : <Art name={section.art} />}
            </span>
          )}
          <ul>
            {listed.map((dish) => (
              <li key={dish.id}>
                <DishButton dish={dish} className={styles.line}>
                  <span className={styles.lineText}>
                    <strong dir={dirOf(dish.name, lang)}>{dish.name}</strong>
                    {dish.description && <span dir={dirOf(dish.description, lang)}>{dish.description}</span>}
                    <Tags tags={dish.tags} lang={lang} className={styles.tags} />
                  </span>
                  {dish.available ? <Price dish={dish} lang={lang} className={styles.linePrice} /> : <em>{menuDict(lang).soldOut}</em>}
                </DishButton>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  )
}

function Piece({ dish, section, lang }: { dish: Dish; section: Section; lang: CardLang }) {
  const framed = dish.image && !dish.image.cutout
  return (
    <DishButton dish={dish} className={styles.piece}>
      <span className={styles.lamp} aria-hidden />
      <span className={styles.food} data-framed={framed || undefined}>
        {dish.image ? <Photo image={dish.image} size="half" /> : <Art name={dish.art ?? section.art} />}
      </span>
      <Stand />
      <span className={styles.card}>
        <strong dir={dirOf(dish.name, lang)}>{dish.name}</strong>
        <Tags tags={dish.tags.slice(0, 1)} lang={lang} className={styles.tags} />
        {dish.available ? <Price dish={dish} lang={lang} className={styles.price} /> : <em>{menuDict(lang).soldOut}</em>}
      </span>
    </DishButton>
  )
}
