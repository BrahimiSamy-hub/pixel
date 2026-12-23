import { setRequestLocale } from 'next-intl/server'
import { SolutionPage, solutionMetadata } from '@/components/solutions/solution-page'
import type { Locale } from '@/i18n/routing'

export async function generateMetadata({ params }: PageProps<'/[locale]/carte-visite-digitale'>) {
  const { locale } = await params
  return solutionMetadata(locale as Locale, 'card')
}

export default async function Page({ params }: PageProps<'/[locale]/carte-visite-digitale'>) {
  const { locale } = await params
  setRequestLocale(locale as Locale)
  return <SolutionPage locale={locale as Locale} solution="card" />
}
