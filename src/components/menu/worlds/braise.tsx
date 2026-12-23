/* eslint-disable @next/next/no-img-element -- already resized WebP from the Pixel API's file server */
import type { CSSProperties } from 'react'
import type { CardLang } from '@/lib/card-types'
import { contrast, mix, onColor } from '@/lib/color'
import { menuDict } from '@/lib/menu-i18n'
import { Art, type ArtName, burgerLayers } from '../art'
import { Embers } from '../embers'
import { chars, lettering } from '../look'
import type { Dish, Section, WorldProps } from '../model'
import { ContactLinks, Credit, LangSwitch, Price, ReviewLink, Tags } from '../parts'
import { CategoryNav } from '../category-nav'
import { DishButton, MenuShell } from '../shell'
import styles from './braise.module.css'

/** Sixteen-point star behind a price. */
const star = Array.from({ length: 32 }, (_, i) => {
  const r = i % 2 ? 41 : 50
  const a = (i / 32) * Math.PI * 2
  return `${(50 + r * Math.cos(a)).toFixed(1)},${(50 + r * Math.sin(a)).toFixed(1)}`
}).join(' ')

/** A torn edge of paper, the same on every visit. */
const jag = (i: number, k: number) => Math.abs(Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1
const torn = (base: number, depth: number, k: number) => Array.from({ length: 61 }, (_, i) => `${i * 20} ${(base + jag(i, k) * depth).toFixed(1)}`)
const tear = { paper: `M0 60L${torn(4, 13, 1).join('L')}L1200 60z`, ground: `M0 60L${torn(20, 14, 2).join('L')}L1200 60z` }

function Tear() {
  return (
    <svg className={styles.tear} viewBox="0 0 1200 44" preserveAspectRatio="none" aria-hidden>
      <path d={tear.paper} fill="#fff6e6" />
      <path d={tear.ground} fill="var(--ground)" />
    </svg>
  )
}

export function Braise({ menu }: WorldProps) {
  const { settings, media, sections, lang } = menu
  const t = menuDict(lang)
  const { primary } = settings.colors
  const coal = mix(primary, '#0e0b0a', 0.93)
  // Two brand colours that are too close would melt into each other: swap the accent for amber.
  const accent = contrast(primary, settings.colors.accent) < 1.5 ? '#ffb800' : settings.colors.accent
  const wood = mix(primary, '#5a3217', 0.8)
  // Each section stands on another material, all in the client's colours.
  const grounds = [
    { '--ground': coal, '--texture': 'url(/menu/slate.webp)' },
    { '--ground': primary, '--texture': 'url(/menu/crumple.webp)' },
    { '--ground': wood, '--texture': 'url(/menu/wood.webp)' },
    { '--ground': accent, '--texture': 'url(/menu/crumple.webp)', '--letters': primary, '--edge': mix(primary, '#000000', 0.5) },
  ].map((ground) => ({ ...ground, '--on-ground': onColor(ground['--ground']) })) as CSSProperties[]
  const root = {
    ...lettering(settings.font, 'braise', lang),
    '--p': primary,
    '--on-p': onColor(primary),
    '--p-dark': mix(primary, '#000000', 0.5),
    '--a': accent,
    '--on-a': onColor(accent),
    '--a-dark': mix(accent, '#000000', 0.48),
    '--coal': coal,
    '--sheet-bg': accent,
    '--sheet-ink': onColor(accent),
    '--sheet-accent': onColor(accent),
  } as CSSProperties

  const arts = [...new Set(sections.filter((section) => section.kind === 'DISHES').map((section) => section.art))]
  const star = arts.includes('burger') ? 'burger' : (arts[0] ?? 'burger')
  const around = arts.filter((name) => name !== star).slice(0, 4)

  return (
    <div className={styles.page} style={root}>
      <MenuShell sections={sections} lang={lang}>
        <header className={styles.hero}>
          <div className={styles.rays} aria-hidden />
          <div className={styles.dots} aria-hidden />
          <Embers color={accent} className={styles.embers} />
          <div className={styles.heroTop}>
            {media.logo ? <img className={styles.logo} src={media.logo} alt="" /> : <span />}
            <LangSwitch menu={menu} className={styles.langs} />
          </div>
          <div className={styles.show} aria-hidden>
            {around.map((name, index) => (
              <span key={name} className={styles.around} data-n={index}>
                <Art name={name} />
              </span>
            ))}
            {media.cover ? (
              <span className={styles.coverFrame}>
                <img src={media.cover} alt="" fetchPriority="high" />
              </span>
            ) : star === 'burger' ? (
              <svg className={styles.build} viewBox="-6 -6 212 212">
                {burgerLayers.map((layer, index) => (
                  <g key={index} style={{ '--i': index } as CSSProperties}>
                    {layer}
                  </g>
                ))}
              </svg>
            ) : (
              <Art name={star} className={styles.solo} />
            )}
          </div>
          <h1 className={styles.title} style={chars(settings.name)} dir="auto">
            {settings.name}
          </h1>
          {settings.tagline && (
            <p className={styles.tagline} dir="auto">
              <span>{settings.tagline}</span>
            </p>
          )}
        </header>

        {sections.length > 0 && <CategoryNav items={sections.map(({ anchor, name }) => ({ anchor, name }))} label={t.categories} />}

        <main>
          {sections.length === 0 && <p className={styles.empty}>{t.empty}</p>}
          {sections.map((section, index) => (
            <BraiseSection key={section.id} section={section} lang={lang} index={index} ground={grounds[index % grounds.length]!} />
          ))}
        </main>

        <footer className={styles.footer} style={grounds[0]}>
          <Tear />
          <p className={styles.footerName} dir="auto">
            {settings.name}
          </p>
          {(settings.address || settings.hours) && (
            <p dir="auto">
              {settings.address}
              {settings.address && settings.hours && <br />}
              {settings.hours}
            </p>
          )}
          <ReviewLink menu={menu} />
          <ContactLinks menu={menu} className={styles.contact} />
          <Credit lang={lang} className={styles.credit} />
        </footer>
      </MenuShell>
    </div>
  )
}

function BraiseSection({ section, lang, index, ground }: { section: Section; lang: CardLang; index: number; ground: CSSProperties }) {
  const stars = section.items.filter((dish) => dish.featured)
  const rows = section.items.filter((dish) => !dish.featured)
  return (
    <section id={section.anchor} className={styles.section} style={ground} data-side={index % 2 ? 'start' : 'end'} aria-labelledby={`${section.anchor}-t`}>
      <Tear />
      <div className={styles.head}>
        <h2 id={`${section.anchor}-t`} data-move="stamp" style={chars(section.name, 6)} dir="auto">
          {section.name}
        </h2>
        <div className={styles.headArt} data-move="dish">{section.image ? <img src={section.image.url} alt="" loading="lazy" data-cutout={section.image.cutout || undefined} /> : <Art name={section.art} />}</div>
      </div>
      {section.description && (
        <p className={styles.note} dir="auto">
          {section.description}
        </p>
      )}

      {section.kind === 'EXTRAS' ? (
        <ul className={styles.extras}>
          {section.items.map((dish) => (
            <li key={dish.id}>
              <DishButton dish={dish} className={styles.extra}>
                <span dir="auto">{dish.name}</span>
                <Price dish={dish} lang={lang} />
              </DishButton>
            </li>
          ))}
        </ul>
      ) : (
        <>
          {stars.length > 0 && (
            <ul className={styles.stack}>
              {stars.map((dish, i) => (
                <li key={dish.id} style={{ '--i': i } as CSSProperties}>
                  <Poster dish={dish} art={dish.art ?? section.art} lang={lang} />
                </li>
              ))}
            </ul>
          )}
          {rows.length > 0 && (
            <ul className={styles.board}>
              {rows.map((dish) => (
                <li key={dish.id}>
                  <DishButton dish={dish} className={styles.row}>
                    {dish.image && <img src={dish.image.thumb} data-cutout={dish.image.cutout || undefined} alt="" loading="lazy" />}
                    <span className={styles.rowText}>
                      <strong dir="auto">{dish.name}</strong>
                      {dish.description && <span dir="auto">{dish.description}</span>}
                      <Tags tags={dish.tags} lang={lang} className={styles.tags} />
                    </span>
                    {dish.available ? <Price dish={dish} lang={lang} className={styles.label} /> : <span className={styles.gone}>{menuDict(lang).soldOut}</span>}
                  </DishButton>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </section>
  )
}

/** A starred dish: a crumpled poster that the next one slides over, the food breaking out of it. */
function Poster({ dish, art, lang }: { dish: Dish; art: ArtName; lang: CardLang }) {
  const framed = dish.image && !dish.image.cutout
  return (
    <DishButton dish={dish} className={styles.poster}>
      <span className={styles.posterRays} aria-hidden />
      <span className={styles.shot} data-move="dish" data-framed={framed || undefined}>
        {dish.image ? <img src={dish.image.url} width={dish.image.width} height={dish.image.height} alt="" loading="lazy" /> : <Art name={art} />}
      </span>
      <span className={styles.posterText}>
        <Tags tags={dish.tags} lang={lang} className={styles.tags} />
        <strong style={chars(dish.name, 6)} dir="auto">
          {dish.name}
        </strong>
        {dish.description && <span dir="auto">{dish.description}</span>}
      </span>
      <span className={styles.sticker} data-move="stamp">
        <svg viewBox="0 0 100 100" aria-hidden>
          <polygon points={star} />
        </svg>
        {dish.available ? <Price dish={dish} lang={lang} short /> : <span>{menuDict(lang).soldOut}</span>}
      </span>
    </DishButton>
  )
}
