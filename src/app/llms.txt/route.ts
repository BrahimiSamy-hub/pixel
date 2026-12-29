import { agencyGuide } from '@/data/llms'
import { posts } from '@/data/posts'
import { localizedUrl } from '@/lib/seo'
import { getMenuList } from '@/lib/menu-seo'

export const revalidate = 3600

/** The guide for AI assistants: the agency (src/data/llms.ts), the articles, then every client's menu. */
export async function GET() {
  const menus = await getMenuList()
  const list = menus.map(({ name, url, categories, langs }) => {
    const kinds = categories.flatMap((category) => category.fr ?? category.en ?? category.ar ?? []).slice(0, 6)
    return `- [${name}](${url}/menu.md): ${kinds.join(', ')}. Languages: ${langs.join(', ')}. Page: ${url}`
  })
  const articles = posts.map((p) => `- [${p.copy.en.title}](${localizedUrl('en', `/blog/${p.slug}`)}): ${p.copy.en.answer ?? p.copy.en.excerpt}`)
  const text = [agencyGuide.trimEnd(), '', '## Guides (also in French and Arabic)', ...articles, ...(list.length > 0 ? ['', '## Restaurant menus made by Pixel (dishes and prices in Algerian dinars)', ...list] : []), ''].join('\n')
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
