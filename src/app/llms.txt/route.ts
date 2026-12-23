import { agencyGuide } from '@/data/llms'
import { getMenuList } from '@/lib/menu-seo'

export const revalidate = 3600

/** The guide for AI assistants: the agency (src/data/llms.ts), then every client's menu. */
export async function GET() {
  const menus = await getMenuList()
  const list = menus.map(({ name, url, categories, langs }) => {
    const kinds = categories.flatMap((category) => category.fr ?? category.en ?? category.ar ?? []).slice(0, 6)
    return `- [${name}](${url}/menu.md): ${kinds.join(', ')}. Languages: ${langs.join(', ')}. Page: ${url}`
  })
  const text = [agencyGuide.trimEnd(), ...(list.length > 0 ? ['', '## Restaurant menus made by Pixel (dishes and prices in Algerian dinars)', ...list] : []), ''].join('\n')
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
