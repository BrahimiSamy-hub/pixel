import type { ReactNode } from 'react'

// The <html> element lives in [locale]/layout.tsx so `lang` and `dir` follow the locale.
// This root layout only exists so the root not-found page has a parent. Stylesheets are imported
// lower down: the menus (/m) do not need the site's.
export default function RootLayout({ children }: { children: ReactNode }) {
  return children
}
