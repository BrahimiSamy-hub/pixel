/**
 * Blog articles, one file each in ./blog. Written for the questions clients ask before a quote.
 * Prices are the ones in src/shared/catalog: when a price changes there, update the article too.
 * `author` is a real team member who has read the article. Newest first.
 */
import { caissePos } from './blog/caisse-pos'
import { carteDigitale } from './blog/carte-digitale'
import { erpGrossiste } from './blog/erp-grossiste'
import { logo } from './blog/logo'
import { materiauEnseigne } from './blog/materiau-enseigne'
import { menuQr } from './blog/menu-qr'
import { photoEntreprise } from './blog/photo-entreprise'
import { photographeMariage } from './blog/photographe-mariage'
import { prixEnseigne } from './blog/prix-enseigne'
import { prixSiteWeb } from './blog/prix-site-web'
import { refonteSite } from './blog/refonte-site'
import { siteEcommerce } from './blog/site-ecommerce'
import type { Post } from './blog/types'

export type { Post, PostCategory, PostCopy, PostSection } from './blog/types'

export const posts: Post[] = [
  refonteSite,
  carteDigitale,
  erpGrossiste,
  menuQr,
  caissePos,
  prixSiteWeb,
  prixEnseigne,
  photographeMariage,
  siteEcommerce,
  photoEntreprise,
  materiauEnseigne,
  logo,
]

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug) ?? null
}
