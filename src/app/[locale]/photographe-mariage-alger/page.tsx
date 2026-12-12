import { setRequestLocale } from 'next-intl/server'
import { LandingPage, landingMetadata } from '@/components/landing/landing-page'
import type { Locale } from '@/i18n/routing'

export async function generateMetadata({ params }: PageProps<'/[locale]/photographe-mariage-alger'>) {
  const { locale } = await params
  return landingMetadata(locale as Locale, '/photographe-mariage-alger')
}

export default async function Page({ params }: PageProps<'/[locale]/photographe-mariage-alger'>) {
  const { locale } = await params
  setRequestLocale(locale as Locale)
  return <LandingPage locale={locale as Locale} path="/photographe-mariage-alger" />
}
