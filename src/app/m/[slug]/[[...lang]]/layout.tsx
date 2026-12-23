import { notFound } from 'next/navigation'
import { menuFontVariables } from '@/components/menu/fonts'
import '@/components/menu/menu.css'
import { resolveMenuRequest } from './resolve'

// Menus have their own <html>, like the cards: no site header, and `lang`/`dir` follow the menu.
export default async function MenuLayout({ children, params }: LayoutProps<'/m/[slug]/[[...lang]]'>) {
  const resolved = await resolveMenuRequest(await params)
  if (!resolved) notFound()
  const { lang } = resolved

  return (
    <html lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'} style={menuFontVariables}>
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  )
}
