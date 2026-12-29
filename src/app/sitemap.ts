import type { MetadataRoute } from 'next'
import { getPortfolioCategoriesWithWork } from '@/lib/content'
import { routing } from '@/i18n/routing'
import { getCategories, getProducts } from '@/lib/api'
import { landings } from '@/data/landings'
import { posts } from '@/data/posts'
import { projectPath, projects } from '@/data/projects'
import { solutionPaths } from '@/data/solution-paths'
import { getMenuList, menuHref, menuLanguages } from '@/lib/menu-seo'
import { cities } from '@/lib/nav'
import { languageAlternates, localizedUrl } from '@/lib/seo'

// Hourly: a new client's menu should be found the same day.
export const revalidate = 3600

const staticPaths: Array<{ path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'] }> = [
  { path: '/', priority: 1, changeFrequency: 'weekly' },
  { path: '/services', priority: 0.9, changeFrequency: 'monthly' },
  ...Object.values(solutionPaths).map((path) => ({ path, priority: 0.9, changeFrequency: 'monthly' as const })),
  { path: '/photo-lab', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/design-graphique', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/mariage', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/developpement', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/developpement/devis', priority: 0.6, changeFrequency: 'monthly' },
  { path: '/sons', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/tapini', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/publicite', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/portfolio', priority: 0.8, changeFrequency: 'weekly' },
  { path: '/boutique', priority: 0.8, changeFrequency: 'weekly' },
  { path: '/a-propos', priority: 0.7, changeFrequency: 'yearly' },
  { path: '/contact', priority: 0.8, changeFrequency: 'yearly' },
  { path: '/blog', priority: 0.6, changeFrequency: 'weekly' },
  { path: '/temoignages', priority: 0.6, changeFrequency: 'monthly' },
  { path: '/application', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/loup-garou-regles', priority: 0.5, changeFrequency: 'yearly' },
  { path: '/conditions-dutilisation', priority: 0.2, changeFrequency: 'yearly' },
  { path: '/politique-de-confidentialite', priority: 0.2, changeFrequency: 'yearly' },
  ...cities.map((c) => ({ path: c.href, priority: 0.7, changeFrequency: 'monthly' as const })),
  ...landings.map((l) => ({ path: l.path, priority: 0.8, changeFrequency: 'monthly' as const })),
  ...posts.map((p) => ({ path: `/blog/${p.slug}`, priority: 0.6, changeFrequency: 'yearly' as const })),
]

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [categories, products, portfolioCategories, menus] = await Promise.all([getCategories(), getProducts(), getPortfolioCategoriesWithWork(), getMenuList()])
  // A real date or none: a lastmod that is always 'now' teaches Google to ignore it.
  const postDates = new Map(posts.map((p) => [`/blog/${p.slug}`, new Date(p.updated ?? p.date)]))

  const paths: Array<{ path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency']; lastModified?: Date }> = [
    ...staticPaths.map((p) => ({ ...p, lastModified: postDates.get(p.path) })),
    ...portfolioCategories.map((c) => ({ path: `/portfolio/${c}`, priority: 0.6, changeFrequency: 'monthly' as const })),
    ...projects.map((p) => ({ path: projectPath(p), priority: 0.7, changeFrequency: 'yearly' as const })),
    ...categories.map((c) => ({ path: `/boutique/${c._id}`, priority: 0.6, changeFrequency: 'weekly' as const })),
    ...products.map((p) => ({
      path: `/product/${p._id}`,
      priority: 0.6,
      changeFrequency: 'weekly' as const,
      lastModified: p.createdAt ? new Date(p.createdAt) : undefined,
    })),
  ]

  // One entry per locale, each listing its siblings so Google pairs the translations.
  const site = paths.flatMap(({ path, priority, changeFrequency, lastModified }) =>
    routing.locales.map((locale) => ({
      url: localizedUrl(locale, path),
      ...(lastModified && { lastModified }),
      changeFrequency,
      priority,
      alternates: { languages: languageAlternates(path) },
    })),
  )
  // The clients' digital menus: one entry per language too.
  const menuPages = menus.flatMap(({ url, defaultLang, langs, updatedAt }) => {
    const menu = { url, langs, settings: { defaultLang } }
    return langs.map((lang) => ({ url: menuHref(menu, lang), lastModified: new Date(updatedAt), changeFrequency: 'weekly' as const, priority: 0.6, alternates: { languages: menuLanguages(menu) } }))
  })
  return [...site, ...menuPages]
}
