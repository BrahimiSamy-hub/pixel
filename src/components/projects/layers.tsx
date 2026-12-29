import Image, { type StaticImageData } from 'next/image'
import type { ReactNode } from 'react'
import styles from './layers.module.css'

/**
 * One page seen as its three layers: structure, content, design. They lie flat on each other and
 * come apart as the visitor scrolls (CSS only); browsers without scroll animations, and visitors
 * who prefer less motion, see them already open.
 */
export function Layers({ items, label }: { items: { key: 'design' | 'content' | 'structure'; src: StaticImageData; name: ReactNode }[]; label: string }) {
  return (
    <figure className={styles.figure}>
      <div className={styles.stage} role="img" aria-label={label}>
        {items.map((item) => (
          <div key={item.key} className={styles.layer} data-layer={item.key}>
            <Image src={item.src} alt="" fill sizes="(min-width: 1024px) 760px, 90vw" />
          </div>
        ))}
      </div>
      <figcaption>
        <ol className={styles.names}>
          {items.map((item) => (
            <li key={item.key}>{item.name}</li>
          ))}
        </ol>
      </figcaption>
    </figure>
  )
}
