import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import appIcon from '@/assets/brand/pixel-app-icon.png'
import logo from '@/assets/brand/pixel-logo-dark.svg'
import { AppleIcon, FacebookIcon, GooglePlayIcon, InstagramIcon, TikTokIcon, WhatsAppIcon } from '@/components/ui/brand-icons'
import { ButtonLink } from '@/components/ui/button'
import { Container } from '@/components/ui/container'
import { Link } from '@/i18n/navigation'
import { solutionKeys, solutionPaths } from '@/data/solution-paths'
import { cities } from '@/lib/nav'
import { site } from '@/lib/site'
import { studioList } from '@/lib/studios'
import { OpenCartLink } from './cart-button'
import { CookieSettingsButton } from './cookie-consent'
import { LocaleSwitcher } from './locale-switcher'
import { RouteLogo } from './route-theme'
import type { Contact } from '@/lib/contact'

const socialLinks = [
  { label: 'Instagram', href: site.socials.instagram.href, Icon: InstagramIcon },
  { label: 'TikTok', href: site.socials.tiktok.href, Icon: TikTokIcon },
  { label: 'Facebook', href: site.socials.facebook.href, Icon: FacebookIcon },
]

function FooterHeading({ children }: { children: React.ReactNode }) {
  return <h2 className="mb-2 text-label text-orange">{children}</h2>
}

export function StoreBadge({ href, small, store, Icon }: { href: string; small: string; store: string; Icon: typeof AppleIcon }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${small} ${store}`}
      className="flex min-h-14 items-center gap-2.5 border border-line bg-ink px-3 sm:gap-3 sm:px-4 text-white transition-colors hover:border-orange hover:text-orange"
    >
      <Icon size={24} className="shrink-0" />
      <span className="flex flex-col leading-tight">
        <span className="text-[0.6875rem] text-mist">{small}</span>
        <span className="text-base font-bold tracking-[-0.01em] whitespace-nowrap sm:text-lg">{store}</span>
      </span>
    </a>
  )
}

function AppBanner() {
  const t = useTranslations('Footer.appBanner')
  return (
    <div data-app-place="footer" className="on-dark flex flex-wrap items-center gap-x-5 gap-y-6 border border-line bg-ink-2 p-5 shadow-[0_24px_60px_-20px_rgb(0_0_0/0.6)] sm:p-6 md:gap-x-8 md:p-8">
      <Image src={appIcon} alt={t('iconAlt')} sizes="80px" className="size-16 shrink-0 rounded-2xl md:size-20" />
      <div className="flex min-w-0 flex-[1_1_11rem] flex-col gap-1.5 md:flex-[1_1_16rem]">
        <p className="text-label text-orange">{t('eyebrow')}</p>
        <h2 className="text-xl leading-tight font-extrabold sm:text-2xl tracking-[-0.02em] text-white [font-stretch:112%] md:text-3xl">{t('title')}</h2>
        <p className="text-[0.9375rem] leading-relaxed text-lavender">{t('text')}</p>
      </div>
      <div className="grid w-full grid-cols-[repeat(auto-fit,minmax(8.75rem,1fr))] gap-3 sm:flex sm:w-auto">
        <StoreBadge href={site.apps.ios.url} small={t('appStoreSmall')} store="App Store" Icon={AppleIcon} />
        <StoreBadge href={site.apps.android.url} small={t('googlePlaySmall')} store="Google Play" Icon={GooglePlayIcon} />
      </div>
    </div>
  )
}

/** `contact`: set in the ERP dashboard (getContact). */
export function Footer({ contact }: { contact: Contact }) {
  const t = useTranslations('Footer')
  const tStudios = useTranslations('Studios')
  const tNav = useTranslations('Nav')
  const tCity = useTranslations('City.names')
  const tTop = useTranslations('TopBar')

  return (
    <footer className="mt-auto">
      {/* CTA band: a full flame aplat (the sub-brand gradient on service pages), with an amber P symbol bleeding off the edge. The app box lies on it, so one background runs behind both. */}
      <section className="brand-fill relative overflow-hidden bg-orange text-ink">
        {/* Clear of the words and of the app box: on phones it has its own room under the buttons. */}
        <div aria-hidden className="absolute -inset-e-12 -bottom-12 aspect-[0.886] w-88 bg-amber clip-mark md:-inset-e-28 md:-bottom-8 lg:-inset-e-18 lg:-bottom-20 lg:w-[32rem] xl:-inset-e-22 xl:-bottom-52 xl:w-[46rem] min-[112rem]:-inset-e-12 min-[112rem]:-bottom-68 min-[112rem]:w-[52rem]" />
        <Container className="relative pt-4 sm:pt-10">
          <AppBanner />
        </Container>
        <Container className="relative flex flex-wrap items-center justify-between gap-10 pt-12 pb-84 rtl:pb-92 md:pt-16 md:pb-20 md:rtl:pb-20 lg:pt-20 lg:pb-28 lg:rtl:pb-28">
          <div className="flex min-w-0 flex-[1_1_32rem] flex-col gap-6 md:max-w-[62.5vw] lg:max-w-xl min-[90rem]:max-w-2xl">
            <p className="text-label font-bold">{t('eyebrow')}</p>
            <h2 className="text-h1">
              {t('title')}
              <br />
              {t('titleAccent')}
            </h2>
            <p className="max-w-lg text-lg leading-relaxed text-ink/80">{t('lead')}</p>
            <div className="mt-2 flex flex-wrap gap-3">
              <ButtonLink href="/contact" variant="ink">
                {t('cta')}
                <ArrowRight size={18} aria-hidden className="flip-rtl" />
              </ButtonLink>
              <a
                href={contact.whatsapp.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-14 items-center gap-3 border-2 border-ink px-7 font-mono text-lg font-bold tracking-[0.16em] uppercase transition-colors hover:bg-ink hover:text-white"
              >
                <WhatsAppIcon size={18} />
                WhatsApp
              </a>
            </div>
          </div>
        </Container>
      </section>

      <Container>
        <div className="flex flex-wrap gap-x-10 gap-y-12 pt-16 md:pt-20">
          <div className="flex min-w-0 flex-[1.6_1_17rem] flex-col gap-5">
            <RouteLogo pixel={logo} alt={site.name} className="h-auto w-56 self-start" />
            <p className="max-w-xs text-[0.9375rem] leading-relaxed text-mist">{t('about')}</p>
            <ul className="flex gap-2.5">
              {socialLinks.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    aria-label={label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex size-11 items-center justify-center border border-line bg-ink-2 text-white hover:border-orange hover:text-orange"
                  >
                    <Icon size={17} />
                  </a>
                </li>
              ))}
            </ul>
            <LocaleSwitcher />
          </div>

          <nav aria-labelledby="footer-studios" className="flex-[1_1_11rem]">
            <FooterHeading>
              <span id="footer-studios">{t('studios')}</span>
            </FooterHeading>
            <ul className="flex flex-col gap-3 text-[0.9375rem]">
              {studioList.map((s) => (
                <li key={s.key}>
                  <Link href={s.href} className="text-lavender hover:text-white">
                    {tStudios(`${s.key}.category`)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-sell" className="flex-[1_1_12rem]">
            <FooterHeading>
              <span id="footer-sell">{tNav('sell')}</span>
            </FooterHeading>
            <ul className="flex flex-col gap-3 text-[0.9375rem]">
              {solutionKeys.map((key) => (
                <li key={key}>
                  <Link href={solutionPaths[key]} className="text-lavender hover:text-white">
                    {tNav(`solutions.${key}.title`)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-agency" className="flex-[1_1_10rem]">
            <FooterHeading>
              <span id="footer-agency">{t('agency')}</span>
            </FooterHeading>
            <ul className="flex flex-col gap-3 text-[0.9375rem]">
              <li><Link href="/a-propos" className="text-lavender hover:text-white">{tNav('about')}</Link></li>
              <li><Link href="/portfolio" className="text-lavender hover:text-white">{tNav('portfolio')}</Link></li>
              <li><Link href="/temoignages" className="text-lavender hover:text-white">{t('testimonials')}</Link></li>
              <li><Link href="/blog" className="text-lavender hover:text-white">{tNav('blog')}</Link></li>
              <li><Link href="/application" data-app-place="footer" className="text-lavender hover:text-white">{t('app')}</Link></li>
              <li><Link href="/contact" className="text-lavender hover:text-white">{tNav('contact')}</Link></li>
            </ul>
          </nav>

          <nav aria-labelledby="footer-shop" className="flex-[1_1_10rem]">
            <FooterHeading>
              <span id="footer-shop">{t('shop')}</span>
            </FooterHeading>
            <ul className="flex flex-col gap-3 text-[0.9375rem]">
              <li><Link href="/boutique" className="text-lavender hover:text-white">{t('posters')}</Link></li>
              <li><Link href="/loup-garou-regles" className="text-lavender hover:text-white">{t('games')}</Link></li>
              <li><Link href="/publicite" className="text-lavender hover:text-white">{t('neons')}</Link></li>
              <li><OpenCartLink className="text-lavender hover:text-white">{t('myCart')}</OpenCartLink></li>
            </ul>
          </nav>

          <div className="flex flex-[1.3_1_14rem] flex-col gap-3 text-[0.9375rem] text-lavender">
            <FooterHeading>{t('contact')}</FooterHeading>
            <a href={contact.phone.href} className="self-start text-[1.375rem] font-extrabold tracking-[-0.02em] text-white [font-stretch:112%]" dir="ltr">
              {contact.phone.display}
            </a>
            <a href={`mailto:${contact.email}`} className="hover:text-white">
              {contact.email}
            </a>
            <span>{tTop('location')}</span>
            <span>{t('hours')}</span>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-x-3.5 gap-y-2.5 border-y border-line py-5 text-sm text-mist">
          <span className="me-2 text-label text-white">{t('cities')}</span>
          {cities.map((c, i) => (
            <span key={c.key} className="flex items-center gap-3.5">
              <Link href={c.href} className="text-lavender hover:text-white">
                {tCity(c.key)}
              </Link>
              {i < cities.length - 1 ? <span aria-hidden>·</span> : null}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 py-7 pb-10 text-[0.8125rem] text-mist">
          <span>{t('rights', { year: new Date().getFullYear() })}</span>
          <div className="flex flex-wrap gap-x-6 gap-y-3">
            <Link href="/politique-de-confidentialite" className="hover:text-white">{t('privacy')}</Link>
            <Link href="/conditions-dutilisation" className="hover:text-white">{t('terms')}</Link>
            <Link href="/loup-garou-regles" className="hover:text-white">{t('werewolf')}</Link>
            <CookieSettingsButton label={t('cookies')} />
          </div>
        </div>
      </Container>
    </footer>
  )
}
