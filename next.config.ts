import { networkInterfaces } from 'node:os'
import type { NextConfig } from 'next'
import createNextIntlPlugin from 'next-intl/plugin'

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts')

// Old English slugs that were indexed before the French slugs became canonical.
const legacyPortfolio: Array<[from: string, to: string]> = [
  ['conception', 'creative'],
  ['print', 'creative'],
  ['social', 'creative'],
  ['digital', 'dev'],
  ['video', 'photo'],
]

const legacySlugs: Array<[from: string, to: string]> = [
  ['about-us', 'a-propos'],
  ['advertisement', 'publicite'],
  ['checkout', 'paiement'],
  ['development', 'developpement'],
  ['graphic-design', 'design-graphique'],
  ['privacy-policy', 'politique-de-confidentialite'],
  ['shop', 'boutique'],
  ['sounds', 'sons'],
  ['terms', 'loup-garou-regles'],
  ['testimonials', 'temoignages'],
  ['wedding', 'mariage'],
]

// App share links: /application/<service> opens that service in the Pixel app when it is installed
// (universal links / App Links, see public/.well-known), otherwise it lands on the service's page.
const appServicePages: Array<[service: string, page: string]> = [
  ['creative', 'design-graphique'],
  ['photo', 'photo-lab'],
  ['dev', 'developpement'],
  ['events', 'mariage'],
  ['sounds', 'sons'],
  ['enseigne', 'publicite'],
  ['tapini', 'tapini'],
]

// Images uploaded in the ERP (shop, portfolio…) are served by the Pixel API's file server.
const filesUrl = new URL(process.env.PIXEL_FILES_URL ?? 'http://localhost:4000/files')

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
]

// The dashboard shows a live preview of a client's menu or card in a frame; nobody else may.
const erpOrigin = process.env.ERP_ORIGIN ?? 'http://localhost:3000'

// Phones on the same Wi-Fi open the development site by this computer's address. Without this,
// Next serves them the page but blocks its scripts, so nothing on it reacts.
const lanAddresses = () =>
  Object.values(networkInterfaces()).flatMap((list) => (list ?? []).filter(({ family, internal }) => family === 'IPv4' && !internal).map(({ address }) => address))

const nextConfig: NextConfig = {
  ...(process.env.NODE_ENV !== 'production' && { allowedDevOrigins: lanAddresses() }),
  reactCompiler: true,
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    // 480: half a phone's screen, by far the most common size on the menus.
    imageSizes: [32, 48, 64, 96, 128, 256, 384, 480],
    // No 2048 and 3840: no layout is that wide, and converting such large photos costs memory.
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    // Every upload gets a new name, so a resized picture never goes stale.
    minimumCacheTTL: 31536000,
    // An API on this computer or its Wi-Fi: Next blocks those addresses by default.
    dangerouslyAllowLocalIP: /^(localhost|127\.|10\.|192\.168\.)/.test(filesUrl.hostname),
    remotePatterns: [
      {
        protocol: filesUrl.protocol.replace(':', '') as 'http' | 'https',
        hostname: filesUrl.hostname,
        ...(filesUrl.port && { port: filesUrl.port }),
        pathname: `${filesUrl.pathname.replace(/\/$/, '')}/**`,
      },
      { protocol: 'https', hostname: 'img.youtube.com', pathname: '/vi/**' },
    ],
  },
  async headers() {
    return [
      {
        source: '/((?!m/|c/).*)',
        headers: [...securityHeaders, { key: 'X-Frame-Options', value: 'SAMEORIGIN' }],
      },
      {
        source: '/:kind(m|c)/:path*',
        headers: [...securityHeaders, { key: 'Content-Security-Policy', value: `frame-ancestors 'self' ${erpOrigin}` }],
      },
      {
        // Apple reads this file (no extension) as JSON.
        source: '/.well-known/apple-app-site-association',
        headers: [{ key: 'Content-Type', value: 'application/json' }],
      },
      {
        source: '/:file*.(ico|png|svg|jpg|jpeg|webp|avif|woff2)',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
    ]
  },
  async redirects() {
    return [
      ...legacySlugs.flatMap(([from, to]) => [
        { source: `/:locale(fr|en|ar)/${from}`, destination: `/:locale/${to}`, permanent: true },
        { source: `/${from}`, destination: `/fr/${to}`, permanent: true },
      ]),
      ...appServicePages.flatMap(([service, page]) => [
        { source: `/:locale(fr|en|ar)/application/${service}`, destination: `/:locale/${page}`, permanent: false },
        { source: `/application/${service}`, destination: `/fr/${page}`, permanent: false },
      ]),
      // The cart is a sidebar now; the old checkout page sends people to the shop.
      { source: '/:locale(fr|en|ar)/paiement', destination: '/:locale/boutique', permanent: true },
      { source: '/paiement', destination: '/fr/boutique', permanent: true },
      // The portfolio used to filter by medium; it now filters by service, like the mobile app.
      ...legacyPortfolio.map(([from, to]) => ({ source: `/:locale(fr|en|ar)/portfolio/${from}`, destination: `/:locale/portfolio/${to}`, permanent: true })),
    ]
  },
}

export default withNextIntl(nextConfig)
