import type { NextRequest } from 'next/server'
import { menuView } from '@/components/menu/model'
import { cardLangs } from '@/lib/card-types'
import { menuDict } from '@/lib/menu-i18n'
import { menuDescription, menuHref, priceText } from '@/lib/menu-seo'
import { getPublicMenu } from '../[[...lang]]/resolve'

/** The menu as plain text (`?lang=fr|en|ar`), for AI assistants: every dish and price, no design. */
export async function GET(request: NextRequest, { params }: RouteContext<'/m/[slug]/menu.md'>) {
  const menu = await getPublicMenu((await params).slug)
  if (!menu) return new Response(null, { status: 404 })
  const asked = request.nextUrl.searchParams.get('lang')
  const lang = cardLangs.find((candidate) => candidate === asked) ?? menu.settings.defaultLang
  const view = menuView(menu, lang)
  const t = menuDict(lang)
  const { settings, sections } = view
  const lines = [
    `# ${settings.name} — ${t.prices}`,
    '',
    `> ${menuDescription(settings.name, sections, lang)}`,
    '',
    `- [${settings.name}](${menuHref(menu, lang)})`,
    ...menu.langs.filter((other) => other !== lang).map((other) => `- [${other}](${menu.url}/menu.md?lang=${other})`),
    ...settings.phones.map((phone) => `- ${t.call}: ${phone.number}`),
    ...(settings.address ? [`- ${settings.address}`] : []),
    ...(settings.hours ? [`- ${settings.hours}`] : []),
    ...settings.socials.map((social) => `- ${social.platform}: ${social.url}`),
    ...sections.flatMap((section) => [
      '',
      `## ${section.name}`,
      ...(section.description ? ['', section.description] : []),
      '',
      ...section.items.map((dish) => {
        const price = priceText(dish, lang)
        return `- **${dish.name}**${price && `: ${price}`}${dish.description && ` — ${dish.description}`}`
      }),
    ]),
    '',
  ]
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/markdown; charset=utf-8', 'Cache-Control': 'public, max-age=300', Link: `<${menuHref(menu, lang)}>; rel="canonical"` } })
}
