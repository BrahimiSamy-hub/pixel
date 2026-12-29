import type { StaticImageData } from 'next/image'
import type { Locale } from '@/i18n/routing'
import type { ServiceId } from '@/lib/studios'

/**
 * Text may hold links: `[words](/path)` or `[words](https://…)`.
 * Order on the page: heading, `p`, `list` or `steps`, `table`, `image`, `after`.
 */
export type PostSection = {
  h: string
  p: string[]
  list?: string[]
  steps?: string[]
  table?: { head: string[]; rows: string[][]; note?: string }
  image?: { src: StaticImageData; alt: string; caption: string }
  after?: string[]
}

export type PostCopy = {
  title: string
  /** A shorter title for Google when the article's own one would be cut off. */
  seoTitle?: string
  excerpt: string
  /** The question answered in two or three sentences, before the article. */
  answer?: string
  sections: PostSection[]
  sources?: { label: string; href: string }[]
  cta: string
}

export type PostCategory = 'photo' | 'wedding' | 'web' | 'design'

export type Post = {
  slug: string
  category: PostCategory
  service: ServiceId
  date: string
  /** Last real change to the content; never touched for the date alone. */
  updated?: string
  /** A team member's exact name (dashboard: Contenu → Équipe). They read the article before it goes online. */
  author?: string
  image: StaticImageData
  /** Which part stays visible when a tall picture is cropped, e.g. `50% 30%`. */
  imagePosition?: string
  /** Where the article's call to action leads. */
  href: string
  copy: Record<Locale, PostCopy>
}
