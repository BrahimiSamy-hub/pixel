import Image from 'next/image'
import type { PostSection } from '@/data/posts'
import { cn } from '@/lib/cn'
import { tidy } from '@/lib/typography'
import { RichText } from './rich-text'

const text = 'text-lg leading-relaxed text-lavender'

/** One part of an article: text, list or steps, price table, photo. */
export function ArticleSection({ id, section: s, bullet }: { id: string; section: PostSection; bullet: string }) {
  return (
    <section id={id} className="flex scroll-mt-28 flex-col gap-4">
      <h2 className="text-[clamp(1.5rem,2.6vw,2rem)] leading-tight font-semibold tracking-[-0.02em] text-balance">{tidy(s.h)}</h2>
      {s.p.map((p) => (
        <p key={p} className={text}>
          <RichText>{p}</RichText>
        </p>
      ))}
      {s.list ? (
        <ul className="flex flex-col gap-2.5 text-lg text-lavender">
          {s.list.map((li) => (
            <li key={li} className="flex gap-3">
              <span aria-hidden className={cn('mt-2.5 h-3 w-2.75 shrink-0 clip-hex', bullet)} />
              <span>
                <RichText>{li}</RichText>
              </span>
            </li>
          ))}
        </ul>
      ) : null}
      {s.steps ? (
        <ol className="flex flex-col gap-3 text-lg text-lavender">
          {s.steps.map((step, i) => (
            <li key={step} className="flex gap-4">
              <span aria-hidden className="w-6 shrink-0 font-extrabold text-orange tabular-nums">
                {i + 1}
              </span>
              <span>
                <RichText>{step}</RichText>
              </span>
            </li>
          ))}
        </ol>
      ) : null}
      {s.table ? (
        <figure className="my-2 flex flex-col gap-3">
          <div className="overflow-x-auto rounded-card border border-line" tabIndex={0} role="region" aria-label={s.h}>
            <table className="w-full border-collapse text-start text-[0.9375rem] sm:text-base">
              <thead className="bg-ink-2">
                <tr>
                  {s.table.head.map((cell) => (
                    <th key={cell} scope="col" className="px-2 py-3.5 first:ps-3 last:pe-3 sm:px-5 sm:first:ps-5 sm:last:pe-5 text-start text-sm font-semibold text-mist">
                      {tidy(cell)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {s.table.rows.map((row) => (
                  <tr key={row[0]} className="border-t border-line">
                    {row.map((cell, i) =>
                      i === 0 ? (
                        <th key={i} scope="row" className="px-2 py-3.5 first:ps-3 last:pe-3 sm:px-5 sm:first:ps-5 sm:last:pe-5 text-start font-semibold">
                          {tidy(cell)}
                        </th>
                      ) : (
                        <td key={i} className="px-2 py-3.5 first:ps-3 last:pe-3 sm:px-5 sm:first:ps-5 sm:last:pe-5 text-lavender tabular-nums">
                          {tidy(cell)}
                        </td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {s.table.note ? <figcaption className="text-sm text-mist">{tidy(s.table.note)}</figcaption> : null}
        </figure>
      ) : null}
      {s.image ? (
        <figure className="my-2 flex flex-col gap-3">
          <Image src={s.image.src} alt={s.image.alt} placeholder="blur" sizes="(min-width: 800px) 720px, 100vw" className={cn('h-auto w-full rounded-card border border-line', s.image.src.height > s.image.src.width && 'max-w-md')} />
          <figcaption className="text-sm text-mist">{tidy(s.image.caption)}</figcaption>
        </figure>
      ) : null}
      {s.after?.map((p) => (
        <p key={p} className={text}>
          <RichText>{p}</RichText>
        </p>
      ))}
    </section>
  )
}
