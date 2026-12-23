import { ArrowRight, Contact, QrCode, ReceiptText, UtensilsCrossed } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { solutionKeys, solutionPaths, type SolutionKey } from '@/data/solution-paths'
import { solutionLabels } from '@/data/solutions'
import { Link } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'
import { cn } from '@/lib/cn'

const icons: Record<SolutionKey, typeof QrCode> = { menu: UtensilsCrossed, pos: ReceiptText, card: Contact, qr: QrCode }

/** Links to the products, on the home page, the services page and at the end of each product. */
export function SolutionCards({ locale, except }: { locale: Locale; except?: SolutionKey }) {
  const t = useTranslations('Nav')
  const keys = solutionKeys.filter((key) => key !== except)
  return (
    <ul className={cn('grid gap-px border border-line bg-line sm:grid-cols-2', keys.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4')}>
      {keys.map((key) => {
        const Icon = icons[key]
        return (
          <li key={key} className={cn('bg-ink', keys.length === 3 && 'sm:last:col-span-2 lg:last:col-span-1')}>
            <Link href={solutionPaths[key]} className="group flex h-full flex-col gap-4 p-7 transition-colors hover:bg-ink-2">
              <Icon size={30} strokeWidth={1.6} aria-hidden className="text-orange" />
              <h3 className="mt-6 text-2xl leading-tight font-bold tracking-[-0.02em]">{t(`solutions.${key}.title`)}</h3>
              <p className="leading-relaxed text-mist">{t(`solutions.${key}.text`)}</p>
              <span aria-hidden className="mt-auto flex items-center gap-2.5 pt-4 font-semibold text-orange">
                {solutionLabels[locale].discover}
                <ArrowRight size={18} className="flip-rtl transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
              </span>
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
