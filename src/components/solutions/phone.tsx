import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

/** A phone around a page; `children` fills the screen (390 × 844 like the pictures). */
export function Phone({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn('rounded-[2.75rem] border border-line-strong bg-black p-2.5 shadow-[0_40px_90px_-30px_rgb(0_0_0/0.9)]', className)}>
      <div className="relative aspect-[390/844] overflow-hidden rounded-[2.2rem] bg-ink-3">{children}</div>
    </div>
  )
}
