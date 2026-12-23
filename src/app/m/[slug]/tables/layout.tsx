import '@/app/globals.css'
import { menuFontVariables } from '@/components/menu/fonts'

// Outside the menu's own layout: always laid out left to right, in the staff's language.
export default function TablesLayout({ children }: LayoutProps<'/m/[slug]/tables'>) {
  return (
    <html lang="fr" style={menuFontVariables}>
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  )
}
