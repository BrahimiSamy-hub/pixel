 
import type { CSSProperties, ReactNode } from 'react'
import { preload } from 'react-dom'
import type { CardLang } from '@/lib/card-types'
import { mix, onColor } from '@/lib/color'
import { amount, currency, dirOf, menuDict } from '@/lib/menu-i18n'
import type { MenuImage, MenuWorld } from '@/lib/menu-types'
import { Art } from '../art'
import { chars, lettering } from '../look'
import type { Dish, Section, WorldProps } from '../model'
import type { Move } from '../motion'
import { ContactLinks, FooterEnd, Price, ReviewLink, Tags } from '../parts'
import { Brand, Decor, Photo } from '../photo'
import { priceTable, type Table } from '../price-table'
import { CategoryNav } from '../category-nav'
import { DishButton, MenuShell } from '../shell'
import base from './poster.module.css'
import skins from './poster-skins.module.css'

/**
 * The menus Pixel used to draw as one long picture, rebuilt from data. The engine below decides
 * how a category is laid out from what it contains (photos, sizes, supplements); a skin, in
 * poster-skins.module.css, gives it the look of one of those pictures.
 */
type Skin = {
  /** The colour the background picture was painted in: any other one is laid over it. */
  ground?: string
  /** Prints the dish names in both languages, or the titles too. */
  bilingual?: 'dishes' | 'all'
  /** Where the photo of a list stands: beside the dishes, or between their names and prices. */
  photo?: 'start' | 'end' | 'middle'
  /** How the ingredients are written. */
  about?: (text: string) => string
  /** First letter of each word in another colour. */
  initials?: boolean
  /** Dish names and titles are dark on light. */
  sheet?: 'light' | 'dark'
  /** A wide photo above the first category it fits. */
  banners?: boolean
  drip?: boolean
  /** Theatre curtains that open on the logo, a word under it and a good-bye at the end. */
  stage?: { end: Record<CardLang, string> }
  /** A light "Nos" over the title of a kind of dish, in French. */
  nos?: RegExp
  /** Supplements that all cost the same: the price is printed once, beside the title. */
  sharedPrice?: boolean
  /** The box some categories are drawn in, styled by the skin. */
  box?: (section: Section) => string | undefined
}
type PosterWorld = Exclude<MenuWorld, 'braise' | 'comptoir' | 'vitrine' | 'maison' | 'rapido'>
const commas = /\s*[,،]\s*(?![^(]*\))/g
const bracketed = (text: string) => (/^\(|\)$/.test(text) ? text : `(${text})`)
const looks: Record<PosterWorld, Skin> = {
  ardoise: { ground: '#0d0d0d' },
  bois: { ground: '#5a2e16', photo: 'end' },
  cacao: { sheet: 'light', about: bracketed },
  tasse: { sheet: 'light', about: (text) => bracketed(text.replace(commas, ' + ')) },
  mandala: { about: bracketed },
  soleil: { ground: '#fdd005', sheet: 'light', banners: true, photo: 'end' },
  festin: { ground: '#c4141c', bilingual: 'all', about: (text) => text.replace(commas, ' | ') },
  labyrinthe: { ground: '#d40a10', drip: true, photo: 'start', initials: true },
  prestige: { ground: '#161616', bilingual: 'dishes', photo: 'middle' },
  piment: {
    ground: '#ed1c24',
    nos: /^(pizza (?!xxl)|burger|salade|sandwich|fajita|moulou|f-zone|taco|plat|boisson|dessert|cr[êe]pe)/i,
    sharedPrice: true,
    box: ({ key: name, kind }) => {
      if (kind === 'EXTRAS') return /pizza/i.test(name) ? 'outline' : /burger/i.test(name) ? 'white' : / /.test(name) ? 'dark' : undefined
      return /^burger/i.test(name) ? 'white' : /xxl/i.test(name) ? 'slate' : /\b(fit|gym)\b/i.test(name) ? 'gold' : /surprise|\bbox\b/i.test(name) ? 'gift' : undefined
    },
  },
  scene: {
    sheet: 'light',
    about: bracketed,
    stage: { end: { fr: 'Bon appétit !', en: 'Enjoy!', ar: 'شهية طيبة' } },
    box: ({ key: name, kind }) => (kind === 'EXTRAS' ? (/suppl/i.test(name) ? 'plus' : 'tray') : /club|sandwich/i.test(name) ? 'frame' : undefined),
  },
}

/** Sweet things are set in another lettering or colour on some of the menus. */
const sweet = /cr[êe]pe|pancake|gaufre|gauffre|cheesecake|tarte|^box|fondant|s[ée]bastien|tiramisu|donut|sundae|dessert|frapp|smoothie|milk|mojito|mocktail|jus|caf[ée]|cappuccino|th[ée]s/i

const banners = [
  { file: 'pizza', test: /pizza|بيتزا/i },
  { file: 'grill', test: /^plat|grill|viande|أطباق|مشوي/i },
  { file: 'dessert', test: /dessert|تحلي/i },
  { file: 'burger', test: /burger|souffl|برغر/i },
]

export function Poster({ menu }: WorldProps) {
  const { settings, media, sections, lang } = menu
  const world = settings.world as PosterWorld
  const skin = looks[world]
  const t = menuDict(lang)
  const { primary, accent } = settings.colors
  const shown = new Set<string>()
  // The largest thing on the first screen, which the browser would only find in the stylesheet.
  if (world === 'mandala') preload('/menu/poster/mandala.avif', { as: 'image', type: 'image/avif', crossOrigin: 'anonymous', fetchPriority: 'high' })
  const root = {
    ...lettering(settings.font, world, lang),
    '--p': primary,
    '--a': accent,
    '--on-p': onColor(primary),
    '--on-a': onColor(accent),
    '--deep': mix(primary, '#000000', 0.45),
    '--sheet-bg': skin.sheet === 'light' ? mix(world === 'soleil' ? primary : accent, '#ffffff', 0.82) : mix(primary, '#000000', world === 'festin' || world === 'labyrinthe' ? 0.35 : 0.1),
    '--sheet-ink': skin.sheet === 'light' ? '#241510' : '#ffffff',
    '--sheet-accent': skin.sheet === 'light' ? mix(world === 'soleil' ? accent : primary, '#000000', 0.1) : world === 'labyrinthe' ? '#ffffff' : accent,
    '--sheet-radius': '22px',
  } as CSSProperties

  return (
    <div className={`${base.page} ${skins[world]}`} style={root}>
      <div data-part="ground" data-tint={(skin.ground && skin.ground !== primary.toLowerCase()) || undefined} aria-hidden />
      <MenuShell sections={sections} lang={lang}>
        <header className={base.hero} data-part="hero">
          {skin.drip && <Decor className={base.drip} src="/menu/poster/drip.webp" width={1200} height={347} size="wide" first />}
          {skin.stage && (
            <div className={base.curtains} aria-hidden>
              <i />
              <i />
              <b />
            </div>
          )}
          <h1 className={base.brand} data-part="brand">
            {media.logo ? (
              <Brand menu={menu} />
            ) : (
              <span style={chars(settings.name, 5)} dir={dirOf(settings.name, lang)}>
                {settings.name}
              </span>
            )}
          </h1>
          {settings.tagline && (
            <p data-part="tagline" dir={dirOf(settings.tagline, lang)}>
              {settings.tagline}
            </p>
          )}
          {skin.stage && (
            <p data-part="word" aria-hidden>
              {t.menu}
            </p>
          )}
          <ContactLinks menu={menu} className={base.contact} />
        </header>

        {sections.length > 0 && <CategoryNav items={sections.map(({ anchor, name }) => ({ anchor, name }))} label={t.categories} tone={skin.sheet === 'light' && world !== 'cacao' ? 'light' : undefined} />}

        <main className={base.main} data-part="main">
          {sections.length === 0 && <p className={base.empty}>{t.empty}</p>}
          {sections.map((section, index) => {
            const banner = skin.banners && section.kind !== 'EXTRAS' ? banners.find(({ test }) => test.test(section.key)) : undefined
            const fresh = banner && !shown.has(banner.file)
            if (fresh) shown.add(banner.file)
            return (
              <Block key={section.id} section={section} lang={lang} skin={skin} first={index === 0}>
                {fresh && (
                  <div className={base.banner} data-move="wide">
                    <Decor src={`/menu/poster/banner-${banner.file}.webp`} width={1200} height={300} size="wide" />
                    <Brand menu={menu} kind={media.cover ? 'cover' : 'logo'} alt="" size="card" lazy data-part="banner-logo" />
                  </div>
                )}
              </Block>
            )
          })}
        </main>

        <footer className={base.footer} data-part="footer">
          {skin.stage && <p data-part="end">{skin.stage.end[lang]}</p>}
          {(settings.address || settings.hours) && (
            <p dir="auto">
              {settings.address}
              {settings.address && settings.hours && <br />}
              {settings.hours}
            </p>
          )}
          <ReviewLink menu={menu} />
          <ContactLinks menu={menu} className={base.contact} />
          <FooterEnd menu={menu} className={base.credit} />
        </footer>
      </MenuShell>
    </div>
  )
}

type Layout = 'extras' | 'photos' | 'sets' | 'grid' | 'table' | 'rows'

function layoutOf(section: Section, table: Table | null): Layout {
  if (section.kind === 'EXTRAS') return 'extras'
  const pictures = section.items.flatMap((dish) => (dish.image ? [dish.image] : []))
  if (pictures.length > section.items.length * 0.55) {
    if (pictures.filter((image) => !image.cutout).length > pictures.length / 2) return 'photos'
    // Everything a set contains, side by side on one long picture.
    return pictures.every((image) => image.width > image.height * 2.4) ? 'sets' : 'grid'
  }
  return table ? 'table' : 'rows'
}

function Block({ section, lang, skin, first, children }: { section: Section; lang: CardLang; skin: Skin; /** The one on screen when the page opens. */ first: boolean; children?: ReactNode }) {
  const id = `${section.anchor}-t`
  const table = priceTable(section.items)
  const layout = layoutOf(section, table)
  const others = layout === 'table' ? section.items.filter((dish) => !table!.dishes.includes(dish)) : section.items
  const beside = layout === 'rows' || layout === 'table'
  // Two dishes a row when there is something to read under the name, three otherwise.
  const roomy = section.items.length < 3 || section.items.some((dish) => dish.description.length > 24 || dish.variants.length > 0)
  const wide = section.image && section.image.width > section.image.height * 2.4
  const written = section.items.some((dish) => dish.description)
  const aside = layout === 'rows' && section.image && !wide && section.items.length > 1 && !(skin.photo === 'middle' && written) ? skin.photo : undefined

  const prices = (dish: Dish) => JSON.stringify([dish.price, dish.variants.map(({ label, price }) => [label, price])])
  const shared = skin.sharedPrice && layout === 'extras' && section.items.length > 1 && new Set(section.items.map(prices)).size === 1

  return (
    <section id={section.anchor} className={base.section} data-layout={layout} data-box={skin.box?.(section)} data-kit={(layout === 'grid' && /box|menu|formule/i.test(section.key)) || undefined} data-sweet={sweet.test(section.key) || undefined} data-aside={aside} data-photo={beside && section.image && !wide && !aside ? true : undefined} aria-labelledby={id}>
      {children}
      <div className={base.head} data-part="head">
        <h2 id={id} data-part="title" style={chars(section.name, section.name.length > 15 ? 10 : 7)}>
          <Title section={section} skin={skin} lang={lang} />
        </h2>
        {shared && (
          <span data-part="shared">
            <Price dish={section.items[0]!} lang={lang} />
          </span>
        )}
        {!beside && section.image && <Picture image={section.image} className={base.headPhoto} first={first} move="dish" strip={section.image.width > section.image.height * 1.9} />}
      </div>
      {section.description && (
        <p className={base.note} data-part="note" dir={dirOf(section.description, lang)}>
          {section.description}
        </p>
      )}
      <div className={base.panel} data-part="panel">
        {beside && section.image && (
          <div className={base.photo} data-part="photo" data-wide={wide || undefined} data-move={wide ? 'wide' : 'dish'} aria-hidden>
            <Picture image={section.image} first={first} />
          </div>
        )}
        {layout === 'table' && <Prices table={table!} lang={lang} labelledBy={id} />}
        {others.length > 0 && (
          <ul className={base[layout === 'table' ? 'rows' : layout]} data-roomy={roomy || undefined}>
            {others.map((dish, position) => (
              <li key={dish.id}>{beside ? <Row dish={dish} lang={lang} skin={skin} /> : <Card dish={dish} section={section} lang={lang} layout={layout} skin={skin} priced={shared} first={first && position < 2} />}</li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}

function Title({ section: { name, alt }, skin, lang }: { section: Section; skin: Skin; lang: CardLang }) {
  if (skin.nos) {
    // "Pizza galette" and "Moulou مطلوع": the second part is written in another hand.
    const [, main, rest] = (lang === 'ar' ? null : /^(.+?)\s+(galette|maison|\(.+\)|[\u0600-\u06ff\s]+)$/i.exec(name)) ?? [null, name, '']
    return (
      <>
        {lang === 'fr' && skin.nos.test(name) && <small data-part="nos">Nos</small>}
        <span dir={dirOf(main, lang)}>{main}</span>
        {rest && (
          <>
            {' '}
            <span data-part="kind" data-plain={/^[(\u0600-\u06ff]/.test(rest) || undefined} dir={dirOf(rest, lang)}>
              {rest}
            </span>
          </>
        )}
      </>
    )
  }
  // Arabic letters are joined: colouring one of them would cut the word.
  if (skin.initials && lang !== 'ar')
    return name.split(' ').map((word, index) => (
      <span key={index} data-part="word" dir={dirOf(word, lang)}>
        {/* The space is for screen readers and search engines, which read "LesPeufes" without it. */}
        {index > 0 && ' '}
        {word}
      </span>
    ))
  if (skin.bilingual !== 'all') return <span dir={dirOf(name, lang)}>{name}</span>
  // "Pizza sauce rouge": the dish large, its kind on a second line.
  const cut = (text: string) => [text.split(' ')[0], text.split(' ').slice(1).join(' ')]
  const split = /^pizza /i.test(name) || /^pizza /i.test(alt)
  const lines = split ? [0, 1].map((line) => [cut(name)[line], cut(alt)[line]]) : [[name, alt]]
  return lines.map(([own, other], index) => (
    <span key={index} data-part={index === 0 ? 'line' : 'kind'}>
      <span dir={dirOf(own, lang)}>{own}</span> {other && <span dir={dirOf(other, lang)}>{other}</span>}
    </span>
  ))
}

function Picture({ image, className, small, strip, move, first }: { first?: boolean; image: MenuImage; className?: string; small?: boolean; strip?: boolean; move?: Move }) {
  return <Photo image={image} size={small ? 'card' : strip ? 'wide' : 'half'} className={className} data-strip={(strip && !!move) || undefined} data-move={move} first={first} />
}

function Cost({ dish, lang }: { dish: Dish; lang: CardLang }) {
  if (!dish.available) return <em>{menuDict(lang).soldOut}</em>
  return (
    <span data-part="price">
      <Price dish={dish} lang={lang} />
    </span>
  )
}

const about = (dish: Dish, skin: Skin) => skin.about?.(dish.description) ?? dish.description

function Row({ dish, lang, skin }: { dish: Dish; lang: CardLang; skin: Skin }) {
  return (
    <DishButton dish={dish} className={base.row}>
      <span className={base.line}>
        <strong data-part="name" dir={dirOf(dish.name, lang)}>
          {dish.name}
        </strong>
        <i data-part="leader" aria-hidden />
        <Cost dish={dish} lang={lang} />
      </span>
      {dish.description && (
        <span data-part="about" dir={dirOf(about(dish, skin), lang)}>
          {about(dish, skin)}
        </span>
      )}
      <Tags tags={dish.tags} lang={lang} className={base.tags} />
    </DishButton>
  )
}

function Card({ dish, section, lang, layout, skin, priced, first }: { first: boolean; dish: Dish; section: Section; lang: CardLang; layout: Layout; skin: Skin; priced?: boolean }) {
  return (
    <DishButton dish={dish} className={base.card}>
      <span className={base.cardPhoto} data-part="picture" data-move={layout === 'sets' ? 'wide' : 'card'}>
        {dish.image ? <Picture image={dish.image} small={layout === 'grid' || layout === 'extras'} strip={layout === 'sets'} first={first} /> : <Art name={dish.art ?? section.art} />}
      </span>
      <span className={base.cardText} data-part="label">
        <strong data-part="name">
          <span dir={dirOf(dish.name, lang)}>{dish.name}</span>
          {skin.bilingual && dish.alt && (
            <span data-part="alt" dir={dirOf(dish.alt, lang)}>
              {dish.alt}
            </span>
          )}
        </strong>
        {dish.description && layout !== 'extras' && (
          <span data-part="about" dir={dirOf(about(dish, skin), lang)}>
            {about(dish, skin)}
          </span>
        )}
      </span>
      {!(priced && dish.available) && <Cost dish={dish} lang={lang} />}
      <Tags tags={dish.tags} lang={lang} className={base.tags} />
    </DishButton>
  )
}

function Prices({ table, lang, labelledBy }: { table: Table; lang: CardLang; labelledBy: string }) {
  const { dishes, groups } = table
  return (
    <table className={base.table} data-part="table" data-dense={dishes[0]!.variants.length > 4 || undefined} aria-labelledby={labelledBy}>
      <thead>
        {groups.some((group) => group.name) && (
          <tr>
            <td />
            {groups.map((group, index) => (
              <th key={index} scope="colgroup" colSpan={group.sizes.length}>
                <span dir={dirOf(group.name, lang)}>{group.name}</span>
              </th>
            ))}
          </tr>
        )}
        <tr>
          <td />
          {groups.flatMap((group, index) =>
            group.sizes.map((size, position) => (
              <th key={`${index}-${position}`} scope="col" data-long={size.length > 3 || undefined}>
                <bdi>{size}</bdi>
              </th>
            )),
          )}
        </tr>
      </thead>
      <tbody>
        {dishes.map((dish) => (
          <tr key={dish.id} data-sold-out={!dish.available || undefined}>
            <th scope="row">
              <DishButton dish={dish} className={base.row}>
                <strong data-part="name" dir={dirOf(dish.name, lang)}>
                  {dish.name}
                </strong>
                {!dish.available && <em>{menuDict(lang).soldOut}</em>}
                {dish.description && (
                  <span data-part="about" dir={dirOf(dish.description, lang)}>
                    {dish.description}
                  </span>
                )}
              </DishButton>
            </th>
            {dish.variants.map((variant, index) => (
              <td key={index} data-part="price">
                <bdi>
                  {amount(variant.price)} <small>{currency(lang)}</small>
                </bdi>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}
