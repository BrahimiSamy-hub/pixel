import { Check, Clock, MapPin } from 'lucide-react'
import Image from 'next/image'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import stage from '@/assets/portfolio/Shooting/shooting4.jpg'
import kid from '@/assets/portfolio/Shooting/shooting2.jpg'
import flares from '@/assets/portfolio/wedding/wedding.jpg'
import { StudioMap } from '@/components/sections/studio-map'
import { TimelineRail } from '@/components/sections/timeline'
import { Breadcrumbs } from '@/components/ui/breadcrumbs'
import { Container } from '@/components/ui/container'
import { Eyebrow, SectionHeader } from '@/components/ui/section-header'
import type { Locale } from '@/i18n/routing'
import { cn } from '@/lib/cn'
import { staticPageMetadata } from '@/lib/seo'
import { serviceThemeClass, toneClasses } from '@/lib/studios'
import { initials, teamLinkKeys } from '@/data/team'
import { getTeam } from '@/lib/content'
import { BehanceIcon, GitHubIcon, LinkedInIcon, WaslaIcon } from '@/components/ui/brand-icons'

/** Each network's logo in its official colour, no tile. */
const teamLinkMeta = {
  linkedin: { label: 'LinkedIn', Icon: LinkedInIcon, tile: 'text-[#0a66c2]' },
  github: { label: 'GitHub', Icon: GitHubIcon, tile: 'text-white' },
  behance: { label: 'Behance', Icon: BehanceIcon, tile: 'text-[#1769ff]' },
  wasla: { label: 'Wasla', Icon: WaslaIcon, tile: '' },
} as const

export async function generateMetadata({ params }: PageProps<'/[locale]/a-propos'>) {
  const { locale } = await params
  return staticPageMetadata(locale as Locale, 'about', '/a-propos')
}

const values = [
  { key: 'quality', Icon: Check, tone: 'bg-orange' },
  { key: 'support', Icon: Clock, tone: 'bg-teal' },
  { key: 'proximity', Icon: MapPin, tone: 'bg-yellow' },
] as const

const tools = ['Photoshop', 'Lightroom', 'Illustrator', 'After Effects', 'Premiere Pro', 'DaVinci Resolve', 'Figma', 'VS Code']

export default async function AboutPage({ params }: PageProps<'/[locale]/a-propos'>) {
  const { locale } = await params
  setRequestLocale(locale as Locale)
  const [t, tNav, team] = await Promise.all([getTranslations('About'), getTranslations('Nav'), getTeam(locale as Locale)])

  return (
    <>
      <section className="pt-12 md:pt-20 lg:pt-24">
        <Container className="flex flex-col gap-7">
          <Breadcrumbs items={[{ label: tNav('about') }]} />
          <Eyebrow index={t('eyebrow')}>{t('label')}</Eyebrow>
          <h1 className="max-w-[74rem] text-balance text-h1">
            {t('title')} <span className="text-orange">{t('titleAccent')}</span>
          </h1>
        </Container>
      </section>

      <Container className="flex flex-wrap items-end gap-5 pt-10">
        <div className="relative aspect-16/10 min-w-0 flex-[2_1_32rem] overflow-hidden rounded-card bg-ink-2">
          <Image src={stage} alt={t('galleryMain')} fill preload placeholder="blur" sizes="(min-width: 1024px) 860px, 100vw" className="object-cover" />
        </div>
        <div className="flex min-w-0 flex-[1_1_16rem] flex-col gap-5">
          <div className="relative aspect-[0.866] w-[78%] self-end overflow-hidden bg-ink-2 clip-hex">
            <Image src={kid} alt={t('galleryHex')} fill placeholder="blur" sizes="320px" className="object-cover" />
          </div>
          <div className="relative aspect-4/3 overflow-hidden rounded-card bg-ink-2">
            <Image src={flares} alt={t('gallerySmall')} fill placeholder="blur" sizes="(min-width: 1024px) 420px, 100vw" className="object-cover" />
          </div>
        </div>
      </Container>

      <section className="section-y">
        <Container className="flex flex-wrap gap-x-20 gap-y-10">
          <h2 className="min-w-0 flex-[1_1_24rem] text-balance text-[clamp(2rem,3.6vw,3rem)] leading-[1.1] font-semibold tracking-[-0.03em] rtl:leading-[1.35]">
            {t('introTitle')}
          </h2>
          <div className="flex min-w-0 flex-[1.3_1_30rem] flex-col gap-5 text-lead text-lavender">
            <p>{t('introP1')}</p>
            <p>{t('introP2')}</p>
          </div>
        </Container>
      </section>

      <section className="section-y border-y border-line bg-ink-2">
        <Container>
          <SectionHeader index="01" eyebrow={t('values.eyebrow')} title={t('values.title')} />
          <div className="grid grid-cols-[repeat(auto-fit,minmax(17.5rem,1fr))] gap-6">
            {values.map(({ key, Icon, tone }) => (
              <div key={key} className="flex flex-col gap-4 rounded-card border border-line bg-ink p-9">
                <span className={cn('flex h-16 w-14 items-center justify-center text-ink clip-hex', tone)}>
                  <Icon size={24} strokeWidth={2} aria-hidden />
                </span>
                <h3 className="mt-2 text-2xl font-semibold tracking-[-0.02em]">{t(`values.${key}.title`)}</h3>
                <p className="leading-relaxed text-mist">{t(`values.${key}.text`)}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-y">
        <Container>
          <SectionHeader index="02" eyebrow={t('timeline.eyebrow')} title={t('timeline.title')} />
          <TimelineRail />
          <div className="mt-16 flex flex-wrap items-center gap-2.5">
            <span className="me-2.5 text-label text-mist">{t('tools')}</span>
            {tools.map((tool) => (
              <span key={tool} className="rounded-full border border-line px-3.5 py-2 text-sm text-lavender" lang="en">
                {tool}
              </span>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-y border-y border-line bg-ink-2">
        <Container>
          <SectionHeader index="03" eyebrow={t('team.eyebrow')} title={t('team.title')} />
          <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(15rem,100%),1fr))] gap-6">
            {team.map((member) => (
              <li key={member.name} className={cn('flex flex-col gap-4', member.service && serviceThemeClass[member.service])}>
                {/* Photo when there is one; until then, the initials on a tile in the member's service colour. */}
                <div className={cn('group relative flex aspect-4/5 items-center justify-center overflow-hidden rounded-card border border-line', toneClasses[member.service ?? 'orange'].soft)}>
                  {member.photo ? (
                    <Image src={member.photo} alt={member.name} fill sizes="(min-width: 1280px) 300px, (min-width: 768px) 33vw, 100vw" className="object-cover" />
                  ) : (
                    <span aria-hidden className={cn('text-[clamp(3.5rem,6vw,5rem)] font-extrabold tracking-[-0.04em] [font-stretch:112%]', toneClasses[member.service ?? 'orange'].text)}>
                      {initials(member.name)}
                    </span>
                  )}
                  <span className={cn('absolute inset-s-4 top-4 h-3.5 w-3 clip-mark', toneClasses[member.service ?? 'orange'].bg)} aria-hidden />
                  {/* Profile links as the tile's footer: a dark fade keeps them readable over any photo. Mouse devices reveal it on hover or keyboard focus; touch screens always show it. */}
                  {teamLinkKeys.some((k) => member.links?.[k]) ? (
                    <div className="absolute inset-x-0 bottom-0 flex justify-center team-links-bar px-4 pt-14 pb-4 transition-[opacity,translate] duration-300 ease-out motion-reduce:transition-none [@media(hover:hover)]:translate-y-2 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-focus-within:translate-y-0 [@media(hover:hover)]:group-focus-within:opacity-100 [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100">
                      <ul className="flex flex-wrap justify-center gap-4">
                        {teamLinkKeys.map((k) => {
                          const href = member.links?.[k]
                          if (!href) return null
                          const { label, Icon, tile } = teamLinkMeta[k]
                          return (
                            <li key={k}>
                              <a
                                href={href}
                                target="_blank"
                                rel="noopener noreferrer me"
                                aria-label={`${member.name} · ${label}`}
                                title={label}
                                className={cn('flex size-11 items-center justify-center rounded-lg drop-shadow-[0_2px_6px_rgb(0_0_0/0.5)] transition-[translate,filter] duration-200 hover:-translate-y-0.5 hover:brightness-125 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none', tile)}
                              >
                                <Icon size={k === 'wasla' ? 36 : 28} />
                              </a>
                            </li>
                          )
                        })}
                      </ul>
                    </div>
                  ) : null}
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="text-xl font-semibold tracking-[-0.02em]">{member.name}</h3>
                  <p className="text-[0.9375rem] leading-snug text-lavender">{member.role}</p>
                  {member.studio ? (
                    <p className="flex items-center gap-1.5 text-sm text-mist">
                      <MapPin size={14} aria-hidden className={toneClasses[member.service ?? 'orange'].text} />
                      {t(`team.studios.${member.studio}`)}
                    </p>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <Container className="pt-[clamp(4.5rem,9vw,8rem)]">
        <section className="flex flex-wrap overflow-hidden rounded-block border border-line bg-ink-2">
          <div className="flex min-w-0 flex-[1_1_26rem] flex-col gap-5 p-8 sm:p-12 lg:p-16">
            <Eyebrow index="04">{t('visit.eyebrow')}</Eyebrow>
            <h2 className="text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.05] font-semibold tracking-[-0.035em]">{t('visit.title')}</h2>
            <p className="text-[1.0625rem] leading-relaxed text-lavender">{t('visit.text')}</p>
            <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 text-[0.9375rem]">
              <dt className="text-mist">{t('visit.city')}</dt>
              <dd>{t('visit.cityValue')}</dd>
              <dt className="text-mist">{t('visit.hours')}</dt>
              <dd>{t('visit.hoursValue')}</dd>
            </dl>
          </div>
          <StudioMap
            className="flex-[1.2_1_26rem]"
            labels={{
              studios: { batna: t('team.studios.batna'), algiers: t('team.studios.algiers') },
              maps: { batna: t('visit.mapLabel', { city: t('team.studios.batna') }), algiers: t('visit.mapLabel', { city: t('team.studios.algiers') }) },
              toggle: t('visit.mapToggle'),
            }}
          />
        </section>
      </Container>
    </>
  )
}
