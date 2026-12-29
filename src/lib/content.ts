import { projects } from '@/data/projects'
import 'server-only'
import type { StaticImageData } from 'next/image'
import { cache } from 'react'
import type { Locale } from '@/i18n/routing'
import { portfolioCategories, type PortfolioCategory, type PortfolioItem, type PortfolioSub } from '@/data/portfolio'
import type { Review } from '@/data/reviews'
import type { TeamMember } from '@/data/team'
import type { ServiceId, StudioKey } from './studios'
import { contactFrom, type Contact } from './contact'
import { pixelApi } from './pixel-api'
import { site } from './site'

// Website content managed in the ERP dashboard (Contenu): rating, reviews, team, portfolio.
// Cached five minutes; the dashboard refreshes the tags at once on every change.

type ApiImage = { url: string; thumbnailUrl: string | null; width?: number | null; height?: number | null } | null
type ApiReview = { id: string; key: string | null; name: string; year: number | null; text: string; studio: string | null; featuredHome: boolean }
type ApiMember = {
  id: string
  name: string
  role: Record<Locale, string>
  photo: ApiImage
  service: string | null
  studio: string | null
  links: Record<string, string>
}
type ApiContent = {
  rating: { value: number; count: number }
  /** Absent from API versions before the contact setting. */
  contact?: { email: string; phone?: string }
  reviews: ApiReview[]
  team: ApiMember[]
}
type ApiPortfolioItem = {
  id: string
  legacyId: string | null
  category: string
  sub: string
  type: 'IMAGE' | 'WEBSITE' | 'VIDEO' | 'SIGN'
  title: { fr: string | null; en: string | null; ar: string | null }
  image: (NonNullable<ApiImage> & { width: number | null; height: number | null }) | null
  url: string | null
  youtubeId: string | null
  pair: boolean
}

/** The rating and reviews the site showed before the move, used only if the API is down. */
const FALLBACK: ApiContent = { rating: { value: 4.8, count: 34 }, reviews: [], team: [] }

const getContent = cache(async (): Promise<ApiContent> => {
  try {
    return await pixelApi<ApiContent>('/v1/public/content', { next: { revalidate: 300, tags: ['site-content'] } })
  } catch (error) {
    console.error('Site content unavailable', error)
    return FALLBACK
  }
})

/** Email and phone set in the ERP dashboard (Contenu); the ones in site.ts if the API has none. */
export async function getContact(): Promise<Contact> {
  const { contact } = await getContent()
  return contactFrom(contact?.email || site.email, contact?.phone || site.phone.display)
}

/** Google rating, shown in the UI and in structured data. */
export async function getRating() {
  const { rating } = await getContent()
  return { value: rating.value, best: 5, count: rating.count }
}

const toReview = (review: ApiReview): Review => ({
  key: review.key ?? review.id,
  name: review.name,
  year: review.year ?? new Date().getFullYear(),
  text: review.text,
  studio: (review.studio ?? undefined) as StudioKey | undefined,
  home: review.featuredHome,
})

export async function getReviews() {
  return (await getContent()).reviews.map(toReview)
}

export async function getHomeReviews() {
  return (await getReviews()).filter((review) => review.home)
}

/** A remote image in the shape next/image takes for static imports. */
const remote = (image: ApiImage): StaticImageData | undefined =>
  image?.url && image.width && image.height ? { src: image.url, width: image.width, height: image.height } : undefined

export async function getTeam(locale: Locale): Promise<TeamMember[]> {
  return (await getContent()).team.map((member) => ({
    name: member.name,
    role: member.role[locale] || member.role.fr,
    service: (member.service ?? undefined) as ServiceId | undefined,
    studio: member.studio === 'algiers' || member.studio === 'batna' ? member.studio : undefined,
    photo: remote(member.photo),
    links: member.links,
  }))
}

function toPortfolioItem(item: ApiPortfolioItem, locale: Locale): PortfolioItem | null {
  const base = { id: item.legacyId ?? item.id, category: item.category as PortfolioCategory, sub: item.sub as PortfolioSub }
  const title = item.title[locale] ?? item.title.fr ?? ''
  if (item.type === 'VIDEO') return item.youtubeId ? { ...base, type: 'video', title, youtubeId: item.youtubeId } : null
  const image = remote(item.image)
  if (!image) return null
  if (item.type === 'WEBSITE') return { ...base, type: 'website', title, image, url: item.url ?? '' }
  if (item.type === 'SIGN') return { ...base, type: 'sign', title, image, pair: item.pair }
  return { ...base, type: 'image', image }
}

export const getPortfolio = cache(async (locale: Locale): Promise<PortfolioItem[]> => {
  try {
    const items = await pixelApi<ApiPortfolioItem[]>('/v1/public/portfolio', { next: { revalidate: 300, tags: ['portfolio'] } })
    // `study-…`: the app's copy of a case study, which the site shows in full (data/projects.ts).
    return items.filter((item) => !item.legacyId?.startsWith('study-')).flatMap((item) => toPortfolioItem(item, locale) ?? [])
  } catch (error) {
    console.error('Portfolio unavailable', error)
    return []
  }
})

/** Services that have work to show; the others get no filter and no page. */
export async function getPortfolioCategoriesWithWork(locale: Locale = 'fr') {
  const items = await getPortfolio(locale)
  return portfolioCategories.filter((category) => items.some((item) => item.category === category) || projects.some((p) => p.category === category))
}
