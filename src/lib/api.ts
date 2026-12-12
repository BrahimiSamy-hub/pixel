import 'server-only'
import { cache } from 'react'
import type { Locale } from '@/i18n/routing'
import { PixelApiError, pixelApi } from './pixel-api'

// Shop data from the Pixel API (pixelErp_Backend, /v1/public/shop), managed in the ERP dashboard
// (Boutique). The shapes below are the ones the pages were written for; `toProduct` maps the
// API's answer onto them. `_id` is the URL key: the readable slug (/product/poster-one-piece,
// /boutique/posters). `aliases` are the ids older links used (the former shop's id, the API id):
// the pages answer them with a permanent redirect to the slug URL.

export type ApiImage = { _id: string; url: string }

export type ShopCategory = {
  _id: string
  /** Old URL ids that redirect to `_id`. */
  aliases: string[]
  slug: string
  frName: string
  engName: string
  arName: string
  image?: ApiImage
}

export type ProductVariant = {
  _id: string
  name: string
  mainImage?: ApiImage
  cardImage?: ApiImage
}

export type ProductSize = { _id: string; name: string; price: number; isAvailable: boolean }

export type Product = {
  /** URL key: the slug (falls back to the former shop's id, then the API id). */
  _id: string
  /** Old URL ids that redirect to `_id`. */
  aliases: string[]
  /** Id in the former shop (some pages look a product up by it). */
  legacyId: string | null
  /** The API's own id, the one orders reference. */
  apiId: string
  name: string
  names: { fr: string; en: string; ar: string }
  material?: string
  price?: number
  /** At least one size can be ordered. */
  stock: boolean
  mainImage?: ApiImage
  sideImage?: ApiImage
  heroes: ProductVariant[]
  sizes: ProductSize[]
  category?: ShopCategory
  createdAt?: string
}

type ApiImageRef = { url: string; thumbnailUrl: string | null } | null
type ApiCategory = {
  id: string
  legacyId: string | null
  slug: string
  name: { fr: string; en: string; ar: string }
  image: ApiImageRef
}
type ApiProduct = {
  id: string
  legacyId: string | null
  /** Absent from API versions before product slugs. */
  slug?: string | null
  category: ApiCategory
  name: { fr: string; en: string; ar: string }
  material: string | null
  mainImage: ApiImageRef
  sideImage: ApiImageRef
  priceFrom: number | null
  sizes: { id: string; name: string; price: number; available: boolean }[]
  designs: { id: string; name: string; mainImage: ApiImageRef; cardImage: ApiImageRef; available: boolean }[]
  createdAt: string
}

/** Five minutes, and the dashboard refreshes the `shop` tag at once on every change. */
const REVALIDATE_SECONDS = 300
const SHOP_TAG = 'shop'

const image = (ref: ApiImageRef): ApiImage | undefined => (ref ? { _id: ref.url, url: ref.url } : undefined)

function toCategory(category: ApiCategory): ShopCategory {
  return {
    _id: category.slug,
    aliases: [category.id, ...(category.legacyId ? [category.legacyId] : [])],
    slug: category.slug,
    frName: category.name.fr,
    engName: category.name.en,
    arName: category.name.ar,
    image: image(category.image),
  }
}

function toProduct(product: ApiProduct): Product {
  return {
    _id: product.slug ?? product.legacyId ?? product.id,
    aliases: [product.id, ...(product.legacyId ? [product.legacyId] : [])],
    legacyId: product.legacyId,
    apiId: product.id,
    name: product.name.fr,
    names: product.name,
    material: product.material ?? undefined,
    price: product.priceFrom ?? undefined,
    stock: product.sizes.some((size) => size.available),
    mainImage: image(product.mainImage),
    sideImage: image(product.sideImage),
    heroes: product.designs
      .filter((design) => design.available)
      .map((design) => ({ _id: design.id, name: design.name, mainImage: image(design.mainImage), cardImage: image(design.cardImage) })),
    sizes: product.sizes.map((size) => ({ _id: size.id, name: size.name, price: size.price, isAvailable: size.available })),
    category: toCategory(product.category),
    createdAt: product.createdAt,
  }
}

async function get<T>(path: string): Promise<T | null> {
  try {
    return await pixelApi<T>(path, { next: { revalidate: REVALIDATE_SECONDS, tags: [SHOP_TAG] } })
  } catch (error) {
    // The API being down must not take the whole site down; a 404 is simply "no such product".
    if (!(error instanceof PixelApiError && error.status === 404)) console.error(`Shop API ${path}`, error)
    return null
  }
}

export const getCategories = cache(async () => ((await get<ApiCategory[]>('/v1/public/shop/categories')) ?? []).map(toCategory))

export const getProducts = cache(async () => ((await get<ApiProduct[]>('/v1/public/shop/products')) ?? []).map(toProduct))

/** By URL key: the slug, the API id or the former shop's id. */
export const getProduct = cache(async (id: string) => {
  if (!/^[a-z0-9-]{1,64}$/i.test(id)) return null
  const product = await get<ApiProduct>(`/v1/public/shop/products/${encodeURIComponent(id)}`)
  return product ? toProduct(product) : null
})

export function apiImageUrl(image?: ApiImage) {
  return image?.url ? encodeURI(image.url) : null
}

/** Lowest price of a product, or null when nothing can be bought yet. */
export function productPriceFrom(product: Product) {
  const prices = product.sizes.filter((s) => s.isAvailable && s.price > 0).map((s) => s.price)
  if (prices.length) return Math.min(...prices)
  return product.price && product.price > 0 ? product.price : null
}

export function productCategoryId(product: Product) {
  return product.category?._id ?? null
}

/** Categories with their own copy in the messages (Shop.categories). */
export function categorySlug(category: ShopCategory) {
  return (['posters', 'games', 'neons'] as const).find((slug) => slug === category.slug) ?? null
}

export function categoryFallbackName(category: ShopCategory, locale: Locale) {
  return locale === 'ar' ? category.arName : locale === 'en' ? category.engName : category.frName
}

/** The product's name in the page language. */
export function productName(product: Product, locale: Locale) {
  return product.names[locale] || product.name
}
