import '@/app/globals.css'
import { notFound } from 'next/navigation'
import { menuFontVariables } from '@/components/menu/fonts'
import { resolveCardRequest } from './resolve'

// Client pages have their own <html>: no site header/footer, and `lang`/`dir` follow the
// language chosen in the URL or the client's default.
export default async function CardLayout({ children, params }: LayoutProps<'/c/[slug]/[[...lang]]'>) {
  const resolved = await resolveCardRequest(await params)
  if (!resolved) notFound()
  const { lang } = resolved

  return (
    <html lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'} style={{ ...menuFontVariables, background: '#fff' }}>
      <body style={{ margin: 0, background: '#fff' }}>{children}</body>
    </html>
  )
}
