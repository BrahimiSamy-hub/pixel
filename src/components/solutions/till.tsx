import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

/** The touch screen of a till around a picture of the software. */
export function Till({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn('rounded-[clamp(0.9rem,1.8vw,1.75rem)] border border-line-strong bg-black p-[clamp(0.4rem,0.8vw,0.75rem)] shadow-[0_40px_90px_-30px_rgb(0_0_0/0.9)]', className)}>
      <div className="overflow-hidden rounded-[clamp(0.6rem,1.2vw,1.15rem)]">{children}</div>
    </div>
  )
}
