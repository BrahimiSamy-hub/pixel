import Image, { type StaticImageData } from 'next/image'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import creativeShot from '@/assets/app/creative.webp'
import devShot from '@/assets/app/dev.webp'
import enseigneShot from '@/assets/app/enseigne.webp'
import galleryShot from '@/assets/app/galerie.webp'
import photoShot from '@/assets/app/photo.webp'
import servicesShot from '@/assets/app/services.webp'
import { StoreBadge } from '@/components/layout/footer'
import { FaqSection } from '@/components/sections/faq-section'
import { PageHero } from '@/components/sections/page-hero'
import { AppleIcon, GooglePlayIcon } from '@/components/ui/brand-icons'
import { Container } from '@/components/ui/container'
import { Eyebrow } from '@/components/ui/section-header'
import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import { staticPageMetadata } from '@/lib/seo'
import { site } from '@/lib/site'
import { toneClasses, type ServiceId } from '@/lib/studios'

export async function generateMetadata({ params }: PageProps<'/[locale]/application'>) {
  const { locale } = await params
  return staticPageMetadata(locale as Locale, 'app', '/application')
}

type ScreenKey = 'services' | 'gallery' | 'creative' | 'photo' | 'dev' | 'enseigne'

/** Store screenshots (artifacts/app-store-fr-iphone), in the order the stores show them. */
const screens: Array<{ key: ScreenKey; image: StaticImageData }> = [
  { key: 'services', image: servicesShot },
  { key: 'gallery', image: galleryShot },
  { key: 'creative', image: creativeShot },
  { key: 'photo', image: photoShot },
  { key: 'dev', image: devShot },
  { key: 'enseigne', image: enseigneShot },
]

/** Each app service and its page on this site. */
const services: Array<{ id: ServiceId; href: string }> = [
  { id: 'creative', href: '/design-graphique' },
  { id: 'enseigne', href: '/publicite' },
  { id: 'events', href: '/mariage' },
  { id: 'photo', href: '/photo-lab' },
  { id: 'dev', href: '/developpement' },
  { id: 'sounds', href: '/sons' },
  { id: 'tapini', href: '/tapini' },
]

const extras = ['gallery', 'card', 'drafts'] as const
const steps = ['choose', 'configure', 'send'] as const
const faqKeys = ['free', 'devices', 'prices', 'send', 'card', 'languages'] as const

/** The Pixel app: what it does, store links and screenshots. /application/<service> share links are in next.config.ts. */
export default async function AppPage({ params }: PageProps<'/[locale]/application'>) {
  const { locale: raw } = await params
  const locale = raw as Locale
  setRequestLocale(locale)
  const [t, tBanner] = await Promise.all([getTranslations('AppPage'), getTranslations('Footer.appBanner')])

  return (
    <>
      <PageHero crumbs={[{ label: t('label') }]} eyebrow={t('eyebrow')} title={t('title')} accent={t('accent')} lead={t('lead')}>
        <div className="flex flex-col gap-4">
          <div data-app-place="page" className="flex flex-wrap gap-3">
            <StoreBadge href={site.apps.ios.url} small={tBanner('appStoreSmall')} store="App Store" Icon={AppleIcon} />
            <StoreBadge href={site.apps.android.url} small={tBanner('googlePlaySmall')} store="Google Play" Icon={GooglePlayIcon} />
          </div>
          <p className="text-sm text-mist">{t('meta', { minOs: site.apps.ios.minOs })}</p>
        </div>
      </PageHero>

      <section aria-label={t('screensLabel')} className="pb-16 md:pb-24">
        <Container>
          <ul className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 md:gap-6">
            {screens.map((s, i) => (
              <li key={s.key} className="w-[min(15rem,62vw)] shrink-0 snap-start">
                <Image
                  src={s.image}
                  alt={t(`screens.${s.key}`)}
                  placeholder="blur"
                  sizes="(min-width: 768px) 240px, 62vw"
                  preload={i === 0}
                  className="h-auto w-full rounded-card border border-line"
                />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="section-y border-t border-line">
        <Container className="flex flex-col gap-10">
          <div className="flex max-w-2xl flex-col gap-4">
            <Eyebrow>{t('servicesEyebrow')}</Eyebrow>
            <h2 className="text-[clamp(2rem,3.6vw,3rem)] leading-[1.08] font-semibold tracking-[-0.03em]">{t('servicesTitle')}</h2>
          </div>
          <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(18rem,100%),1fr))] gap-5">
            {services.map((s) => (
              <li key={s.id} className="flex flex-col gap-3 rounded-card border border-line bg-ink-2 p-6">
                <h3 className={`text-xl font-bold ${toneClasses[s.id].text}`}>{t(`services.${s.id}.name`)}</h3>
                <p className="flex-1 text-[0.9375rem] leading-relaxed text-lavender">{t(`services.${s.id}.text`)}</p>
                <Link href={s.href} className="self-start border-b border-orange text-sm font-semibold text-white hover:text-orange">
                  {t('seeService')}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="section-y border-t border-line">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div className="flex flex-col gap-6">
            <Eyebrow>{t('extrasEyebrow')}</Eyebrow>
            <ul className="flex flex-col gap-6">
              {extras.map((k) => (
                <li key={k} className="flex flex-col gap-1.5 border-t border-line pt-5">
                  <h3 className="text-lg font-bold">{t(`extras.${k}.title`)}</h3>
                  <p className="text-[0.9375rem] leading-relaxed text-lavender">{t(`extras.${k}.text`)}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-6">
            <Eyebrow>{t('stepsEyebrow')}</Eyebrow>
            <ol className="flex flex-col gap-6">
              {steps.map((k, i) => (
                <li key={k} className="flex gap-4 border-t border-line pt-5">
                  <span className="font-mono text-2xl font-bold text-orange">{String(i + 1).padStart(2, '0')}</span>
                  <span className="flex flex-col gap-1.5">
                    <span className="text-lg font-bold">{t(`steps.${k}.title`)}</span>
                    <span className="text-[0.9375rem] leading-relaxed text-lavender">{t(`steps.${k}.text`)}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      <FaqSection
        eyebrow={t('faqEyebrow')}
        title={t('faqTitle')}
        items={faqKeys.map((k) => ({ q: t(`faq.${k}.q`), a: t(`faq.${k}.a`, { minOs: site.apps.ios.minOs }) }))}
      />
    </>
  )
}
