import { Link } from '@/i18n/navigation'
import { tidy } from '@/lib/typography'

const link = /\[([^\]]+)\]\(([^)]+)\)/g

/** Article text with `[words](/path)` turned into links. */
export function RichText({ children }: { children: string }) {
  const parts = tidy(children).split(link)
  // split() gives: text, words, address, text, …
  return parts.map((part, i) => {
    if (i % 3 === 0) return part
    if (i % 3 === 2) return null
    const href = parts[i + 1]!
    const className = 'font-semibold text-white underline decoration-orange decoration-2 underline-offset-4 hover:text-orange'
    return href.startsWith('/') ? (
      <Link key={i} href={href} className={className}>
        {part}
      </Link>
    ) : (
      <a key={i} href={href} className={className}>
        {part}
      </a>
    )
  })
}
