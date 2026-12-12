import { Container } from '@/components/ui/container'
import { Faq, type FaqItem } from '@/components/ui/faq'
import { Eyebrow } from '@/components/ui/section-header'
import type { Tone } from '@/lib/studios'

/** A service page's FAQ: heading on the start side, the accordion (with FAQPage structured data) beside it. */
export function FaqSection({ eyebrow, title, items, tone = 'orange' }: { eyebrow: string; title: string; items: FaqItem[]; tone?: Tone }) {
  return (
    <section className="section-y">
      <Container className="flex flex-wrap gap-x-20 gap-y-10">
        <div className="flex min-w-0 flex-[1_1_20rem] flex-col gap-4">
          <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
          <h2 className="text-[clamp(2rem,3.6vw,3rem)] leading-[1.08] font-semibold tracking-[-0.03em]">{title}</h2>
        </div>
        <Faq tone={tone} className="min-w-0 flex-[2_1_35rem]" items={items} />
      </Container>
    </section>
  )
}
