import { setRequestLocale } from 'next-intl/server'
import { SolutionPage, solutionMetadata } from '@/components/solutions/solution-page'
import type { Locale } from '@/i18n/routing'

export async function generateMetadata({ params }: PageProps<'/[locale]/generateur-qr-code'>) {
  const { locale } = await params
  return solutionMetadata(locale as Locale, 'qr')
}

export default async function Page({ params }: PageProps<'/[locale]/generateur-qr-code'>) {
  const { locale } = await params
  setRequestLocale(locale as Locale)
  return <SolutionPage locale={locale as Locale} solution="qr" />
}
