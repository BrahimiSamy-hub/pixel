// Case studies: one project told in full, at /portfolio/<category>/<slug>. The short pieces of the
// gallery stay in the Pixel API (dashboard: Contenu → Réalisations).
import type { StaticImageData } from 'next/image'
import cover from '@/assets/projects/pixel-site/cover.webp'
import imacPhotoLab from '@/assets/projects/pixel-site/imac-photo-lab.webp'
import imacPortfolio from '@/assets/projects/pixel-site/imac-portfolio.webp'
import iphoneApp from '@/assets/projects/pixel-site/iphone-app.webp'
import iphoneEnglish from '@/assets/projects/pixel-site/iphone-english.webp'
import iphonePublicite from '@/assets/projects/pixel-site/iphone-publicite.webp'
import iphones from '@/assets/projects/pixel-site/iphones.webp'
import contentAr from '@/assets/projects/pixel-site/layer-content-ar.webp'
import contentEn from '@/assets/projects/pixel-site/layer-content-en.webp'
import contentFr from '@/assets/projects/pixel-site/layer-content-fr.webp'
import designAr from '@/assets/projects/pixel-site/layer-design-ar.webp'
import designEn from '@/assets/projects/pixel-site/layer-design-en.webp'
import designFr from '@/assets/projects/pixel-site/layer-design-fr.webp'
import structureAr from '@/assets/projects/pixel-site/layer-structure-ar.webp'
import structureEn from '@/assets/projects/pixel-site/layer-structure-en.webp'
import structureFr from '@/assets/projects/pixel-site/layer-structure-fr.webp'
import macbookShop from '@/assets/projects/pixel-site/macbook-shop.webp'
import macbookSounds from '@/assets/projects/pixel-site/macbook-sounds.webp'
import type { TechIcon } from '@/components/projects/tech-icons'
import type { Locale } from '@/i18n/routing'
import type { PortfolioCategory } from './portfolio'
import { azirErp, byLaFamille, caissePos, faimezSite, pixelApp, pixelCard, waslaApp, waslaSite } from './projects-dev'
import { menuProjects } from './projects-menus'

export type Text = Record<Locale, string>
type Picture = { src: StaticImageData; alt: Text }

/** Kinds of project, in the order of the Pixel Development page. */
export const projectGroups = ['web', 'app', 'software', 'menu', 'card'] as const
export type ProjectGroup = (typeof projectGroups)[number]

export type Project = {
  slug: string
  category: PortfolioCategory
  group: ProjectGroup
  /** Series number, the same as on the Instagram post. */
  number: string
  client: string
  /** Name on the small cards, when it is not the client's. */
  label?: string
  year: string
  kind: Text
  title: Text
  accent: Text
  lead: Text
  meta: { title: Text; description: Text }
  /** Latin text for the generated share card. */
  shareTitle: string
  cover: Picture
  /** The delivered work, when it can be opened. `plain`: a page outside the three-language site (menu, card). */
  link?: { href: string; label: Text; plain?: boolean }
  facts: { label: Text; value: Text }[]
  intro?: { title: Text; text: Text; image: Picture }
  /** The story, one photo at a time. */
  chapters?: (Picture & { title: Text; text: Text; points?: Text[] })[]
  /** A redesign: the same page in the old and the new version (same size), and what was measured. */
  compares?: { title: Text; text: Text; before: StaticImageData; after: StaticImageData }[]
  results?: { rows: { label: Text; before: Text; after: Text }[]; note: Text }
  screens?: (Picture & { label: Text })[]
  layers?: Record<Locale, { design: StaticImageData; content: StaticImageData; structure: StaticImageData }>
  figures?: { value: string; label: Text }[]
  colors?: { name: string; hex: string }[]
  fonts?: { name: string; sample: string; family: string; use: Text }[]
  stack?: { title: Text; items: { name: string; icon?: TechIcon; benefit: Text }[] }[]
  gallery?: (Picture & { wide?: boolean })[]
  /** Where "a project like this one" starts. */
  quoteHref: string
}

const pixelSite: Project = {
  slug: 'site-pixel-creative-agency',
  category: 'dev',
  group: 'web',
  number: '001',
  client: 'Pixel Creative Agency',
  year: '2026',
  kind: { fr: 'Site web', en: 'Website', ar: 'موقع ويب' },
  title: { fr: 'Un nouveau site', en: 'A new website', ar: 'موقع جديد' },
  accent: { fr: 'pour l’agence.', en: 'for the agency.', ar: 'للوكالة.' },
  lead: {
    fr: 'Sept services, un portfolio et une boutique, réunis sous une seule identité. En français, en anglais et en arabe.',
    en: 'Seven services, a portfolio and a shop, brought together under one identity. In French, English and Arabic.',
    ar: 'سبع خدمات ومعرض أعمال ومتجر، تجمعها هوية واحدة. بالفرنسية والإنجليزية والعربية.',
  },
  meta: {
    title: { fr: 'Création du site Pixel Creative Agency : étude de cas', en: 'Pixel Creative Agency website: case study', ar: 'تصميم موقع Pixel Creative Agency: دراسة حالة' },
    description: {
      fr: 'Comment Pixel Dev a conçu le site de l’agence : design, trois langues, couleurs, polices et technologies d’un site web rapide créé en Algérie.',
      en: 'How Pixel Dev built the agency’s website: design, three languages, colours, typefaces and the technology behind a fast website made in Algeria.',
      ar: 'كيف أنجز Pixel Dev موقع الوكالة: التصميم وثلاث لغات والألوان والخطوط والتقنيات وراء موقع سريع صُنع في الجزائر.',
    },
  },
  shareTitle: 'A new website for the agency',
  cover: {
    src: cover,
    alt: {
      fr: 'Le site Pixel Creative Agency sur un iMac, un MacBook, un iPad et un iPhone',
      en: 'The Pixel Creative Agency website on an iMac, a MacBook, an iPad and an iPhone',
      ar: 'موقع Pixel Creative Agency على iMac وMacBook وiPad وiPhone',
    },
  },
  link: { href: '/', label: { fr: 'Visiter le site', en: 'Visit the website', ar: 'زيارة الموقع' } },
  facts: [
    { label: { fr: 'Client', en: 'Client', ar: 'العميل' }, value: { fr: 'Pixel Creative Agency', en: 'Pixel Creative Agency', ar: 'Pixel Creative Agency' } },
    { label: { fr: 'Mission', en: 'Work', ar: 'المهمة' }, value: { fr: 'Design et développement', en: 'Design and development', ar: 'التصميم والتطوير' } },
    { label: { fr: 'Langues', en: 'Languages', ar: 'اللغات' }, value: { fr: 'Français, anglais, arabe', en: 'French, English, Arabic', ar: 'الفرنسية والإنجليزية والعربية' } },
    { label: { fr: 'Année', en: 'Year', ar: 'السنة' }, value: { fr: '2026', en: '2026', ar: '2026' } },
  ],
  intro: {
    title: { fr: 'Tout Pixel, au même endroit.', en: 'All of Pixel, in one place.', ar: 'كل Pixel في مكان واحد.' },
    text: {
      fr: 'Nous avons traité notre site comme un projet client. Chaque service a sa couleur et sa page, mais on reconnaît Pixel partout. Le visiteur découvre notre travail, demande un devis, commande dans la boutique ou nous écrit, sans jamais changer de site.',
      en: 'We treated our own site like a client project. Each service has its colour and its page, yet it always feels like Pixel. Visitors can see our work, ask for a quote, order from the shop or write to us without ever leaving the site.',
      ar: 'تعاملنا مع موقعنا كما نتعامل مع مشروع عميل. لكل خدمة لونها وصفحتها، ومع ذلك تبقى هوية Pixel واضحة في كل مكان. يكتشف الزائر أعمالنا، ويطلب عرض سعر، ويشتري من المتجر أو يراسلنا، دون مغادرة الموقع.',
    },
    image: {
      src: macbookShop,
      alt: { fr: 'La boutique Pixel sur un MacBook Pro', en: 'The Pixel shop on a MacBook Pro', ar: 'متجر Pixel على MacBook Pro' },
    },
  },
  screens: [
    {
      src: imacPortfolio,
      label: { fr: 'Ordinateur', en: 'Desktop', ar: 'الحاسوب' },
      alt: { fr: 'Le portfolio Pixel sur un iMac', en: 'The Pixel portfolio on an iMac', ar: 'معرض أعمال Pixel على iMac' },
    },
    {
      src: iphones,
      label: { fr: 'Téléphone', en: 'Phone', ar: 'الهاتف' },
      alt: {
        fr: 'Quatre iPhone : la boutique, les services, le portfolio et l’accueil en arabe',
        en: 'Four iPhones: the shop, services, portfolio and the home page in Arabic',
        ar: 'أربعة هواتف iPhone: المتجر والخدمات ومعرض الأعمال والصفحة الرئيسية بالعربية',
      },
    },
  ],
  layers: {
    fr: { design: designFr, content: contentFr, structure: structureFr },
    en: { design: designEn, content: contentEn, structure: structureEn },
    ar: { design: designAr, content: contentAr, structure: structureAr },
  },
  figures: [
    { value: '7', label: { fr: 'services, une seule identité', en: 'services, one identity', ar: 'خدمات بهوية واحدة' } },
    { value: '3', label: { fr: 'langues, dont l’arabe de droite à gauche', en: 'languages, with Arabic read right to left', ar: 'لغات، منها العربية من اليمين إلى اليسار' } },
    { value: '100', label: { fr: 'sur 100 en vitesse mobile (Lighthouse, page d’accueil, décembre 2026)', en: 'out of 100 for mobile speed (Lighthouse, home page, December 2026)', ar: 'من 100 في السرعة على الهاتف (Lighthouse، الصفحة الرئيسية، ديسمبر 2026)' } },
  ],
  colors: [
    { name: 'Flame', hex: '#EE7D22' },
    { name: 'Ember', hex: '#E75924' },
    { name: 'Amber', hex: '#F6A43D' },
    { name: 'Ink', hex: '#0F1010' },
    { name: 'Paper', hex: '#F0EFEF' },
  ],
  fonts: [
    { name: 'Archivo', sample: 'Aa 012', family: 'var(--font-archivo)', use: { fr: 'Titres et textes', en: 'Titles and text', ar: 'العناوين والنصوص' } },
    { name: 'Barlow Condensed', sample: 'Aa 012', family: 'var(--font-barlow)', use: { fr: 'Boutons et repères', en: 'Buttons and labels', ar: 'الأزرار والعلامات' } },
    { name: 'Readex Pro', sample: 'أبجد', family: 'var(--font-readex)', use: { fr: 'L’arabe', en: 'Arabic', ar: 'العربية' } },
  ],
  stack: [
    {
      title: { fr: 'Ce que vous voyez', en: 'What you see', ar: 'ما تراه' },
      items: [
        { name: 'Next.js 16', icon: 'nextjs', benefit: { fr: 'S’ouvre vite, même en 4G', en: 'Opens fast, even on 4G', ar: 'يفتح بسرعة، حتى على 4G' } },
        { name: 'React 19', icon: 'react', benefit: { fr: 'Fluide à utiliser', en: 'Smooth to use', ar: 'سلس في الاستعمال' } },
        { name: 'TypeScript', icon: 'typescript', benefit: { fr: 'Facile à faire évoluer', en: 'Easy to extend', ar: 'سهل التطوير' } },
        { name: 'Tailwind CSS 4', icon: 'tailwind', benefit: { fr: 'Beau sur tous les écrans', en: 'Looks good on every screen', ar: 'جميل على كل الشاشات' } },
      ],
    },
    {
      title: { fr: 'Ce qui travaille derrière', en: 'What works behind it', ar: 'ما يعمل في الخلفية' },
      items: [
        { name: 'Node.js', icon: 'nodejs', benefit: { fr: 'Fait tourner le site', en: 'Runs the site', ar: 'يشغّل الموقع' } },
        { name: 'Express 5', icon: 'express', benefit: { fr: 'Relie le site et l’appli', en: 'Connects the site and the app', ar: 'يربط الموقع بالتطبيق' } },
        { name: 'Prisma 7', icon: 'prisma', benefit: { fr: 'Range les données', en: 'Organises the data', ar: 'ينظّم البيانات' } },
        { name: 'PostgreSQL', icon: 'postgresql', benefit: { fr: 'Garde les données', en: 'Stores the data', ar: 'يحفظ البيانات' } },
      ],
    },
  ],
  gallery: [
    { src: imacPhotoLab, wide: true, alt: { fr: 'La page Photo Lab, en vert, sur un iMac', en: 'The Photo Lab page, in green, on an iMac', ar: 'صفحة Photo Lab بالأخضر على iMac' } },
    { src: iphonePublicite, alt: { fr: 'La page Advertisement, en rouge, sur un iPhone', en: 'The Advertisement page, in red, on an iPhone', ar: 'صفحة Advertisement بالأحمر على iPhone' } },
    { src: iphoneApp, alt: { fr: 'La page de l’application Pixel sur un iPhone', en: 'The Pixel app page on an iPhone', ar: 'صفحة تطبيق Pixel على iPhone' } },
    { src: macbookSounds, alt: { fr: 'La page Sounds, en gris, sur un MacBook', en: 'The Sounds page, in grey, on a MacBook', ar: 'صفحة Sounds بالرمادي على MacBook' } },
    { src: iphoneEnglish, alt: { fr: 'La page d’accueil en anglais, dans une main', en: 'The home page in English, held in a hand', ar: 'الصفحة الرئيسية بالإنجليزية في اليد' } },
  ],
  quoteHref: '/developpement/devis?offre=vitrine',
}

export const projects: Project[] = [pixelSite, byLaFamille, faimezSite, waslaSite, pixelApp, waslaApp, azirErp, caissePos, ...menuProjects, pixelCard]

/** Four for the pages that only show a taste. */
export const featuredProjects = [pixelSite, azirErp, waslaApp, menuProjects[0]!]

export const projectPath = (project: Project) => `/portfolio/${project.category}/${project.slug}`

export const findProject = (category: string, slug: string) => projects.find((p) => p.category === category && p.slug === slug)
