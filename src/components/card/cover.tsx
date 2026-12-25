/* eslint-disable @next/next/no-img-element -- already resized WebP from the Pixel API's file server */
import type { CardData, CardLang } from '@/lib/card-types'
import styles from './card-page.module.css'
import { MapFrame } from './map-frame'

/** Contour lines around two hills, in the client's colours. Also what shows until the map is there. */
function Contours() {
  const hill = (x: number, y: number, count: number, tilt: number) =>
    Array.from({ length: count }, (_, i) => {
      const r = 16 + i * 17
      return (
        <path
          key={`${x}-${i}`}
          transform={`translate(${x} ${y}) rotate(${tilt + i * 5})`}
          d={`M${-r * 1.45} 0C${-r * 1.4} ${-r * 0.75} ${-r * 0.45} ${-r * 1.08} ${r * 0.25} ${-r * 0.9}S${r * 1.6} ${-r * 0.5} ${r * 1.45} ${r * 0.18} ${r * 0.55} ${r * 1.02} ${-r * 0.2} ${r * 0.92} ${-r * 1.5} ${r * 0.7} ${-r * 1.45} 0Z`}
        />
      )
    })
  return (
    <svg className={styles.contours} viewBox="0 0 520 240" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <g fill="none" stroke="var(--on-p)" strokeOpacity="0.26" strokeWidth="1.5">
        {hill(318, 128, 17, -14)}
      </g>
      <circle cx="318" cy="128" r="9" fill="var(--a)" />
    </svg>
  )
}

/** Google Maps when there is a place to show, else the client's photo, else the drawn pattern. */
export function Cover({ card, photo, lang, directions, label }: { card: CardData; photo?: string; lang: CardLang; directions?: string; label: string }) {
  const place = card.mapPoint ? `${card.mapPoint.lat},${card.mapPoint.lng}` : card.address
  // Google writes its terms at the end of the line. Its French wording is long enough to run under
  // the profile picture, and they must stay visible; street names are the same in every language.
  const map = place && `https://www.google.com/maps?q=${encodeURIComponent(place)}${card.mapPoint ? '&z=16' : ''}&output=embed&hl=${lang === 'ar' ? 'ar' : 'en'}`
  return (
    <div className={styles.cover}>
      <Contours />
      {map ? <MapFrame src={map} /> : photo && <img src={photo} alt="" className={styles.coverPhoto} fetchPriority="high" />}
      {map && directions && (
        <a href={directions} target="_blank" rel="noopener noreferrer" className={styles.coverLink} aria-label={label} />
      )}
    </div>
  )
}
