import Image from 'next/image'
import { getTranslations } from 'next-intl/server'
import { Breadcrumbs } from '@/components/ui/breadcrumbs'
import { ButtonLink } from '@/components/ui/button'
import { Container } from '@/components/ui/container'
import { JsonLd } from '@/components/ui/json-ld'
import { SectionHeader } from '@/components/ui/section-header'
import { projectPath, type Project } from '@/data/projects'
import type { Locale } from '@/i18n/routing'
import { cn } from '@/lib/cn'
import { projectJsonLd } from '@/lib/structured-data'
import { Layers } from './layers'
import { techIcons } from './tech-icons'

const picture = 'h-auto w-full rounded-tile border border-line'

/** A case study, in the order of its Instagram post: cover, reveal, screens, layers, identity, stack, more pages. */
export async function ProjectPage({ project, locale }: { project: Project; locale: Locale }) {
  const [t, tNav, tPortfolio] = await Promise.all([getTranslations('CaseStudy'), getTranslations('Nav'), getTranslations('Portfolio')])
  const layers = project.layers[locale]

  return (
    <article>
      <JsonLd
        data={projectJsonLd({
          locale,
          path: projectPath(project),
          name: `${project.title[locale]} ${project.accent[locale]}`,
          description: project.meta.description[locale],
          image: project.cover.src.src,
          year: project.year,
          client: project.client,
        })}
      />

      <section className="border-b border-line">
        <Container className="grid items-center gap-x-16 gap-y-12 pt-12 pb-14 md:pt-16 md:pb-20 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
          <div className="flex min-w-0 flex-col gap-7">
            <Breadcrumbs
              items={[
                { label: tNav('portfolio'), href: '/portfolio' },
                { label: tPortfolio(`categories.${project.category}`), href: `/portfolio/${project.category}` },
                { label: project.client },
              ]}
            />
            <p className="text-label text-orange">
              {t('number', { number: project.number })} · {project.kind[locale]}
            </p>
            <h1 className="text-[clamp(2.5rem,5vw,5rem)] text-h1">
              {project.title[locale]} <span className="text-orange">{project.accent[locale]}</span>
            </h1>
            <p className="max-w-xl text-lead text-lavender">{project.lead[locale]}</p>
            <div className="flex flex-wrap gap-3.5">
              <ButtonLink href={project.quoteHref}>{t('cta')}</ButtonLink>
              {project.link ? (
                <ButtonLink href={project.link.href} variant="secondary">
                  {project.link.label[locale]}
                </ButtonLink>
              ) : null}
            </div>
            <dl className="mt-2 grid grid-cols-2 gap-x-8 gap-y-5 border-t border-line pt-7">
              {project.facts.map((fact) => (
                <div key={fact.label.fr}>
                  <dt className="text-sm text-mist">{fact.label[locale]}</dt>
                  <dd className="mt-1 font-semibold">{fact.value[locale]}</dd>
                </div>
              ))}
            </dl>
          </div>
          <Image
            src={project.cover.src}
            alt={project.cover.alt[locale]}
            preload
            placeholder="blur"
            sizes="(min-width: 1360px) 580px, (min-width: 1024px) 44vw, 100vw"
            className={cn(picture, 'max-lg:aspect-square max-lg:object-cover')}
          />
        </Container>
      </section>

      <section className="section-y">
        <Container>
          <SectionHeader index="01" eyebrow={t('intro')} title={project.intro.title[locale]} aside={project.intro.text[locale]} />
          <Image src={project.intro.image.src} alt={project.intro.image.alt[locale]} placeholder="blur" sizes="(min-width: 1360px) 1280px, 100vw" className={picture} />
        </Container>
      </section>

      <section className="section-y border-y border-line bg-ink-2">
        <Container>
          <SectionHeader index="02" eyebrow={t('screens.eyebrow')} title={t('screens.title')} />
          <div className="grid gap-6 lg:grid-cols-2">
            {project.screens.map((screen) => (
              <figure key={screen.label.fr} className="flex flex-col gap-3.5">
                <Image src={screen.src} alt={screen.alt[locale]} placeholder="blur" sizes="(min-width: 1360px) 630px, (min-width: 1024px) 48vw, 100vw" className={picture} />
                <figcaption className="text-label text-mist">{screen.label[locale]}</figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-y">
        <Container>
          <SectionHeader index="03" eyebrow={t('behind.eyebrow')} title={t('behind.title')} aside={t('behind.lead')} />
          <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
            <Layers
              label={t('behind.alt')}
              items={[
                { key: 'design', src: layers.design, name: t('behind.design') },
                { key: 'content', src: layers.content, name: t('behind.content') },
                { key: 'structure', src: layers.structure, name: t('behind.structure') },
              ]}
            />
            <dl className="divide-y divide-line border-y border-line">
              {project.figures.map((figure) => (
                <div key={figure.value} className="flex items-center gap-6 py-6">
                  <dt className="order-2 text-lavender">{figure.label[locale]}</dt>
                  <dd className="order-1 min-w-28 text-[clamp(2.5rem,4vw,3.5rem)] leading-none font-extrabold tracking-tight whitespace-nowrap text-orange tabular-nums">{figure.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      <section className="section-y border-y border-line bg-ink-2">
        <Container>
          <SectionHeader index="04" eyebrow={t('identity.eyebrow')} title={t('identity.title')} />
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5" aria-label={t('identity.colors')}>
            {project.colors.map((color) => (
              <li key={color.hex} className="overflow-hidden max-sm:last:odd:col-span-2 rounded-card border border-line bg-ink">
                <span className="block h-28 border-b border-line md:h-36" style={{ background: color.hex }} aria-hidden />
                <span className="flex flex-col gap-0.5 px-4 py-3.5">
                  <strong className="font-semibold">{color.name}</strong>
                  <span dir="ltr" className="text-sm text-mist rtl:text-end">
                    {color.hex}
                  </span>
                </span>
              </li>
            ))}
          </ul>
          <ul className="mt-6 grid gap-4 md:grid-cols-3" aria-label={t('identity.fonts')}>
            {project.fonts.map((font) => (
              <li key={font.name} className="flex flex-col gap-5 rounded-card border border-line bg-ink p-7">
                <span className="text-6xl leading-tight font-bold" style={{ fontFamily: font.family }} aria-hidden>
                  {font.sample}
                </span>
                <span className="flex flex-col gap-0.5">
                  <strong className="font-semibold">{font.name}</strong>
                  <span className="text-sm text-mist">{font.use[locale]}</span>
                </span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="section-y">
        <Container>
          <SectionHeader index="05" eyebrow={t('stack.eyebrow')} title={t('stack.title')} />
          <div className="flex flex-col gap-10">
            {project.stack.map((group) => (
              <div key={group.title.fr}>
                <h3 className="mb-5 text-xl font-semibold">{group.title[locale]}</h3>
                <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
                  {group.items.map((tool) => (
                    <li key={tool.name} className="flex flex-col gap-5 rounded-card border border-line bg-ink-2 p-5 sm:p-6">
                      {tool.icon ? (
                        <svg viewBox="0 0 24 24" className="size-9 fill-orange" aria-hidden>
                          <path d={techIcons[tool.icon]} />
                        </svg>
                      ) : null}
                      <span className="flex flex-col gap-1">
                        <strong className="font-semibold">{tool.name}</strong>
                        <span className="text-[0.9375rem] text-mist">{tool.benefit[locale]}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-y border-y border-line bg-ink-2">
        <Container>
          <SectionHeader index="06" eyebrow={t('more.eyebrow')} title={t('more.title')} />
          <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {project.gallery.map((item) => (
              <li key={item.src.src} className={cn('relative overflow-hidden rounded-tile border border-line', item.wide ? 'col-span-full aspect-3/2 lg:aspect-2/1' : 'aspect-3/4')}>
                <Image
                  src={item.src}
                  alt={item.alt[locale]}
                  fill
                  placeholder="blur"
                  sizes={item.wide ? '(min-width: 1360px) 1280px, 100vw' : '(min-width: 1360px) 305px, (min-width: 1024px) 24vw, 50vw'}
                  className="object-cover"
                />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="section-y">
        <Container className="flex flex-col items-start gap-7">
          <h2 className="max-w-4xl text-h2">{t('end.title')}</h2>
          <p className="max-w-xl text-lead text-lavender">{t('end.text')}</p>
          <div className="flex flex-wrap gap-3.5">
            <ButtonLink href={project.quoteHref}>{t('cta')}</ButtonLink>
            <ButtonLink href={`/portfolio/${project.category}`} variant="secondary">
              {t('end.back')}
            </ButtonLink>
          </div>
        </Container>
      </section>
    </article>
  )
}
