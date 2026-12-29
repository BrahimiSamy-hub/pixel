import { useTranslations } from 'next-intl'
import { ButtonLink } from '@/components/ui/button'
import { Container } from '@/components/ui/container'
import { LogoScatter } from '@/components/ui/logo-art'
import { Link } from '@/i18n/navigation'

export default function NotFound() {
  const t = useTranslations('NotFound')
  const tNav = useTranslations('Nav')

  return (
    <section className="relative overflow-hidden bg-[radial-gradient(var(--color-line-strong)_1px,transparent_1px)] bg-size-[34px_34px]">
      <Container className="relative flex flex-wrap items-center justify-center gap-x-18 gap-y-10 py-14 md:py-30">
        <LogoScatter label={t('logoAlt')} className="h-auto w-80 max-w-[80vw] md:w-110" />
        <div className="flex max-w-150 min-w-0 flex-[1_1_27.5rem] flex-col gap-6">
          <p aria-label={t('label')} className="flex items-center gap-1 text-[clamp(6rem,14vw,12.5rem)] leading-[0.85] font-bold tracking-[-0.06em]" dir="ltr">
            <span aria-hidden>4</span>
            <span aria-hidden className="mx-[0.04em] inline-block h-[0.79em] w-[0.7em] bg-linear-90 from-ember via-flame to-amber clip-mark" />
            <span aria-hidden>4</span>
          </p>
          <h1 className="text-[clamp(2rem,3.8vw,3.25rem)] leading-[1.05] font-semibold tracking-[-0.035em]">{t('title')}</h1>
          <p className="text-lead text-lavender">{t('text')}</p>
          <div className="flex flex-wrap gap-3.5">
            <ButtonLink href="/">{t('home')}</ButtonLink>
            <ButtonLink href="/contact" variant="secondary">
              {t('contact')}
            </ButtonLink>
          </div>
          <nav aria-label={t('popular')} className="flex flex-wrap gap-x-5 gap-y-2.5 border-t border-line pt-5 text-[0.9375rem]">
            <span className="text-mist">{t('popular')}</span>
            <Link href="/services" className="underline underline-offset-4">{tNav('services')}</Link>
            <Link href="/portfolio" className="underline underline-offset-4">{tNav('portfolio')}</Link>
            <Link href="/boutique" className="underline underline-offset-4">{tNav('shop')}</Link>
          </nav>
        </div>
      </Container>
    </section>
  )
}
