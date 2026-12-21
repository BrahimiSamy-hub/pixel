import { notFound } from 'next/navigation'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { PortfolioPage } from '@/components/portfolio/portfolio-page'
import { isPortfolioCategory } from '@/data/portfolio'
import { getPortfolioCategoriesWithWork } from '@/lib/content'
import { routing, type Locale } from '@/i18n/routing'
import { pageMetadata } from '@/lib/seo'

export const dynamicParams = false

export async function generateStaticParams() {
  const categories = await getPortfolioCategoriesWithWork()
  return routing.locales.flatMap((locale) => categories.map((category) => ({ locale, category })))
}

export async function generateMetadata({ params }: PageProps<'/[locale]/portfolio/[category]'>) {
  const { locale: raw, category } = await params
  const locale = raw as Locale
  if (!isPortfolioCategory(category)) return {}
  const [t, tPortfolio] = await Promise.all([
    getTranslations({ locale, namespace: 'Metadata.portfolioCategory' }),
    getTranslations({ locale, namespace: 'Portfolio.categories' }),
  ])
  const name = tPortfolio(category)
  return pageMetadata({ locale, path: `/portfolio/${category}`, title: t(`titles.${category}`), description: t(`descriptions.${category}`, { category: name }) })
}

export default async function Page({ params }: PageProps<'/[locale]/portfolio/[category]'>) {
  const { locale, category } = await params
  if (!isPortfolioCategory(category)) notFound()
  setRequestLocale(locale as Locale)
  return <PortfolioPage category={category} locale={locale as Locale} />
}
