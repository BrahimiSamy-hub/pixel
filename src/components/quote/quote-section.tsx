import { type L10n, l, type Lang } from '@/shared/catalog/core'
import { Container } from '@/components/ui/container'
import { SectionHeader } from '@/components/ui/section-header'
import { QuoteForm } from './quote-form'

const text = {
  eyebrow: l('Devis gratuit', 'Free quote', 'عرض سعر مجاني'),
  title: l('Parlez-nous de votre projet.', 'Tell us about your project.', 'حدّثنا عن مشروعك.'),
} satisfies Record<string, L10n>

/** Page section holding the quote form (name, phone, message), anchored at #devis. */
export function QuoteSection({ index, locale, service }: { index: string; locale: Lang; service: string }) {
  return (
    <section id="devis" className="section-y scroll-mt-6 border-t border-line">
      <Container>
        <SectionHeader index={index} eyebrow={text.eyebrow[locale]} title={text.title[locale]} />
        <QuoteForm service={service} />
      </Container>
    </section>
  )
}
