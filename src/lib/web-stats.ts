import { site } from '@/lib/site'

/**
 * Anonymous visit statistics for the ERP ("Statistiques du site"): pages, time, depth and the
 * forms started or sent. No cookie, no name, no IP address kept. Nothing is sent when the visitor
 * refused statistics in the cookie banner, or when the team switched its own visits off.
 */
type AppPlace = 'header' | 'footer' | 'page' | 'project' | 'other'
type AppEvent = `app_${AppPlace}_${'ios' | 'android' | 'page'}`
type EventName = AppEvent | 'contact_start' | 'contact_sent' | 'quote_start' | 'quote_sent' | 'order_start' | 'order_sent' | 'call' | 'whatsapp' | 'email'

const VISIT_KEY = 'pixel_visit'
/** Set by opening any page with ?stats=off (and removed by ?stats=on): the team's own devices. */
const OFF_KEY = 'pixel_stats_off'
const VISIT_GAP_MS = 30 * 60_000

/** Not crypto.randomUUID: it is missing on plain http (a phone opening the dev site by address). */
const randomId = () => Array.from(crypto.getRandomValues(new Uint8Array(12)), (b) => b.toString(16).padStart(2, '0')).join('')

function allowed() {
  try {
    if (navigator.webdriver) return false
    return localStorage.getItem('pixel_cookie_consent') !== 'declined' && !localStorage.getItem(OFF_KEY)
  } catch {
    return true
  }
}

let memory: { id: string; at: number } | null = null

/** One id per tab, renewed after 30 minutes without activity. Disappears with the tab. */
function visitId() {
  let visit = memory
  try {
    visit = JSON.parse(sessionStorage.getItem(VISIT_KEY) ?? 'null') ?? memory
  } catch {
    // Storage refused: the id lives as long as the page.
  }
  const now = Date.now()
  visit = visit?.id && now - visit.at < VISIT_GAP_MS ? { id: visit.id, at: now } : { id: randomId(), at: now }
  memory = visit
  try {
    sessionStorage.setItem(VISIT_KEY, JSON.stringify(visit))
  } catch {
    // Same as above.
  }
  return visit.id
}

function send(message: object) {
  const body = JSON.stringify(message)
  // Beacons survive the page being closed, which is when the last figures are known.
  if (!navigator.sendBeacon?.('/api/stats', new Blob([body], { type: 'application/json' }))) {
    void fetch('/api/stats', { method: 'POST', body, keepalive: true, headers: { 'Content-Type': 'application/json' } }).catch(() => undefined)
  }
}

/** Reads ?stats=off / ?stats=on. */
export function applyStatsSwitch() {
  const value = new URLSearchParams(location.search).get('stats')
  try {
    if (value === 'off') localStorage.setItem(OFF_KEY, '1')
    if (value === 'on') localStorage.removeItem(OFF_KEY)
  } catch {
    // Nothing to remember it with.
  }
}

/** For the forms: how this visit began and the last two pages, kept for the tab only. */
const TRAIL_KEY = 'pixel_trail'
type Trail = { referrer?: string; utmSource?: string; path: string; previous?: string }

function readTrail(): Trail | null {
  try {
    return JSON.parse(sessionStorage.getItem(TRAIL_KEY) ?? 'null')
  } catch {
    return null
  }
}

function noteTrail(path: string) {
  const trail = readTrail()
  if (trail?.path === path) return
  const query = new URLSearchParams(location.search)
  const next: Trail = trail
    ? { ...trail, path, previous: trail.path }
    : { path, referrer: document.referrer.slice(0, 500) || undefined, utmSource: query.get('utm_source')?.slice(0, 80) || undefined }
  try {
    sessionStorage.setItem(TRAIL_KEY, JSON.stringify(next))
  } catch {
    // Storage refused: the form is sent with its page only.
  }
}

export type FormOrigin = { page: string; fromPage?: string; referrer?: string; utmSource?: string; known: boolean }

/** Sent with a form: its page, and unless statistics were refused, the page before and the source. */
export function formOrigin(): FormOrigin {
  const page = location.pathname.slice(0, 300)
  const trail = allowed() ? readTrail() : null
  if (!trail) return { page, known: false }
  const fromPage = trail.path === location.pathname ? trail.previous : trail.path
  return { page, fromPage: fromPage?.slice(0, 300), referrer: trail.referrer, utmSource: trail.utmSource, known: true }
}

/** The page the visitor arrived on tells the source; later pages of the same load do not. */
let arrived = false

export function sendView(path: string, lang: string) {
  if (!allowed()) return null
  noteTrail(path)
  const view = randomId()
  const query = new URLSearchParams(location.search)
  const first = !arrived
  arrived = true
  send({
    type: 'view',
    visit: visitId(),
    view,
    path,
    lang,
    device: matchMedia('(pointer: coarse)').matches ? (Math.min(screen.width, screen.height) >= 600 ? 'tablet' : 'mobile') : 'desktop',
    zone: Intl.DateTimeFormat().resolvedOptions().timeZone || undefined,
    ...(first && {
      referrer: document.referrer.slice(0, 500) || undefined,
      utmSource: query.get('utm_source')?.slice(0, 80) || undefined,
      utmCampaign: query.get('utm_campaign')?.slice(0, 120) || undefined,
    }),
  })
  return view
}

export function sendLeave(view: string, seconds: number, scroll: number) {
  if (allowed()) send({ type: 'leave', visit: visitId(), view, seconds: Math.round(seconds), scroll })
}

/**
 * A click towards the Pixel app: a store link anywhere, or a link to the app page. The place comes
 * from data-app-place around the link; a store link without it is counted as "other".
 */
export function appEvent(link: Element, href: string): AppEvent | null {
  const place = link.closest('[data-app-place]')?.getAttribute('data-app-place') as AppPlace | null | undefined
  if (href === site.apps.ios.url) return `app_${place ?? 'other'}_ios`
  if (href === site.apps.android.url) return `app_${place ?? 'other'}_android`
  return place && /\/application$/.test(href) ? `app_${place}_page` : null
}

export function trackStat(name: EventName) {
  if (typeof window !== 'undefined' && allowed()) send({ type: 'event', visit: visitId(), name, path: location.pathname })
}
