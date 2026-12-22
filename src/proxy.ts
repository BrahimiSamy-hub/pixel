import createMiddleware from 'next-intl/middleware'
import { routing } from './i18n/routing'

export default createMiddleware(routing)

export const config = {
  // Everything except API routes, client cards and menus (/c/…, /m/…), Next internals, Vercel
  // internals and files with an extension.
  matcher: '/((?!api|trpc|_next|_vercel|c/|m/|.*\\..*).*)',
}
