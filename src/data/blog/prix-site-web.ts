import faimez from '@/assets/projects/faimez/catalogue.webp'
import pixelSite from '@/assets/projects/pixel-site/imac-portfolio.webp'
import type { Post } from './types'

// Prices: src/shared/catalog/dev.ts. Showcase: 39 000 + 8 000 a year after the first. Shop: 2 000 a month + 3 000 a year for a .com.
export const prixSiteWeb: Post = {
  slug: 'prix-site-web-algerie',
  category: 'web',
  service: 'dev',
  date: '2026-12-21',
  updated: '2026-12-29',
  author: 'Samy Brahimi',
  image: pixelSite,
  href: '/developpement/devis',
  copy: {
    fr: {
      title: 'Prix d’un site web en Algérie : le vrai coût sur trois ans',
      seoTitle: 'Prix d’un site web en Algérie : coût sur 3 ans',
      excerpt: 'Site vitrine, landing page ou boutique : nos prix en dinars, ce qu’il faut payer chaque année et comment comparer deux devis.',
      answer:
        'Chez Pixel, une landing page commence à 5 000 DA, un site vitrine de 5 à 10 pages à 39 000 DA et une boutique en ligne coûte 2 000 DA par mois. Après la première année, un site vitrine coûte environ 8 000 DA par an : 5 000 DA d’hébergement et 3 000 DA de nom de domaine.',
      sections: [
        {
          h: 'Nos prix par type de site',
          p: ['Commencez par ce que le site doit faire. Une page pour une publicité et une boutique avec livraison n’ont presque rien en commun.'],
          table: {
            head: ['Type de site', 'Pour qui', 'Prix'],
            rows: [
              ['Landing page', 'Une offre, une publicité', 'dès 5 000 DA'],
              ['Site vitrine, 5 à 10 pages', 'Entreprise, artisan, cabinet', 'dès 39 000 DA'],
              ['Boutique par abonnement', 'Vendre en ligne sans gros départ', '2 000 DA / mois'],
              ['Site ou boutique sur mesure', 'Besoin particulier', 'sur devis'],
            ],
            note: 'Prix de décembre 2026. Avec l’application mobile de gestion, la boutique passe à 3 000 DA par mois au total.',
          },
        },
        {
          h: 'Ce que vous payez vraiment sur trois ans',
          p: ['Le prix de départ ne montre qu’une partie de la dépense. Voici le calcul complet pour deux de nos offres.'],
          table: {
            head: ['Dépense', 'Vitrine', 'Boutique'],
            rows: [
              ['Première année', '39 000 DA', '27 000 DA'],
              ['Deuxième année', '8 000 DA', '27 000 DA'],
              ['Troisième année', '8 000 DA', '27 000 DA'],
              ['Total sur 3 ans', '55 000 DA', '81 000 DA'],
            ],
            note: 'Vitrine au prix de départ, domaine et hébergement compris la première année. Boutique : 12 × 2 000 DA, plus 3 000 DA par an pour un domaine en .com.',
          },
          after: ['La vitrine demande plus d’argent au début, puis presque rien. La boutique démarre avec 2 000 DA et se paie tant que vous vendez.'],
        },
        {
          h: 'Les options qui font monter le devis',
          p: ['Trois ajouts reviennent souvent. Prenez-les seulement s’ils vous servent :'],
          list: [
            'Un tableau de bord pour modifier vous-même les textes et les photos : 16 000 DA. Inutile si votre site change une fois par an.',
            'Des adresses e-mail à votre nom : 5 000 DA par an pour 5 boîtes, 10 000 DA pour 30.',
            'Les textes, les photos et les traductions, que beaucoup de clients oublient de prévoir.',
          ],
        },
        {
          h: 'Pourquoi le même site coûte trois fois plus cher ailleurs',
          p: [
            'Un prix bas peut cacher un modèle déjà fait, sans version arabe ni maintenance. Un prix élevé peut comprendre une vraie étude, des photos et des fonctions sur mesure. Les deux peuvent être honnêtes, si c’est écrit.',
            'Regardez aussi à quoi ressemble le site sur un téléphone. Pour le fabricant de coffres-forts Faimez, le cœur du travail était le catalogue : 55 modèles à filtrer, en plusieurs langues. Le nombre de pages ne dit donc pas tout.',
          ],
          image: { src: faimez, alt: 'Catalogue de coffres-forts Faimez affiché sur un MacBook', caption: 'Le catalogue Faimez : 55 modèles que l’on filtre. C’est ce travail qui fait le prix, pas le nombre de pages.' },
        },
        {
          h: 'Les six lignes à exiger sur un devis',
          p: [],
          steps: [
            'Le nombre de pages et de langues.',
            'Le nom du propriétaire du domaine : cela doit être vous.',
            'Ce qui est compris la première année, et le prix des suivantes.',
            'La durée de la maintenance. Chez nous, trois mois pour un site vitrine.',
            'Qui écrit les textes et qui fournit les photos.',
            'Les dates de paiement. Nous demandons 20 % au départ, puis 30 %, puis 50 %.',
          ],
        },
        {
          h: 'Vitrine ou boutique : comment trancher ?',
          p: [
            'Si vos clients vous appellent avant d’acheter, une vitrine suffit. S’ils demandent chaque jour le prix et la livraison en message privé, une boutique vous fera gagner du temps.',
            'Pour aller plus loin, lisez [comment ouvrir une boutique en ligne en Algérie](/blog/site-e-commerce-algerie-bonnes-pratiques). Vous avez déjà un site ? Voyez [ce qu’une refonte peut changer](/blog/refonte-site-web-avant-apres), chiffres à l’appui.',
          ],
        },
      ],
      cta: 'Demander un devis',
    },
    en: {
      title: 'Website prices in Algeria: the real cost over three years',
      seoTitle: 'Website Prices in Algeria: the 3-Year Cost',
      excerpt: 'Showcase site, landing page or shop: our prices in dinars, what you pay every year and how to compare two quotes.',
      answer:
        'At Pixel, a landing page starts at 5,000 DA, a 5 to 10 page showcase website at 39,000 DA, and an online shop costs 2,000 DA a month. After year one, a showcase site costs about 8,000 DA a year: 5,000 DA for hosting and 3,000 DA for the domain.',
      sections: [
        {
          h: 'Our prices by type of site',
          p: ['Start with what the site has to do. A page for an advert and a shop with delivery have very little in common.'],
          table: {
            head: ['Type', 'Good for', 'Price'],
            rows: [
              ['Landing page', 'One offer, one advert', 'from 5,000 DA'],
              ['Showcase, 5 to 10 pages', 'Companies, trades, practices', 'from 39,000 DA'],
              ['Shop by subscription', 'Selling online with a small start', '2,000 DA / month'],
              ['Custom site or shop', 'Specific needs', 'on quote'],
            ],
            note: 'December 2026 prices. With the mobile management app, the shop costs 3,000 DA a month in total.',
          },
        },
        {
          h: 'What you really pay over three years',
          p: ['The starting price is only part of the bill. Here is the full sum for two of our offers.'],
          table: {
            head: ['Cost', 'Showcase', 'Shop'],
            rows: [
              ['Year one', '39,000 DA', '27,000 DA'],
              ['Year two', '8,000 DA', '27,000 DA'],
              ['Year three', '8,000 DA', '27,000 DA'],
              ['3-year total', '55,000 DA', '81,000 DA'],
            ],
            note: 'Showcase at its starting price, domain and hosting included in year one. Shop: 12 × 2,000 DA plus 3,000 DA a year for a .com domain.',
          },
          after: ['The showcase costs more at first, then very little. The shop starts with 2,000 DA and is paid for as long as you sell.'],
        },
        {
          h: 'Extras that raise the quote',
          p: ['Three additions come up often. Take them only if you will use them:'],
          list: [
            'A dashboard to change texts and photos yourself: 16,000 DA. Not worth it if your site changes once a year.',
            'Email addresses in your company’s name: 5,000 DA a year for 5 mailboxes, 10,000 DA for 30.',
            'Texts, photos and translations, which many people forget to plan for.',
          ],
        },
        {
          h: 'Why the same site costs three times more elsewhere',
          p: [
            'A low price can mean a ready-made template with no Arabic version and no maintenance. A high one can include research, photography and custom features. Both can be fair, as long as it is written down.',
            'Page count doesn’t tell you everything. For Faimez, who sell safes, the catalogue was the heart of the job: 55 models to filter, in several languages.',
          ],
          image: { src: faimez, alt: 'Faimez safe catalogue shown on a MacBook', caption: 'The Faimez catalogue: 55 models you can filter. That work sets the price, not the page count.' },
        },
        {
          h: 'Six lines every quote should have',
          p: [],
          steps: [
            'How many pages and languages.',
            'Who owns the domain name: it should be you.',
            'What year one includes, and what later years cost.',
            'How long maintenance lasts. For our showcase sites, three months.',
            'Who writes the texts and supplies the photos.',
            'When you pay. We ask for 20% to start, then 30%, then 50%.',
          ],
        },
        {
          h: 'Showcase or shop?',
          p: [
            'If customers call before buying, a showcase is enough. If they ask for prices and delivery in private messages every day, a shop will save you time.',
            'Next, read [how to open an online shop in Algeria](/blog/site-e-commerce-algerie-bonnes-pratiques). Already have a site? See [what a redesign can change](/blog/refonte-site-web-avant-apres), with measurements.',
          ],
        },
      ],
      cta: 'Ask for a quote',
    },
    ar: {
      title: 'سعر موقع إلكتروني في الجزائر: التكلفة الحقيقية خلال ثلاث سنوات',
      seoTitle: 'سعر إنشاء موقع في الجزائر: التكلفة على 3 سنوات',
      excerpt: 'موقع تعريفي أو صفحة هبوط أو متجر: أسعارنا بالدينار، وما تدفعه كل سنة، وكيف تقارن بين عرضين.',
      answer:
        'عند Pixel تبدأ صفحة الهبوط من 5 000 دج، والموقع التعريفي من 5 إلى 10 صفحات من 39 000 دج، ويكلّف المتجر الإلكتروني 2 000 دج شهريًا. بعد السنة الأولى يكلّف الموقع التعريفي حوالي 8 000 دج سنويًا: 5 000 للاستضافة و3 000 للنطاق.',
      sections: [
        {
          h: 'أسعارنا حسب نوع الموقع',
          p: ['ابدأ بما تريد من الموقع أن يفعله. فصفحة لإعلان واحد ومتجر مع توصيل أمران مختلفان تمامًا.'],
          table: {
            head: ['النوع', 'لمن؟', 'السعر'],
            rows: [
              ['صفحة هبوط', 'عرض واحد أو إعلان', 'ابتداءً من 5 000 دج'],
              ['موقع تعريفي، 5 إلى 10 صفحات', 'شركة، حرفي، مكتب', 'ابتداءً من 39 000 دج'],
              ['متجر باشتراك', 'البيع عبر الإنترنت ببداية صغيرة', '2 000 دج / شهر'],
              ['موقع أو متجر خاص', 'احتياج خاص', 'حسب الطلب'],
            ],
            note: 'أسعار ديسمبر 2026. مع تطبيق التسيير على الهاتف يصبح المتجر بـ3 000 دج شهريًا في المجموع.',
          },
        },
        {
          h: 'ما تدفعه فعلًا خلال ثلاث سنوات',
          p: ['سعر البداية جزء من المصاريف فقط. هذا هو الحساب الكامل لاثنين من عروضنا.'],
          table: {
            head: ['المصاريف', 'موقع تعريفي', 'متجر'],
            rows: [
              ['السنة الأولى', '39 000 دج', '27 000 دج'],
              ['السنة الثانية', '8 000 دج', '27 000 دج'],
              ['السنة الثالثة', '8 000 دج', '27 000 دج'],
              ['المجموع', '55 000 دج', '81 000 دج'],
            ],
            note: 'الموقع التعريفي بسعر البداية، مع النطاق والاستضافة في السنة الأولى. المتجر: 12 × 2 000 دج، زائد 3 000 دج سنويًا لنطاق ‎.com.',
          },
          after: ['الموقع التعريفي يكلّف أكثر في البداية ثم القليل بعدها. أما المتجر فيبدأ بـ2 000 دج ويُدفع ما دمت تبيع.'],
        },
        {
          h: 'إضافات ترفع السعر',
          p: ['ثلاث إضافات تتكرر كثيرًا. خذها فقط إذا كنت ستستعملها:'],
          list: [
            'لوحة تحكم لتعديل النصوص والصور بنفسك: 16 000 دج. لا حاجة لها إن كان موقعك يتغير مرة في السنة.',
            'عناوين بريد باسم شركتك: 5 000 دج سنويًا لـ5 علب و10 000 دج لـ30 علبة.',
            'النصوص والصور والترجمة، وكثيرون ينسون حسابها.',
          ],
        },
        {
          h: 'لماذا يكلّف الموقع نفسه ثلاثة أضعاف عند غيرك؟',
          p: [
            'قد يعني السعر المنخفض قالبًا جاهزًا دون نسخة عربية ودون صيانة. وقد يشمل السعر المرتفع دراسة وصورًا ووظائف خاصة. كلاهما قد يكون منصفًا إذا كان مكتوبًا بوضوح.',
            'عدد الصفحات لا يقول كل شيء. في موقع Faimez للخزائن الحديدية كان الكتالوج هو جوهر العمل: 55 موديلًا مع تصفية وبعدة لغات.',
          ],
          image: { src: faimez, alt: 'كتالوج خزائن Faimez على حاسوب MacBook', caption: 'كتالوج Faimez: 55 موديلًا مع تصفية. هذا العمل هو ما يحدد السعر لا عدد الصفحات.' },
        },
        {
          h: 'ستة أسطر يجب أن تجدها في كل عرض سعر',
          p: [],
          steps: [
            'عدد الصفحات واللغات.',
            'اسم مالك النطاق: يجب أن يكون أنت.',
            'ما تشمله السنة الأولى وسعر السنوات التالية.',
            'مدة الصيانة. عندنا ثلاثة أشهر للموقع التعريفي.',
            'من يكتب النصوص ومن يوفّر الصور.',
            'مواعيد الدفع. نطلب 20% في البداية ثم 30% ثم 50%.',
          ],
        },
        {
          h: 'موقع تعريفي أم متجر؟',
          p: [
            'إذا كان زبائنك يتصلون قبل الشراء فالموقع التعريفي يكفي. وإذا كانوا يسألون كل يوم عن السعر والتوصيل في الرسائل الخاصة فالمتجر سيوفّر وقتك.',
            'اقرأ أيضًا [كيف تفتح متجرًا إلكترونيًا في الجزائر](/blog/site-e-commerce-algerie-bonnes-pratiques). لديك موقع قديم؟ شاهد [ما الذي تغيّره إعادة التصميم](/blog/refonte-site-web-avant-apres) بالأرقام.',
          ],
        },
      ],
      cta: 'اطلب عرض سعر',
    },
  },
}
