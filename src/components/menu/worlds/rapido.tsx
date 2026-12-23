/* eslint-disable @next/next/no-img-element -- already resized WebP from the Pixel API's file server */
import { Leaf } from 'lucide-react'
import type { CSSProperties } from 'react'
import type { CardLang } from '@/lib/card-types'
import { luminance, mix, onColor } from '@/lib/color'
import { amount, currency, menuDict } from '@/lib/menu-i18n'
import { Art } from '../art'
import { chars, lettering } from '../look'
import type { Dish, Section, WorldProps } from '../model'
import { priceTable, type Table } from '../price-table'
import { ContactLinks, Credit, LangSwitch, Price, ReviewLink, Tags } from '../parts'
import { CategoryNav } from '../category-nav'
import { DishButton, MenuShell } from '../shell'
import styles from './rapido.module.css'

/** The fine net of stars and hexagons drawn over the ground. */
export const net = (() => {
  const star = (x: number, y: number) =>
    `M${x} ${y - 91}Q${x + 5} ${y - 12} ${x + 73} ${y}Q${x + 5} ${y + 12} ${x} ${y + 93}Q${x - 5} ${y + 12} ${x - 73} ${y}Q${x - 5} ${y - 12} ${x} ${y - 91}`
  const hexagon = (x: number, y: number) => `M${x - 72} ${y}l27-53h90l27 53-27 53h-90zM${x - 45} ${y + 53}l45 49 45-49M${x - 45} ${y - 53}l45-47 45 47M${x + 45} ${y + 53}l55 87M${x - 45} ${y + 53}l-55 87`
  const path = [star(72, 96), star(217, 289), hexagon(217, 96), hexagon(72, 289), hexagon(-72, 96), hexagon(361, 289)].join('')
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 289 386' width='289' height='386'><path d='${path}' fill='none' stroke='#fff' stroke-opacity='.1' stroke-width='1.5'/></svg>`
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`
})()

export function Rapido({ menu }: WorldProps) {
  const { settings, media, sections, lang } = menu
  const t = menuDict(lang)
  const { accent } = settings.colors
  // White lettering everywhere: a light brand colour is darkened first.
  const primary = luminance(settings.colors.primary) > 0.18 ? mix(settings.colors.primary, '#000000', 0.55) : settings.colors.primary
  const night = mix(primary, '#292555', 0.75)
  const root = {
    ...lettering(settings.font, 'rapido', lang),
    '--p': primary,
    '--night': night,
    '--mid': mix(primary, night, 0.45),
    '--a': accent,
    '--on-a': onColor(accent),
    '--line': mix(accent, '#dd3322', 0.5),
    '--deep': mix(accent, '#8a1a00', 0.62),
    '--net': net,
    '--sheet-bg': mix(primary, night, 0.6),
    '--sheet-ink': '#ffffff',
    '--sheet-accent': accent,
    '--sheet-radius': '26px',
  } as CSSProperties

  return (
    <div className={styles.page} style={root}>
      <MenuShell sections={sections} lang={lang}>
        <header className={styles.hero}>
          <LangSwitch menu={menu} className={styles.langs} />
          {media.logo ? (
            <h1 className={styles.logo}>
              <img src={media.logo} alt={settings.name} fetchPriority="high" />
            </h1>
          ) : (
            <h1 className={styles.name} style={chars(settings.name, 5)} dir="auto">
              {settings.name}
            </h1>
          )}
          {settings.tagline && <p dir="auto">{settings.tagline}</p>}
          <ContactLinks menu={menu} className={styles.contact} />
        </header>

        {sections.length > 0 && <CategoryNav items={sections.map(({ anchor, name }) => ({ anchor, name }))} label={t.categories} className={styles.nav} />}

        <main className={styles.main}>
          {sections.length === 0 && <p className={styles.empty}>{t.empty}</p>}
          {sections.map((section) => (
            <Block key={section.id} section={section} lang={lang} />
          ))}
        </main>

        <footer className={styles.footer}>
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

function Block({ section, lang }: { section: Section; lang: CardLang }) {
  const id = `${section.anchor}-t`
  const extras = section.kind === 'EXTRAS'
  const table = extras ? null : priceTable(section.items)
  const big = !extras && !table && section.items.every((dish) => dish.featured)
  const others = table ? section.items.filter((dish) => !table.dishes.includes(dish)) : section.items
  // A short note is a badge on the frame; a longer one is a sentence inside it.
  const badge = section.description.length > 0 && section.description.length <= 24
  const title = (
    <h2 id={id} className={styles.tab} data-move={extras ? undefined : 'title'} dir="auto" style={chars(section.name, 8)}>
      {section.name}
    </h2>
  )

  return (
    <section id={section.anchor} className={styles.section} data-layout={extras ? 'extras' : table ? 'table' : big ? 'big' : 'rows'} aria-labelledby={id}>
      <div className={styles.head}>
        {title}
        {badge && (
          <p className={styles.badge} dir="auto">
            <Leaf size={20} aria-hidden />
            {section.description}
          </p>
        )}
      </div>
      <div className={styles.frame}>
        {section.description && !badge && (
          <p className={styles.note} dir="auto">
            {section.description}
          </p>
        )}
        {!extras && (
          <div className={styles.photo} data-move="dish" aria-hidden>
            {section.image ? <img src={section.image.url} width={section.image.width} height={section.image.height} data-cutout={section.image.cutout || undefined} alt="" loading="lazy" /> : <Art name={section.art} />}
            {section.items.some((dish) => dish.tags.includes('new')) && <NewSticker label={menuDict(lang).tags.new} />}
          </div>
        )}
        {table && <Prices table={table} lang={lang} labelledBy={id} />}
        {others.length > 0 && (
          <ul className={extras ? styles.shelf : big ? styles.stars : styles.rows}>
            {others.map((dish) => (
              <li key={dish.id}>{extras ? <Extra dish={dish} section={section} lang={lang} /> : <Row dish={dish} lang={lang} />}</li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}

/** The red speech bubble that points at the photo. */
function NewSticker({ label }: { label: string }) {
  return (
    <span className={styles.sticker}>
      <svg viewBox="0 0 310 205" aria-hidden>
        <path d="M172 140l48 65c-2-28 4-46 14-62z" fill="#b51521" />
        <path d="M0 62Q150-6 310 8l-46 150Q150 128 50 160z" fill="#ec1c2b" />
      </svg>
      <span dir="auto">{label}</span>
    </span>
  )
}

function Row({ dish, lang }: { dish: Dish; lang: CardLang }) {
  // "+ Boisson": what comes with the dish, shown as a label.
  const plus = dish.description.startsWith('+')
  return (
    <DishButton dish={dish} className={styles.row}>
      {dish.image && <img className={styles.thumb} src={dish.image.thumb} alt="" loading="lazy" data-cutout={dish.image.cutout || undefined} />}
      <span className={styles.top}>
        <strong dir="auto">{dish.name}</strong>
        {dish.available ? <Price dish={dish} lang={lang} className={styles.price} /> : <em>{menuDict(lang).soldOut}</em>}
      </span>
      {dish.description && (
        <span className={plus ? styles.plus : styles.about} dir="auto">
          {dish.description}
        </span>
      )}
      <Tags tags={dish.tags.filter((tag) => tag !== 'new')} lang={lang} className={styles.tags} />
    </DishButton>
  )
}

function Extra({ dish, section, lang }: { dish: Dish; section: Section; lang: CardLang }) {
  return (
    <DishButton dish={dish} className={styles.extra}>
      <span className={styles.extraPhoto} data-move="card">{dish.image ? <img src={dish.image.url} alt="" loading="lazy" data-cutout={dish.image.cutout || undefined} /> : <Art name={dish.art ?? section.art} />}</span>
      <strong dir="auto">{dish.name}</strong>
      {dish.available ? <Price dish={dish} lang={lang} className={styles.price} /> : <em>{menuDict(lang).soldOut}</em>}
    </DishButton>
  )
}

/** The pizza turning above a heading that names its sauce. */
const sauce = (name: string) => (/rouge|tomate|red|حمر/i.test(name) ? 'rouge' : /blanc|white|cr[eè]me|بيض/i.test(name) ? 'blanche' : null)

function Prices({ table, lang, labelledBy }: { table: Table; lang: CardLang; labelledBy: string }) {
  const { dishes, groups } = table
  const named = groups.some((group) => group.name)
  return (
    <table className={styles.table} aria-labelledby={labelledBy}>
      <thead>
        {named && (
          <tr>
            <td />
            {groups.map((group, index) => (
              <th key={index} scope="colgroup" colSpan={group.sizes.length}>
                {sauce(group.name) && <img className={styles.disc} data-move="spin" src={`/menu/rapido/pizza-${sauce(group.name)}.webp`} width={360} height={360} alt="" />}
                <span dir="auto">{group.name}</span>
              </th>
            ))}
          </tr>
        )}
        <tr>
          <td className={styles.unit}>{currency(lang)}</td>
          {groups.flatMap((group, index) =>
            group.sizes.map((size, position) => (
              <th key={`${index}-${position}`} scope="col" data-first={position === 0 && index > 0 ? true : undefined}>
                <bdi>{size}</bdi>
              </th>
            )),
          )}
        </tr>
      </thead>
      <tbody>
        {dishes.map((dish) => {
          const starts = new Set(groups.map((_, index) => groups.slice(0, index).reduce((sum, group) => sum + group.sizes.length, 0)))
          return (
            <tr key={dish.id} data-sold-out={!dish.available || undefined}>
              <th scope="row">
                <DishButton dish={dish} className={styles.cellName}>
                  <span dir="auto">{dish.name}</span>
                  {!dish.available && <em>{menuDict(lang).soldOut}</em>}
                </DishButton>
              </th>
              {dish.variants.map((variant, index) => (
                <td key={index} data-first={index > 0 && starts.has(index) ? true : undefined}>
                  <bdi>
                    {amount(variant.price)}
                    <small> {currency(lang)}</small>
                  </bdi>
                </td>
              ))}
            </tr>
          )
        })}
      </tbody>
    </table>
  )
}
