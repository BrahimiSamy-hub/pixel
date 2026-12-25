import type { StaticImageData } from 'next/image'
import type { Locale } from '@/i18n/routing'
import type { ServiceId } from '@/lib/studios'
import comfort from '@/assets/portfolio/landingPage/ComfortSpaceMockup.jpg'
import logo4 from '@/assets/portfolio/logo/logo4.jpg'
import redBox from '@/assets/portfolio/product/product1.jpg'
import elriadh from '@/assets/signs/elriadh.jpg'
import groom from '@/assets/portfolio/wedding/wedding3.jpg'
import beleghni from '@/assets/portfolio/landingPage/BeleghniMockup.jpg'
import lavilla from '@/assets/signs/lavilla.jpg'
import menusCover from '@/assets/solutions/menus-cover.jpg'
import posCover from '@/assets/solutions/pos-cover.jpg'

/**
 * Blog articles. Written for the questions clients ask before a quote; each one links to the
 * service (and landing page) it is about. Prices quoted are the ones on the service pages.
 */
export type PostSection = { h: string; p: string[]; list?: string[] }
/** `seoTitle`: a shorter title for Google when the article's own one would be cut off. */
export type PostCopy = { title: string; seoTitle?: string; excerpt: string; sections: PostSection[]; cta: string }
export type PostCategory = 'photo' | 'wedding' | 'web' | 'design'

export type Post = {
  slug: string
  category: PostCategory
  service: ServiceId
  date: string
  image: StaticImageData
  /** Where the article's call to action leads. */
  href: string
  copy: Record<Locale, PostCopy>
}

export const posts: Post[] = [
  {
    slug: 'menu-qr-code-restaurant-algerie',
    category: 'web',
    service: 'dev',
    date: '2026-12-23',
    image: menusCover,
    href: '/menu-digital',
    copy: {
      fr: {
        title: 'Menu QR code pour restaurant : le guide pratique en Algérie',
        seoTitle: 'Menu QR code restaurant en Algérie : le guide',
        excerpt: 'PDF, photo ou vrai menu digital ? Ce qui change pour vos clients, où placer vos QR codes et les erreurs qui font fermer la page.',
        sections: [
          {
            h: 'Un QR code n’est qu’une porte',
            p: [
              'Le QR code ne fait qu’ouvrir une adresse. Ce qui compte, c’est ce que le client trouve derrière. S’il doit zoomer dans un PDF ou attendre une grande image, il redemande la carte papier.',
            ],
          },
          {
            h: 'PDF, photo ou menu digital ?',
            p: [
              'Un PDF est rapide à mettre en ligne, mais il est pensé pour une feuille A4, pas pour un téléphone. Une photo de la carte pose le même problème, et chaque changement de prix oblige à refaire l’image.',
              'Un vrai menu digital est une page web : le texte se lit sans zoomer, les catégories sont à portée de pouce et un prix se corrige sans toucher au QR code. Google peut aussi lire les plats, ce qui est difficile avec une image.',
            ],
          },
          {
            h: 'Ce qu’un bon menu digital doit avoir',
            p: [
            ],
            list: [
              'Un texte lisible sans zoomer',
              'Des catégories toujours accessibles',
              'Des prix visibles, avec les tailles (L, XL…)',
              'Les ingrédients, utiles en cas d’allergie',
              'Le français et l’arabe, et l’anglais si vous recevez des visiteurs',
              'Un bouton pour appeler ou vous suivre',
            ],
          },
          {
            h: 'Où placer vos QR codes',
            p: [
              'Sur chaque table d’abord, sur un support stable et facile à nettoyer. Ensuite en vitrine, pour ceux qui hésitent à entrer, puis sur les emballages à emporter.',
              'Prévoyez au moins 2 cm de côté sur une table et beaucoup plus en vitrine : plus on scanne de loin, plus le code doit être grand. Gardez une marge blanche autour et testez avec deux téléphones avant d’imprimer.',
            ],
          },
          {
            h: 'Les erreurs à éviter',
            p: [
            ],
            list: [
              'Un QR code gratuit qui expire ou affiche de la publicité',
              'Un Wi-Fi ou un réseau trop faible en salle : vérifiez depuis le fond',
              'Des prix différents entre le menu en ligne et la caisse',
              'Aucune carte papier de secours pour ceux qui n’ont pas de téléphone',
            ],
          },
          {
            h: 'Combien ça coûte ?',
            p: [
              'Cela dépend du nombre de plats, des photos à réaliser et des supports à imprimer. Chez Pixel, le menu digital est sur devis, avec une réponse sous 24 h. Vous pouvez essayer les menus de nos clients sur notre page Menu digital avant de vous décider.',
            ],
          },
        ],
        cta: 'Voir le menu digital',
      },
      en: {
        title: 'QR code menus for restaurants: a practical guide for Algeria',
        seoTitle: 'QR Code Menu for Restaurants in Algeria: a Guide',
        excerpt: 'PDF, photo or a real digital menu? What changes for your customers, where to place QR codes and the mistakes that make people close the page.',
        sections: [
          {
            h: 'A QR code is only a door',
            p: [
              'The QR code just opens an address. What matters is what the customer finds behind it. If they have to zoom into a PDF or wait for a huge picture, they ask for the paper menu.',
            ],
          },
          {
            h: 'PDF, photo or digital menu?',
            p: [
              'A PDF is quick to put online, but it is made for a sheet of A4, not a phone. A photo of the menu has the same problem, and every new price means redoing the picture.',
              'A real digital menu is a web page: the text is readable without zooming, categories are within thumb’s reach and a price is corrected without touching the QR code. Google can read the dishes too, which is hard with a picture.',
            ],
          },
          {
            h: 'What a good digital menu needs',
            p: [
            ],
            list: [
              'Text you can read without zooming',
              'Categories that are always within reach',
              'Clear prices, with sizes (L, XL…)',
              'Ingredients, which help with allergies',
              'French and Arabic, plus English if you welcome visitors',
              'A button to call or follow you',
            ],
          },
          {
            h: 'Where to put your QR codes',
            p: [
              'On every table first, on a stable stand that is easy to clean. Then in the window, for people who hesitate to come in, and on takeaway packaging.',
              'Allow at least 2 cm across on a table and much more in a window: the further away people scan, the larger the code must be. Keep a white margin around it and test it with two phones before printing.',
            ],
          },
          {
            h: 'Mistakes to avoid',
            p: [
            ],
            list: [
              'A free QR code that expires or shows ads',
              'Weak Wi-Fi or mobile signal indoors: check from the back of the room',
              'Prices that differ between the online menu and the till',
              'No paper menu for people without a phone',
            ],
          },
          {
            h: 'How much does it cost?',
            p: [
              'It depends on the number of dishes, the photos to take and what needs printing. At Pixel, the digital menu is priced on quote, with a reply within 24 h. You can try our clients’ menus on our Digital menu page before you decide.',
            ],
          },
        ],
        cta: 'See the digital menu',
      },
      ar: {
        title: 'قائمة الطعام برمز QR للمطاعم: دليل عملي في الجزائر',
        excerpt: 'ملف PDF أم صورة أم قائمة رقمية حقيقية؟ ما الذي يتغير لزبائنك، وأين تضع رموز QR، والأخطاء التي تجعلهم يغلقون الصفحة.',
        sections: [
          {
            h: 'رمز QR مجرد باب',
            p: [
              'الرمز لا يفعل سوى فتح عنوان. المهم هو ما يجده الزبون خلفه. إذا اضطر إلى تكبير ملف PDF أو انتظار صورة ضخمة، سيطلب القائمة الورقية.',
            ],
          },
          {
            h: 'PDF أم صورة أم قائمة رقمية؟',
            p: [
              'ملف PDF سريع النشر، لكنه مصمم لورقة A4 وليس للهاتف. وصورة القائمة لها نفس المشكلة، وكل تغيير في السعر يعني إعادة الصورة.',
              'القائمة الرقمية الحقيقية صفحة ويب: يُقرأ النص دون تكبير، والأقسام في متناول الإبهام، ويُصحَّح السعر دون المساس برمز QR. كما يستطيع Google قراءة الأطباق، وهذا صعب مع الصورة.',
            ],
          },
          {
            h: 'ما تحتاجه القائمة الرقمية الجيدة',
            p: [
            ],
            list: [
              'نص يُقرأ دون تكبير',
              'أقسام في المتناول دائمًا',
              'أسعار واضحة مع الأحجام (L وXL…)',
              'المكونات، وهي مفيدة لمن لديه حساسية',
              'العربية والفرنسية، والإنجليزية إذا كنت تستقبل زوارًا',
              'زر للاتصال بك أو متابعتك',
            ],
          },
          {
            h: 'أين تضع رموز QR',
            p: [
              'على كل طاولة أولًا، فوق حامل ثابت وسهل التنظيف. ثم على الواجهة لمن يتردد في الدخول، وعلى أكياس الطلبات الخارجية.',
              'اجعل عرض الرمز سنتيمترين على الأقل فوق الطاولة، وأكبر بكثير على الواجهة: كلما ابتعد الزبون وجب أن يكبر الرمز. احتفظ بهامش أبيض حوله وجرّبه بهاتفين قبل الطباعة.',
            ],
          },
          {
            h: 'أخطاء يجب تجنبها',
            p: [
            ],
            list: [
              'رمز QR مجاني تنتهي صلاحيته أو يعرض إشهارات',
              'شبكة ضعيفة داخل القاعة: تحقق من آخر القاعة',
              'أسعار مختلفة بين القائمة والصندوق',
              'عدم توفير قائمة ورقية لمن ليس لديه هاتف',
            ],
          },
          {
            h: 'كم التكلفة؟',
            p: [
              'يتوقف ذلك على عدد الأطباق والصور المطلوبة والمطبوعات. عند Pixel السعر حسب الطلب والرد خلال 24 ساعة. يمكنك تجربة قوائم زبائننا في صفحة القائمة الرقمية قبل أن تقرر.',
            ],
          },
        ],
        cta: 'شاهد القائمة الرقمية',
      },
    },
  },
  {
    slug: 'choisir-caisse-pos-algerie',
    category: 'web',
    service: 'dev',
    date: '2026-12-23',
    image: posCover,
    href: '/caisse-pos',
    copy: {
      fr: {
        title: 'Bien choisir sa caisse POS en Algérie : 7 questions à poser',
        seoTitle: 'Choisir sa caisse POS en Algérie : 7 questions',
        excerpt: 'Restaurant, boutique ou supérette : les questions à poser avant d’acheter un logiciel de caisse, le matériel à prévoir et notre prix.',
        sections: [
          {
            h: 'À quoi sert une caisse POS ?',
            p: [
              'POS veut dire « point of sale », le point de vente. C’est le logiciel qui enregistre chaque vente, calcule le total, imprime le ticket et met le stock à jour. Le soir, vous savez ce qui s’est vendu sans tout recompter.',
            ],
          },
          {
            h: 'Les 7 questions à poser avant d’acheter',
            p: [
            ],
            list: [
              'L’installation et la formation sont-elles comprises ?',
              'Le prix est-il payé une fois ou chaque mois ?',
              'La caisse fonctionne-t-elle sans connexion internet ?',
              'Puis-je modifier mes produits et mes prix moi-même ?',
              'Mes données sont-elles sauvegardées, et puis-je les récupérer ?',
              'Quel matériel dois-je acheter en plus ?',
              'Qui appeler un jour de panne, et à quelles heures ?',
            ],
          },
          {
            h: 'Restaurant ou commerce : des besoins différents',
            p: [
              'Un restaurant regarde les tables, les suppléments, la vente à emporter et la livraison. Une supérette a surtout besoin d’un lecteur code-barres et d’un stock fiable. Une boutique suit les tailles et les couleurs. Faites une vraie vente pendant la démonstration, avec vos produits.',
            ],
          },
          {
            h: 'Le matériel à prévoir',
            p: [
              'Un ordinateur ou un écran tactile, une imprimante ticket, un tiroir-caisse et, pour un commerce, un lecteur code-barres. Avant d’acheter, demandez ce qui est compatible : votre matériel actuel suffit peut-être.',
            ],
          },
          {
            h: 'Combien coûte une caisse ?',
            p: [
              'Chez Pixel, la caisse POS pour restaurant ou commerce coûte 35 000 DA, installation sur place et prise en main incluses. Pour un restaurant, les tables, la cuisine et la livraison sont comprises. Une version sur mesure, pour plusieurs magasins par exemple, est sur devis. Le matériel se compte à part.',
              'Pour vos obligations fiscales et vos factures, demandez conseil à votre comptable : elles dépendent de votre activité.',
            ],
          },
        ],
        cta: 'Voir la caisse POS',
      },
      en: {
        title: 'Choosing a POS system in Algeria: 7 questions to ask',
        seoTitle: 'Choosing a POS in Algeria: 7 Questions to Ask',
        excerpt: 'Restaurant, shop or convenience store: what to ask before buying POS software, the equipment to plan for and our price.',
        sections: [
          {
            h: 'What is a POS for?',
            p: [
              'POS means “point of sale”. It is the software that records each sale, works out the total, prints the receipt and updates the stock. In the evening you know what sold without counting everything again.',
            ],
          },
          {
            h: '7 questions to ask before you buy',
            p: [
            ],
            list: [
              'Are installation and training included?',
              'Is the price paid once or every month?',
              'Does it work without an internet connection?',
              'Can I change my products and prices myself?',
              'Is my data backed up, and can I get it back?',
              'What equipment do I need to buy as well?',
              'Who do I call when it breaks down, and at what hours?',
            ],
          },
          {
            h: 'Restaurants and shops need different things',
            p: [
              'A restaurant looks at tables, extras, takeaway and delivery. A convenience store mostly needs a barcode scanner and reliable stock. A clothes shop tracks sizes and colours. Make a real sale during the demo, with your own products.',
            ],
          },
          {
            h: 'Equipment to plan for',
            p: [
              'A computer or touch screen, a receipt printer, a cash drawer and, for a shop, a barcode scanner. Ask what is compatible before buying: what you already have may be enough.',
            ],
          },
          {
            h: 'How much does a POS cost?',
            p: [
              'At Pixel, the POS for restaurants or shops costs 35,000 DA, with on-site installation and onboarding included. For a restaurant, tables, kitchen and delivery are included. A custom version, for several stores for example, is priced on quote. Equipment is separate.',
              'For tax obligations and invoices, ask your accountant: they depend on your activity.',
            ],
          },
        ],
        cta: 'See the POS',
      },
      ar: {
        title: 'كيف تختار نظام نقاط البيع POS في الجزائر: 7 أسئلة',
        excerpt: 'مطعم أو محل أو متجر صغير: ما يجب سؤاله قبل شراء برنامج البيع، والعتاد اللازم، وسعرنا.',
        sections: [
          {
            h: 'ما فائدة نظام POS؟',
            p: [
              'POS تعني «نقطة البيع». هو البرنامج الذي يسجل كل عملية بيع ويحسب المجموع ويطبع التذكرة ويحدّث المخزون. في المساء تعرف ما بيع دون إعادة الحساب.',
            ],
          },
          {
            h: '7 أسئلة قبل الشراء',
            p: [
            ],
            list: [
              'هل التركيب والتدريب مشمولان؟',
              'هل يُدفع السعر مرة واحدة أم كل شهر؟',
              'هل يعمل النظام دون إنترنت؟',
              'هل يمكنني تغيير المنتجات والأسعار بنفسي؟',
              'هل بياناتي محفوظة، وهل يمكنني استرجاعها؟',
              'ما العتاد الذي يجب شراؤه؟',
              'بمن أتصل عند العطل، وفي أي أوقات؟',
            ],
          },
          {
            h: 'المطعم والمحل: احتياجات مختلفة',
            p: [
              'يهتم المطعم بالطاولات والإضافات والطلبات الخارجية والتوصيل. ويحتاج المتجر الصغير خصوصًا إلى قارئ باركود ومخزون موثوق. ويتابع محل الملابس المقاسات والألوان. قم بعملية بيع حقيقية أثناء العرض وبمنتجاتك.',
            ],
          },
          {
            h: 'العتاد اللازم',
            p: [
              'حاسوب أو شاشة لمس، طابعة تذاكر، درج نقود، وقارئ باركود للمحلات. اسأل عن التوافق قبل الشراء: قد يكفيك ما لديك.',
            ],
          },
          {
            h: 'كم يكلف النظام؟',
            p: [
              'عند Pixel، يكلف نظام POS للمطاعم أو المحلات 35.000 د.ج، والتركيب في المكان والتدريب مشمولان. بالنسبة للمطعم، الطاولات والمطبخ والتوصيل مشمولة. أما النسخة المخصصة، لعدة محلات مثلًا، فحسب الطلب. ويُحسب العتاد على حدة.',
              'بخصوص الالتزامات الضريبية والفواتير، استشر محاسبك لأنها تختلف حسب النشاط.',
            ],
          },
        ],
        cta: 'شاهد نظام البيع',
      },
    },
  },
  {
    slug: 'prix-site-web-algerie',
    category: 'web',
    service: 'dev',
    date: '2026-12-21',
    image: beleghni,
    href: '/developpement/devis',
    copy: {
      fr: {
        title: 'Combien coûte un site web en Algérie en 2026 ?',
        excerpt: 'Site vitrine, landing page, boutique en ligne ou site sur mesure : les vrais prix en dinars, ce qui est inclus et les coûts qu\'on oublie.',
        sections: [
          {
            h: 'Le prix dépend d\'abord du type de site',
            p: [
              'Avant de comparer des devis, il faut savoir ce que l\'on achète. Un site vitrine présente votre entreprise, une landing page sert une campagne publicitaire, une boutique en ligne vend vos produits, et un site sur mesure répond à un besoin que les solutions prêtes à l\'emploi ne couvrent pas. Les prix ci-dessous sont nos tarifs de départ, affichés sur notre page Développement.',
            ],
          },
          {
            h: 'Site vitrine : à partir de 39 000 DA',
            p: [
              'C\'est le site de 5 à 10 pages que la plupart des entreprises demandent : accueil, services, à propos, contact. Chez Pixel, il comprend le design responsive, le formulaire de contact, WhatsApp et Google Maps, le nom de domaine et l\'hébergement pendant un an, et trois mois de maintenance.',
              'Si vous voulez modifier vous-même vos textes et vos photos, ajoutez un tableau de bord d\'administration pour 16 000 DA. Après la première année, comptez 5 000 DA par an pour l\'hébergement et 3 000 DA par an pour le domaine.',
            ],
          },
          {
            h: 'Landing page : à partir de 5 000 DA',
            p: [
              'Une seule page pensée pour transformer les visiteurs de vos publicités Facebook, Instagram ou TikTok en clients : un message clair, un formulaire de commande ou de contact, et le suivi Meta Pixel et Google Analytics pour savoir ce que rapporte chaque dinar dépensé en publicité.',
            ],
          },
          {
            h: 'Boutique en ligne : 2 000 DA par mois',
            p: [
              'Pour vendre en ligne sans payer de développement, notre boutique fonctionne en abonnement mensuel : catalogue avec variantes et stocks, commandes avec paiement à la livraison, sociétés de livraison intégrées pour envoyer dans toutes les wilayas. L\'hébergement et les mises à jour sont compris. L\'application mobile de gestion s\'ajoute pour 3 000 DA par mois ; le nom de domaine n\'est pas inclus, nous vous guidons pour l\'obtenir.',
            ],
          },
          {
            h: 'Sur mesure : sur devis',
            p: [
              'Un site e-commerce avec vos propres fonctionnalités (B2B, multi-vendeurs, abonnements), une application mobile Android et iOS ou un logiciel de gestion se chiffrent après un échange sur votre projet. Le code et les données vous appartiennent.',
            ],
          },
          {
            h: 'Les coûts qu\'on oublie souvent',
            p: ['Un devis bas peut cacher des dépenses qui arrivent plus tard. Vérifiez qui paie :'],
            list: [
              'le domaine et l\'hébergement chaque année, après la première',
              'les photos de vos produits ou de vos locaux',
              'les textes, en français et en arabe',
              'la maintenance et les mises à jour de sécurité',
              'la publicité pour faire venir les premiers visiteurs',
            ],
          },
          {
            h: 'Exemple : un site vitrine la première année',
            p: [
              'Un site vitrine avec tableau de bord coûte 39 000 + 16 000 = 55 000 DA la première année, domaine, hébergement et trois mois de maintenance compris. Les années suivantes, il reste 8 000 DA par an (5 000 DA d\'hébergement et 3 000 DA de domaine).',
              'Pour votre projet, le plus simple est de composer votre devis en ligne : choisissez une offre et ses options, le prix s\'affiche et nous vous répondons sous 24 h.',
            ],
          },
        ],
        cta: 'Composer mon devis site web',
      },
      en: {
        title: 'How much does a website cost in Algeria in 2026?',
        excerpt: 'Showcase site, landing page, online store or custom build: real prices in dinars, what is included and the costs people forget.',
        sections: [
          {
            h: 'The price depends first on the kind of site',
            p: [
              'Before comparing quotes, know what you are buying. A showcase site presents your business, a landing page supports an ad campaign, an online store sells your products, and a custom site answers a need ready-made tools do not cover. The prices below are our starting rates, shown on our Development page.',
            ],
          },
          {
            h: 'Showcase website: from 39,000 DA',
            p: [
              'This is the 5 to 10 page site most businesses ask for: home, services, about, contact. At Pixel it includes responsive design, a contact form, WhatsApp and Google Maps, the domain name and hosting for one year, and three months of maintenance.',
              'To edit your own texts and photos, add an admin dashboard for 16,000 DA. After the first year, count 5,000 DA a year for hosting and 3,000 DA a year for the domain.',
            ],
          },
          {
            h: 'Landing page: from 5,000 DA',
            p: [
              'A single page built to turn visitors from your Facebook, Instagram or TikTok ads into customers: a clear message, an order or contact form, and Meta Pixel and Google Analytics tracking so you know what each dinar of advertising brings back.',
            ],
          },
          {
            h: 'Online store: 2,000 DA a month',
            p: [
              'To sell online without paying for development, our store runs on a monthly subscription: a catalogue with variants and stock, cash-on-delivery orders, and built-in delivery companies to ship to every wilaya. Hosting and updates are included. The management mobile app is 3,000 DA a month extra; the domain name is not included, and we guide you to get one.',
            ],
          },
          {
            h: 'Custom builds: on quote',
            p: [
              'An e-commerce site with your own features (B2B, multi-vendor, subscriptions), an Android and iOS app or management software is priced after a talk about your project. The code and the data belong to you.',
            ],
          },
          {
            h: 'Costs people often forget',
            p: ['A low quote can hide expenses that come later. Check who pays for:'],
            list: [
              'the domain and hosting every year after the first',
              'photos of your products or premises',
              'the texts, in French and Arabic',
              'maintenance and security updates',
              'advertising to bring in the first visitors',
            ],
          },
          {
            h: 'Example: a showcase site in its first year',
            p: [
              'A showcase site with an admin dashboard costs 39,000 + 16,000 = 55,000 DA in the first year, with the domain, hosting and three months of maintenance included. In the following years it is 8,000 DA a year (5,000 DA hosting and 3,000 DA domain).',
              'For your own project, the easiest way is to build your quote online: pick an offer and its options, the price appears, and we reply within 24 hours.',
            ],
          },
        ],
        cta: 'Build my website quote',
      },
      ar: {
        title: 'كم تكلفة موقع إلكتروني في الجزائر سنة 2026؟',
        excerpt: 'موقع تعريفي، صفحة هبوط، متجر إلكتروني أو موقع حسب الطلب: الأسعار الحقيقية بالدينار، وما يشمله السعر، والتكاليف التي ننساها.',
        sections: [
          {
            h: 'السعر يتوقف أولًا على نوع الموقع',
            p: [
              'قبل مقارنة عروض الأسعار، اعرف ما الذي تشتريه. الموقع التعريفي يقدّم مؤسستك، وصفحة الهبوط تخدم حملة إشهارية، والمتجر الإلكتروني يبيع منتجاتك، والموقع حسب الطلب يلبّي حاجة لا تغطيها الحلول الجاهزة. الأسعار أدناه هي أسعارنا الابتدائية المعروضة في صفحة التطوير.',
            ],
          },
          {
            h: 'موقع تعريفي: ابتداءً من 39 000 دج',
            p: [
              'هو الموقع من 5 إلى 10 صفحات الذي تطلبه أغلب المؤسسات: الرئيسية، الخدمات، من نحن، الاتصال. لدى Pixel يشمل تصميمًا متجاوبًا ونموذج اتصال وواتساب وخرائط Google، واسم النطاق والاستضافة لمدة سنة، وثلاثة أشهر من الصيانة.',
              'إذا أردت تعديل نصوصك وصورك بنفسك، أضف لوحة تحكم بـ 16 000 دج. بعد السنة الأولى، احسب 5 000 دج سنويًا للاستضافة و3 000 دج سنويًا للنطاق.',
            ],
          },
          {
            h: 'صفحة هبوط: ابتداءً من 5 000 دج',
            p: [
              'صفحة واحدة مصممة لتحويل زوار إعلاناتك على فيسبوك وإنستغرام وتيك توك إلى زبائن: رسالة واضحة، ونموذج طلب أو اتصال، وتتبع Meta Pixel وGoogle Analytics لتعرف ما يعود به كل دينار تنفقه على الإشهار.',
            ],
          },
          {
            h: 'متجر إلكتروني: 2 000 دج شهريًا',
            p: [
              'للبيع عبر الإنترنت دون دفع تكاليف التطوير، يعمل متجرنا باشتراك شهري: كتالوج بالمتغيرات والمخزون، وطلبات بالدفع عند الاستلام، وشركات توصيل مدمجة للإرسال إلى كل الولايات. الاستضافة والتحديثات مشمولة. تطبيق التسيير على الجوال يضاف بـ 3 000 دج شهريًا؛ اسم النطاق غير مشمول ونرشدك للحصول عليه.',
            ],
          },
          {
            h: 'حسب الطلب: بعرض سعر',
            p: [
              'متجر إلكتروني بخصائصك الخاصة (B2B، متعدد البائعين، اشتراكات)، أو تطبيق Android وiOS، أو برنامج تسيير، يُسعَّر بعد نقاش حول مشروعك. الشيفرة والبيانات ملك لك.',
            ],
          },
          {
            h: 'تكاليف ننساها غالبًا',
            p: ['قد يخفي عرض سعر منخفض نفقات تأتي لاحقًا. تأكد من يدفع:'],
            list: [
              'النطاق والاستضافة كل سنة بعد الأولى',
              'صور منتجاتك أو محلك',
              'النصوص بالفرنسية والعربية',
              'الصيانة وتحديثات الأمان',
              'الإشهار لجلب الزوار الأوائل',
            ],
          },
          {
            h: 'مثال: موقع تعريفي في سنته الأولى',
            p: [
              'موقع تعريفي مع لوحة تحكم يكلف 39 000 + 16 000 = 55 000 دج في السنة الأولى، مع النطاق والاستضافة وثلاثة أشهر من الصيانة. في السنوات التالية يبقى 8 000 دج سنويًا (5 000 دج للاستضافة و3 000 دج للنطاق).',
              'لمشروعك، الأسهل أن تُركّب عرض سعرك عبر الإنترنت: اختر العرض وخياراته، يظهر السعر، ونرد عليك خلال 24 ساعة.',
            ],
          },
        ],
        cta: 'ركّب عرض سعر موقعي',
      },
    },
  },
  {
    slug: 'prix-enseigne-lumineuse-algerie',
    category: 'design',
    service: 'enseigne',
    date: '2026-12-20',
    image: lavilla,
    href: '/publicite',
    copy: {
      fr: {
        title: 'Prix d\'une enseigne lumineuse en Algérie : le calcul au m²',
        seoTitle: 'Prix d\'une enseigne lumineuse en Algérie au m²',
        excerpt: 'Forex, Alucobond, PMMA, autocollant et LED : nos tarifs au mètre carré, un exemple de calcul et ce qui fait varier le prix final.',
        sections: [
          {
            h: 'Le principe : un prix au m² selon la matière',
            p: [
              'Le prix d\'une enseigne se calcule d\'abord sur sa surface : largeur × hauteur, multipliée par le prix au m² de la matière choisie. On ajoute ensuite l\'éclairage LED, puis la fabrication et la pose, qui dépendent de chaque façade.',
            ],
          },
          {
            h: 'Nos tarifs par matière',
            p: ['Voici les prix au m² affichés dans notre simulateur d\'enseigne :'],
            list: [
              'Forex blanc 5 mm : 2 500 DA / m²',
              'Forex blanc 8 mm : 3 500 DA / m²',
              'Forex blanc 10 mm : 4 000 DA / m²',
              'Forex noir 10 mm : 4 500 DA / m²',
              'Alucobond 5 mm : 5 000 DA / m² (31 coloris)',
              'Alucobond 5 mm grand format 150 × 300 cm : 5 500 DA / m²',
              'PMMA (plexiglas) 2,8 mm : 7 000 DA / m² (15 coloris)',
              'Autocollant de découpe : 2 400 DA / m²',
            ],
          },
          {
            h: 'L\'éclairage LED',
            p: [
              'L\'éclairage se compte en modules LED de 7,5 × 2 cm : 50 DA le module blanc, 60 DA le module rouge, rose, bleu, vert ou jaune. Le nombre de modules dépend de la taille des lettres et de la luminosité voulue ; nous le calculons sur la maquette.',
            ],
          },
          {
            h: 'Exemple de calcul',
            p: [
              'Un panneau en Alucobond de 3 m × 1 m fait 3 m², soit 3 × 5 000 = 15 000 DA de matière. Avec, par exemple, 60 modules LED blancs (60 × 50 = 3 000 DA), on arrive à 18 000 DA avant les lettres découpées, la structure et la pose.',
              'Ce calcul donne un ordre de grandeur : le devis final est confirmé par Pixel après la maquette.',
            ],
          },
          {
            h: 'Ce qui fait varier le prix final',
            p: ['Deux enseignes de même taille peuvent avoir des prix différents selon :'],
            list: [
              'les lettres découpées ou en relief plutôt qu\'un simple panneau',
              'un boîtier lumineux en PMMA plutôt qu\'un éclairage par l\'avant',
              'la structure métallique nécessaire sur la façade',
              'la hauteur de pose et le matériel pour y accéder',
              'le déplacement si l\'enseigne est posée hors de Batna ou d\'Alger',
            ],
          },
          {
            h: 'Obtenir un prix exact',
            p: [
              'Sur notre page Publicité, le simulateur affiche votre nom sur la matière, la couleur et les proportions choisies, et estime le prix. Envoyez-nous vos dimensions et une photo de la façade : vous recevez un devis sous 24 h. Pour choisir la matière, lisez aussi notre guide Forex, Alucobond, PMMA ou néon LED.',
            ],
          },
        ],
        cta: 'Estimer mon enseigne',
      },
      en: {
        title: 'Illuminated sign prices in Algeria: the per-m² calculation',
        seoTitle: 'Illuminated sign prices in Algeria per m²',
        excerpt: 'Forex, Alucobond, PMMA, vinyl and LED: our prices per square metre, a worked example and what changes the final price.',
        sections: [
          {
            h: 'The principle: a price per m² by material',
            p: [
              'A sign is first priced on its surface: width × height, multiplied by the price per m² of the chosen material. Then come the LED lighting, and the making and installation, which depend on each shopfront.',
            ],
          },
          {
            h: 'Our prices by material',
            p: ['These are the prices per m² shown in our sign estimator:'],
            list: [
              'White Forex 5 mm: 2,500 DA / m²',
              'White Forex 8 mm: 3,500 DA / m²',
              'White Forex 10 mm: 4,000 DA / m²',
              'Black Forex 10 mm: 4,500 DA / m²',
              'Alucobond 5 mm: 5,000 DA / m² (31 colours)',
              'Alucobond 5 mm large sheet 150 × 300 cm: 5,500 DA / m²',
              'PMMA (acrylic) 2.8 mm: 7,000 DA / m² (15 colours)',
              'Cut vinyl: 2,400 DA / m²',
            ],
          },
          {
            h: 'LED lighting',
            p: [
              'Lighting is counted in 7.5 × 2 cm LED modules: 50 DA per white module, 60 DA per red, pink, blue, green or yellow module. The number of modules depends on the letter size and the brightness you want; we work it out on the mock-up.',
            ],
          },
          {
            h: 'A worked example',
            p: [
              'A 3 m × 1 m Alucobond panel is 3 m², so 3 × 5,000 = 15,000 DA of material. With, for example, 60 white LED modules (60 × 50 = 3,000 DA), that makes 18,000 DA before cut letters, the frame and installation.',
              'This gives an order of magnitude: Pixel confirms the final quote after the mock-up.',
            ],
          },
          {
            h: 'What changes the final price',
            p: ['Two signs of the same size can cost differently depending on:'],
            list: [
              'cut or raised letters rather than a flat panel',
              'a PMMA light box rather than front lighting',
              'the metal frame the shopfront needs',
              'the installation height and the equipment to reach it',
              'travel if the sign is installed outside Batna or Algiers',
            ],
          },
          {
            h: 'Getting an exact price',
            p: [
              'On our Advertising page, the estimator shows your name on the chosen material, colour and proportions, and estimates the price. Send us your dimensions and a photo of the shopfront: you get a quote within 24 hours. To choose the material, also read our Forex, Alucobond, PMMA or LED neon guide.',
            ],
          },
        ],
        cta: 'Estimate my sign',
      },
      ar: {
        title: 'سعر اللافتة المضيئة في الجزائر: الحساب بالمتر المربع',
        excerpt: 'فوركس، ألوكوبوند، PMMA، لاصق وLED: أسعارنا للمتر المربع، ومثال حساب، وما يغيّر السعر النهائي.',
        sections: [
          {
            h: 'المبدأ: سعر للمتر المربع حسب المادة',
            p: [
              'يُحسب سعر اللافتة أولًا على مساحتها: العرض × الارتفاع، مضروبًا في سعر المتر المربع للمادة المختارة. ثم تضاف الإضاءة LED، ثم الصنع والتركيب اللذان يتوقفان على كل واجهة.',
            ],
          },
          {
            h: 'أسعارنا حسب المادة',
            p: ['هذه أسعار المتر المربع المعروضة في محاكي اللافتات لدينا:'],
            list: [
              'فوركس أبيض 5 مم: 2 500 دج / م²',
              'فوركس أبيض 8 مم: 3 500 دج / م²',
              'فوركس أبيض 10 مم: 4 000 دج / م²',
              'فوركس أسود 10 مم: 4 500 دج / م²',
              'ألوكوبوند 5 مم: 5 000 دج / م² (31 لونًا)',
              'ألوكوبوند 5 مم مقاس كبير 150 × 300 سم: 5 500 دج / م²',
              'PMMA (بليكسيغلاس) 2.8 مم: 7 000 دج / م² (15 لونًا)',
              'لاصق مقطوع: 2 400 دج / م²',
            ],
          },
          {
            h: 'الإضاءة LED',
            p: [
              'تُحسب الإضاءة بوحدات LED مقاس 7.5 × 2 سم: 50 دج للوحدة البيضاء، و60 دج للوحدة الحمراء أو الوردية أو الزرقاء أو الخضراء أو الصفراء. يتوقف عدد الوحدات على حجم الحروف والإضاءة المطلوبة، ونحسبه على التصميم.',
            ],
          },
          {
            h: 'مثال حساب',
            p: [
              'لوحة ألوكوبوند 3 م × 1 م مساحتها 3 م²، أي 3 × 5 000 = 15 000 دج من المادة. مع 60 وحدة LED بيضاء مثلًا (60 × 50 = 3 000 دج)، نصل إلى 18 000 دج قبل الحروف المقطوعة والهيكل والتركيب.',
              'هذا الحساب يعطي فكرة عن الميزانية: تؤكد Pixel عرض السعر النهائي بعد التصميم.',
            ],
          },
          {
            h: 'ما يغيّر السعر النهائي',
            p: ['قد يختلف سعر لافتتين بنفس المقاس حسب:'],
            list: [
              'الحروف المقطوعة أو البارزة بدل لوحة بسيطة',
              'علبة مضيئة من PMMA بدل إضاءة أمامية',
              'الهيكل المعدني الذي تحتاجه الواجهة',
              'ارتفاع التركيب والمعدات اللازمة للوصول إليه',
              'التنقل إذا رُكّبت اللافتة خارج باتنة أو الجزائر العاصمة',
            ],
          },
          {
            h: 'الحصول على سعر دقيق',
            p: [
              'في صفحة الإشهار، يعرض المحاكي اسمك على المادة واللون والأبعاد المختارة ويقدّر السعر. أرسل لنا المقاسات وصورة للواجهة: يصلك عرض سعر خلال 24 ساعة. ولاختيار المادة، اقرأ أيضًا دليلنا: فوركس أو ألوكوبوند أو PMMA أو نيون LED.',
            ],
          },
        ],
        cta: 'قدّر سعر لافتتي',
      },
    },
  },
  {
    slug: 'choisir-photographe-mariage-algerie',
    category: 'wedding',
    service: 'events',
    date: '2026-12-10',
    image: groom,
    href: '/mariage',
    copy: {
      fr: {
        title: 'Comment choisir un photographe de mariage en Algérie',
        excerpt: 'Portfolio, équipe, film, délais de livraison, prix : les questions à poser avant de réserver le photographe de votre mariage.',
        sections: [
          {
            h: 'Regardez des mariages entiers, pas seulement les meilleures photos',
            p: [
              'Un compte Instagram montre les dix plus belles images d\'une année. Demandez plutôt à voir une galerie complète et un film de mariage du début à la fin : vous verrez comment l\'équipe gère la préparation, les salles sombres, le cortège et la soirée.',
            ],
          },
          {
            h: 'Comptez les personnes, pas seulement les heures',
            p: [
              'Un mariage algérien se passe souvent dans deux maisons à la fois : la préparation de la mariée d\'un côté, celle du marié de l\'autre, puis la salle. Une seule personne ne peut pas tout couvrir. Selon la taille de la fête, il faut deux à six photographes et vidéastes.',
            ],
          },
          {
            h: 'Les questions à poser avant de signer',
            p: ['Avant de réserver, faites-vous confirmer par écrit :'],
            list: [
              'le nombre de photographes et de vidéastes présents',
              'la qualité du film : FHD, 4K, ou court métrage',
              'ce qui est livré : photos retouchées, clé USB, photobook, cadres',
              'le délai de livraison',
              'les frais de déplacement si la fête a lieu dans une autre wilaya',
            ],
          },
          {
            h: 'Quel budget prévoir ?',
            p: [
              'Chez Pixel, nos six packs vont de 29 000 à 130 000 DA. Le prix dépend surtout du nombre de personnes dans l\'équipe, de la qualité du film et des extras : drone, photobook, cadres 60×40 cm, shooting en studio.',
              'Méfiez-vous d\'un prix très bas sans détail : demandez toujours la liste de ce qui est compris.',
            ],
          },
          {
            h: 'Réservez tôt',
            p: [
              'Les samedis d\'été sont pris des mois à l\'avance. Dès que la date est fixée, vérifiez la disponibilité de l\'équipe, même si vous n\'avez pas encore choisi le pack.',
            ],
          },
        ],
        cta: 'Comparer nos 6 packs mariage',
      },
      en: {
        title: 'How to choose a wedding photographer in Algeria',
        excerpt: 'Portfolio, team size, film quality, delivery time, price: the questions to ask before booking your wedding photographer.',
        sections: [
          {
            h: 'Look at whole weddings, not just the best shots',
            p: [
              'An Instagram account shows the ten best images of a year. Ask instead for a full gallery and a wedding film from start to finish: you will see how the team handles the preparation, dark venues, the procession and the party.',
            ],
          },
          {
            h: 'Count people, not just hours',
            p: [
              'An Algerian wedding often happens in two homes at once: the bride\'s preparation on one side, the groom\'s on the other, then the venue. One person cannot cover it all. Depending on the size of the party, you need two to six photographers and videographers.',
            ],
          },
          {
            h: 'Questions to ask before signing',
            p: ['Before booking, get written confirmation of:'],
            list: [
              'how many photographers and videographers will be there',
              'the film quality: FHD, 4K or a short film',
              'what is delivered: edited photos, USB drive, photobook, frames',
              'the delivery time',
              'travel costs if the party is in another province',
            ],
          },
          {
            h: 'What budget to plan?',
            p: [
              'At Pixel, our six packages range from 29,000 to 130,000 DA. The price mostly depends on the team size, the film quality and extras: drone, photobook, 60×40 cm frames, studio shoot.',
              'Be wary of a very low price with no details: always ask for the list of what is included.',
            ],
          },
          {
            h: 'Book early',
            p: [
              'Summer Saturdays are booked months ahead. As soon as the date is set, check the team is available, even if you have not chosen a package yet.',
            ],
          },
        ],
        cta: 'Compare our 6 wedding packages',
      },
      ar: {
        title: 'كيف تختار مصور الأعراس في الجزائر',
        excerpt: 'الأعمال السابقة، عدد الفريق، جودة الفيلم، مدة التسليم، السعر: الأسئلة التي يجب طرحها قبل حجز مصور عرسك.',
        sections: [
          {
            h: 'شاهد أعراسًا كاملة، لا أجمل الصور فقط',
            p: [
              'حساب إنستغرام يعرض أجمل عشر صور في السنة. اطلب بدلًا من ذلك معرضًا كاملًا وفيلم عرس من البداية إلى النهاية: سترى كيف يتعامل الفريق مع التحضيرات والقاعات المظلمة والموكب والحفل.',
            ],
          },
          {
            h: 'احسب عدد الأشخاص، لا الساعات فقط',
            p: [
              'العرس الجزائري يجري غالبًا في بيتين في الوقت نفسه: تحضير العروس من جهة، والعريس من جهة أخرى، ثم القاعة. لا يستطيع شخص واحد تغطية كل شيء. حسب حجم الحفل، تحتاج من مصورين اثنين إلى ستة.',
            ],
          },
          {
            h: 'أسئلة قبل التوقيع',
            p: ['قبل الحجز، اطلب تأكيدًا مكتوبًا لما يلي:'],
            list: [
              'عدد المصورين ومصوري الفيديو الحاضرين',
              'جودة الفيلم: FHD أو 4K أو فيلم قصير',
              'ما يُسلَّم: صور معالجة، مفتاح USB، ألبوم، إطارات',
              'مدة التسليم',
              'مصاريف التنقل إذا كان الحفل في ولاية أخرى',
            ],
          },
          {
            h: 'ما الميزانية المطلوبة؟',
            p: [
              'لدى Pixel، تتراوح باقاتنا الست بين 29 000 و130 000 دج. يتوقف السعر أساسًا على عدد أفراد الفريق وجودة الفيلم والإضافات: درون، ألبوم، إطارات 60×40 سم، تصوير في الاستوديو.',
              'احذر من سعر منخفض جدًا بلا تفاصيل: اطلب دائمًا قائمة بما هو مشمول.',
            ],
          },
          {
            h: 'احجز مبكرًا',
            p: ['أيام السبت في الصيف تُحجز قبل أشهر. بمجرد تحديد التاريخ، تحقق من توفر الفريق حتى لو لم تختر الباقة بعد.'],
          },
        ],
        cta: 'قارن باقات الأعراس الست',
      },
    },
  },
  {
    slug: 'site-e-commerce-algerie-bonnes-pratiques',
    category: 'web',
    service: 'dev',
    date: '2026-12-03',
    image: comfort,
    href: '/developpement',
    copy: {
      fr: {
        title: 'Site e-commerce en Algérie : les bonnes pratiques pour vendre',
        seoTitle: 'Site e-commerce en Algérie : les bonnes pratiques',
        excerpt: 'Paiement à la livraison, frais par wilaya, mobile d\'abord, arabe et français : ce qui fait vendre une boutique en ligne en Algérie.',
        sections: [
          {
            h: 'Pensez d\'abord au téléphone',
            p: [
              'La grande majorité de vos clients arrivent depuis Instagram, Facebook ou TikTok, sur leur téléphone. Testez chaque page sur un petit écran : boutons assez grands, photos qui chargent vite, formulaire de commande court.',
            ],
          },
          {
            h: 'Un formulaire de commande court',
            p: [
              'En Algérie, la plupart des clients paient à la livraison. Le formulaire peut donc rester simple : nom, téléphone, wilaya, commune et mode de livraison. Chaque champ en plus fait perdre des commandes.',
            ],
          },
          {
            h: 'Affichez les frais de livraison par wilaya',
            p: [
              'Le client veut connaître le prix total avant de commander. Affichez les frais pour chaque wilaya, à domicile et en point relais, dès le panier.',
            ],
          },
          {
            h: 'Les bases d\'une fiche produit qui vend',
            p: ['Pour chaque produit, prévoyez :'],
            list: [
              'plusieurs photos nettes, sur fond propre, dont une en situation',
              'les tailles, couleurs et prix clairement affichés',
              'une description en français et en arabe',
              'un bouton WhatsApp pour les questions',
            ],
          },
          {
            h: 'Suivez vos commandes',
            p: [
              'Un tableau de bord vous permet de confirmer chaque commande par téléphone, de suivre son statut et de limiter les retours. Chez Pixel, la boutique e-commerce est proposée à 2 000 DA par mois, et un site vitrine démarre à 39 000 DA.',
            ],
          },
        ],
        cta: 'Voir nos offres de sites web',
      },
      en: {
        title: 'E-commerce in Algeria: best practices that sell',
        excerpt: 'Cash on delivery, per-province shipping fees, mobile first, Arabic and French: what makes an online shop sell in Algeria.',
        sections: [
          {
            h: 'Think phone first',
            p: [
              'Most of your customers arrive from Instagram, Facebook or TikTok, on their phone. Test every page on a small screen: big enough buttons, fast-loading photos, a short order form.',
            ],
          },
          {
            h: 'A short order form',
            p: [
              'In Algeria, most customers pay on delivery. So the form can stay simple: name, phone, province, town and delivery method. Every extra field loses orders.',
            ],
          },
          {
            h: 'Show delivery fees per province',
            p: ['Customers want the total price before ordering. Show the fee for each province, home delivery and pickup point, right in the cart.'],
          },
          {
            h: 'The basics of a product page that sells',
            p: ['For each product, plan:'],
            list: [
              'several sharp photos on a clean background, one in use',
              'sizes, colours and prices clearly shown',
              'a description in French and Arabic',
              'a WhatsApp button for questions',
            ],
          },
          {
            h: 'Track your orders',
            p: [
              'A dashboard lets you confirm each order by phone, track its status and reduce returns. At Pixel, the e-commerce shop costs 2,000 DA a month, and a showcase website starts at 39,000 DA.',
            ],
          },
        ],
        cta: 'See our website offers',
      },
      ar: {
        title: 'متجر إلكتروني في الجزائر: أفضل الممارسات للبيع',
        excerpt: 'الدفع عند الاستلام، رسوم التوصيل حسب الولاية، الهاتف أولًا، العربية والفرنسية: ما يجعل المتجر الإلكتروني يبيع في الجزائر.',
        sections: [
          {
            h: 'فكّر في الهاتف أولًا',
            p: [
              'أغلب زبائنك يأتون من إنستغرام وفيسبوك وتيك توك، عبر هواتفهم. جرّب كل صفحة على شاشة صغيرة: أزرار كبيرة بما يكفي، صور سريعة التحميل، واستمارة طلب قصيرة.',
            ],
          },
          {
            h: 'استمارة طلب قصيرة',
            p: ['في الجزائر، يدفع أغلب الزبائن عند الاستلام. لذلك يمكن أن تبقى الاستمارة بسيطة: الاسم، الهاتف، الولاية، البلدية وطريقة التوصيل. كل خانة إضافية تُفقدك طلبات.'],
          },
          {
            h: 'اعرض رسوم التوصيل حسب الولاية',
            p: ['يريد الزبون معرفة السعر الإجمالي قبل الطلب. اعرض الرسوم لكل ولاية، للتوصيل إلى المنزل أو إلى نقطة الاستلام، من السلة مباشرة.'],
          },
          {
            h: 'أساسيات صفحة منتج تبيع',
            p: ['لكل منتج، احرص على:'],
            list: ['عدة صور واضحة على خلفية نظيفة، منها صورة أثناء الاستعمال', 'المقاسات والألوان والأسعار ظاهرة بوضوح', 'وصف بالعربية والفرنسية', 'زر واتساب للأسئلة'],
          },
          {
            h: 'تابع طلباتك',
            p: [
              'لوحة التحكم تتيح لك تأكيد كل طلب بالهاتف ومتابعة حالته والتقليل من المرتجعات. لدى Pixel، المتجر الإلكتروني بـ 2 000 دج شهريًا، والموقع التعريفي يبدأ من 39 000 دج.',
            ],
          },
        ],
        cta: 'عروض المواقع الإلكترونية',
      },
    },
  },
  {
    slug: 'photographie-professionnelle-entreprise',
    category: 'photo',
    service: 'photo',
    date: '2026-11-26',
    image: redBox,
    href: '/photo-lab',
    copy: {
      fr: {
        title: 'Pourquoi investir dans la photographie professionnelle pour votre entreprise',
        seoTitle: 'Photo professionnelle d\'entreprise : pourquoi investir ?',
        excerpt: 'Des photos nettes et cohérentes font vendre : sur Instagram, sur votre site et sur vos affiches. Ce qu\'un shooting change, et comment le préparer.',
        sections: [
          {
            h: 'Vos photos sont votre vitrine',
            p: [
              'Sur Instagram ou sur votre site, le client voit vos photos avant de voir votre produit. Une image floue ou mal éclairée donne l\'impression d\'un produit de moindre qualité, même s\'il est excellent.',
            ],
          },
          {
            h: 'Ce qu\'un shooting professionnel change',
            p: ['Un photographe équipé apporte ce qu\'un téléphone ne remplace pas :'],
            list: [
              'une lumière maîtrisée, qui montre les vraies couleurs du produit',
              'des fonds propres et cohérents d\'une photo à l\'autre',
              'des fichiers en haute définition, utilisables aussi pour l\'impression',
              'des formats adaptés : carré, vertical pour les réels, horizontal pour le site',
            ],
          },
          {
            h: 'Comment préparer votre shooting',
            p: [
              'Listez les produits à photographier, préparez-les propres et en bon état, et rassemblez quelques exemples de photos que vous aimez. Dites aussi où les photos seront utilisées : site, réseaux sociaux, catalogue ou affiche.',
            ],
          },
          {
            h: 'Photo et vidéo, le même jour',
            p: [
              'Les réseaux sociaux demandent de plus en plus de vidéo. Profitez du même shooting pour tourner des réels courts : le décor et la lumière sont déjà prêts.',
            ],
          },
          {
            h: 'Combien ça coûte ?',
            p: [
              'Chez Pixel, un shooting photo démarre à 4 000 DA dans nos studios d\'Alger et de Batna, et une production vidéo à 30 000 DA. Nous pouvons aussi gérer vos réseaux sociaux avec un pack mensuel.',
            ],
          },
        ],
        cta: 'Voir les offres photo & vidéo',
      },
      en: {
        title: 'Why invest in professional photography for your business',
        seoTitle: 'Professional business photography: why it pays off',
        excerpt: 'Sharp, consistent photos sell: on Instagram, on your website and on your posters. What a photo shoot changes, and how to prepare for it.',
        sections: [
          {
            h: 'Your photos are your shop window',
            p: [
              'On Instagram or your website, customers see your photos before they see your product. A blurry or badly lit picture makes a product look cheaper, even when it is excellent.',
            ],
          },
          {
            h: 'What a professional shoot changes',
            p: ['An equipped photographer brings what a phone cannot replace:'],
            list: [
              'controlled light that shows the product\'s real colours',
              'clean, consistent backgrounds from one photo to the next',
              'high-resolution files that also work for print',
              'the right formats: square, vertical for reels, horizontal for the website',
            ],
          },
          {
            h: 'How to prepare your shoot',
            p: [
              'List the products to photograph, have them clean and in good condition, and gather a few example photos you like. Also say where the photos will be used: website, social media, catalogue or poster.',
            ],
          },
          {
            h: 'Photo and video on the same day',
            p: ['Social media asks for more and more video. Use the same shoot to film short reels: the set and the light are already in place.'],
          },
          {
            h: 'How much does it cost?',
            p: [
              'At Pixel, a photo shoot starts at 4,000 DA in our Algiers and Batna studios, and video production at 30,000 DA. We can also manage your social media with a monthly package.',
            ],
          },
        ],
        cta: 'See photo & video offers',
      },
      ar: {
        title: 'لماذا تستثمر في التصوير الاحترافي لمؤسستك',
        excerpt: 'الصور الواضحة والمتناسقة تبيع: على إنستغرام وعلى موقعك وعلى ملصقاتك. ما الذي تغيّره جلسة التصوير، وكيف تحضّر لها.',
        sections: [
          {
            h: 'صورك هي واجهتك',
            p: ['على إنستغرام أو على موقعك، يرى الزبون صورك قبل أن يرى منتجك. الصورة الضبابية أو سيئة الإضاءة تجعل المنتج يبدو أقل جودة، حتى لو كان ممتازًا.'],
          },
          {
            h: 'ما الذي تغيّره جلسة تصوير احترافية',
            p: ['المصور المجهز يقدم ما لا يعوضه الهاتف:'],
            list: ['إضاءة متحكم فيها تُظهر الألوان الحقيقية للمنتج', 'خلفيات نظيفة ومتناسقة من صورة إلى أخرى', 'ملفات عالية الدقة صالحة للطباعة أيضًا', 'صيغ مناسبة: مربعة، وعمودية للريلز، وأفقية للموقع'],
          },
          {
            h: 'كيف تحضّر لجلسة التصوير',
            p: ['ضع قائمة بالمنتجات المراد تصويرها، وجهّزها نظيفة وفي حالة جيدة، واجمع بعض الصور التي تعجبك كأمثلة. وحدّد أين ستُستعمل الصور: الموقع، مواقع التواصل، الكتالوج أو الملصق.'],
          },
          {
            h: 'الصورة والفيديو في اليوم نفسه',
            p: ['مواقع التواصل تطلب الفيديو أكثر فأكثر. استغل جلسة التصوير نفسها لتصوير ريلز قصيرة: الديكور والإضاءة جاهزان.'],
          },
          {
            h: 'كم يكلف ذلك؟',
            p: ['لدى Pixel، يبدأ التصوير الفوتوغرافي من 4 000 دج في استوديوهينا بالعاصمة وباتنة، والإنتاج المرئي من 30 000 دج. ويمكننا أيضًا تسيير حساباتك على مواقع التواصل بباقة شهرية.'],
          },
        ],
        cta: 'عروض التصوير والفيديو',
      },
    },
  },
  {
    slug: 'enseigne-lumineuse-quel-materiau',
    category: 'design',
    service: 'enseigne',
    date: '2026-11-19',
    image: elriadh,
    href: '/enseigne-lumineuse-batna',
    copy: {
      fr: {
        title: 'Enseigne lumineuse : Forex, Alucobond, PMMA ou néon LED, que choisir ?',
        seoTitle: 'Enseigne lumineuse : Forex, Alucobond, PMMA ou néon LED ?',
        excerpt: 'Chaque matériau a son usage, son rendu et son budget. Le guide pour choisir l\'enseigne de votre commerce.',
        sections: [
          {
            h: 'Forex : léger et économique',
            p: [
              'Le Forex est un panneau PVC léger, facile à découper et à imprimer. Il convient très bien à l\'intérieur, aux panneaux de vitrine et aux petits budgets. À l\'extérieur, il vieillit plus vite au soleil.',
            ],
          },
          {
            h: 'Alucobond : solide pour l\'extérieur',
            p: [
              'L\'Alucobond est un panneau composite en aluminium. Rigide et résistant aux intempéries, c\'est le choix habituel pour habiller une façade ou fabriquer un caisson qui doit durer des années.',
            ],
          },
          {
            h: 'PMMA : le rendu lumineux haut de gamme',
            p: [
              'Le PMMA, ou plexiglas, laisse passer la lumière de façon régulière. On l\'utilise pour les lettres découpées lumineuses et les boîtiers lumineux : le nom de votre commerce se lit de loin, de nuit comme de jour.',
            ],
          },
          {
            h: 'Néon LED : pour l\'ambiance',
            p: [
              'Le néon LED dessine un mot, un logo ou un motif avec une ligne de lumière. Il est très présent dans les cafés, les boutiques et les salons, en intérieur comme en vitrine.',
            ],
          },
          {
            h: 'Ce qui fait le prix',
            p: ['Le prix d\'une enseigne dépend de :'],
            list: [
              'sa taille, en mètres carrés ou en hauteur de lettre',
              'le matériau choisi',
              'l\'éclairage LED et son alimentation',
              'la pose : hauteur de la façade, fixation, branchement',
            ],
          },
          {
            h: 'Obtenir un prix rapidement',
            p: [
              'Envoyez une photo de votre façade et ses dimensions : chez Pixel, vous recevez un devis sous 24 h, avec une maquette de l\'enseigne sur votre façade. Nos enseignes sont fabriquées dans notre atelier de Batna et posées par notre équipe.',
            ],
          },
        ],
        cta: 'Chiffrer mon enseigne',
      },
      en: {
        title: 'Illuminated signs: Forex, Alucobond, PMMA or LED neon, which to choose?',
        seoTitle: 'Illuminated signs: Forex, Alucobond, PMMA or LED neon?',
        excerpt: 'Each material has its use, its look and its budget. A guide to choosing the sign for your shop.',
        sections: [
          {
            h: 'Forex: light and affordable',
            p: ['Forex is a light PVC board, easy to cut and print. It works well indoors, for window panels and small budgets. Outdoors, it ages faster in the sun.'],
          },
          {
            h: 'Alucobond: tough for outdoors',
            p: ['Alucobond is an aluminium composite panel. Rigid and weatherproof, it is the usual choice to clad a shopfront or build a sign box meant to last for years.'],
          },
          {
            h: 'PMMA: the premium lit look',
            p: ['PMMA, or acrylic, lets light through evenly. It is used for illuminated cut letters and light boxes: your shop\'s name reads from far away, by night and by day.'],
          },
          {
            h: 'LED neon: for atmosphere',
            p: ['LED neon draws a word, a logo or a pattern with a line of light. You see it in cafés, shops and salons, indoors and in shop windows.'],
          },
          {
            h: 'What sets the price',
            p: ['The price of a sign depends on:'],
            list: ['its size, in square metres or letter height', 'the material chosen', 'the LED lighting and its power supply', 'installation: facade height, fixing, wiring'],
          },
          {
            h: 'Get a price quickly',
            p: [
              'Send a photo of your shopfront and its dimensions: at Pixel, you get a quote within 24 h, with a mock-up of the sign on your facade. Our signs are made in our Batna workshop and installed by our team.',
            ],
          },
        ],
        cta: 'Price my sign',
      },
      ar: {
        title: 'اللافتة المضيئة: فوركس، ألوكوبوند، PMMA أو نيون LED، ماذا تختار؟',
        seoTitle: 'اللافتة المضيئة: فوركس، ألوكوبوند، PMMA أو نيون LED؟',
        excerpt: 'لكل مادة استعمالها ومظهرها وميزانيتها. دليل لاختيار لافتة محلك.',
        sections: [
          {
            h: 'الفوركس: خفيف واقتصادي',
            p: ['الفوركس لوح PVC خفيف وسهل القص والطباعة. يناسب الداخل ولوحات الواجهات والميزانيات الصغيرة، لكنه يتقادم أسرع تحت الشمس في الخارج.'],
          },
          {
            h: 'الألوكوبوند: متين للخارج',
            p: ['الألوكوبوند لوح مركب من الألمنيوم، صلب ومقاوم للعوامل الجوية. هو الخيار المعتاد لتغليف الواجهة أو صنع صندوق لافتة يدوم سنوات.'],
          },
          {
            h: 'PMMA: إضاءة راقية',
            p: ['الـ PMMA أو البليكسي يمرّر الضوء بشكل منتظم. يُستعمل للحروف المقطوعة المضيئة والعلب المضيئة: يُقرأ اسم محلك من بعيد، ليلًا ونهارًا.'],
          },
          {
            h: 'نيون LED: للأجواء',
            p: ['نيون LED يرسم كلمة أو شعارًا أو زخرفة بخط من الضوء. تراه في المقاهي والمحلات والصالونات، في الداخل وفي الواجهات.'],
          },
          {
            h: 'ما الذي يحدد السعر',
            p: ['يتوقف سعر اللافتة على:'],
            list: ['مقاسها بالمتر المربع أو ارتفاع الحروف', 'المادة المختارة', 'الإضاءة LED ومزود الطاقة', 'التركيب: ارتفاع الواجهة، التثبيت، التوصيل الكهربائي'],
          },
          {
            h: 'احصل على سعر بسرعة',
            p: ['أرسل صورة واجهتك ومقاساتها: لدى Pixel تتلقى عرض سعر خلال 24 ساعة مع تصميم للافتة على واجهتك. تُصنع لافتاتنا في ورشتنا بباتنة ويركّبها فريقنا.'],
          },
        ],
        cta: 'احسب سعر لافتتي',
      },
    },
  },
  {
    slug: 'creer-logo-entreprise-algerie',
    category: 'design',
    service: 'creative',
    date: '2026-11-12',
    image: logo4,
    href: '/creation-logo-algerie',
    copy: {
      fr: {
        title: 'Créer le logo de son entreprise en Algérie : les 5 étapes',
        seoTitle: 'Créer le logo de son entreprise en Algérie en 5 étapes',
        excerpt: 'Du brief aux fichiers finaux : comment se passe la création d\'un logo, et ce que vous devez recevoir à la fin.',
        sections: [
          {
            h: '1. Le brief',
            p: [
              'Tout commence par vos réponses à quelques questions : que vendez-vous, à qui, contre quels concurrents ? Quelles couleurs et quelles marques aimez-vous, et lesquelles voulez-vous éviter ? Un bon brief fait gagner des allers-retours.',
            ],
          },
          {
            h: '2. Les propositions',
            p: [
              'Le designer présente plusieurs pistes différentes : un symbole, un logo typographique, un monogramme. Jugez-les en petit, en noir et blanc et sur un fond sombre : un bon logo reste lisible partout.',
            ],
          },
          {
            h: '3. Les retouches',
            p: ['Choisissez une piste et affinez-la : couleurs, épaisseurs, espacements. Limitez le nombre de personnes qui donnent leur avis, sinon le logo perd sa force.'],
          },
          {
            h: '4. Les fichiers finaux',
            p: ['À la fin, vous devez recevoir :'],
            list: [
              'des fichiers vectoriels (AI, PDF, SVG) pour l\'impression et les enseignes',
              'des PNG pour le web et les réseaux sociaux',
              'des versions couleur, noir et blanc et inversée',
              'une charte simple : couleurs, polices et règles d\'usage',
            ],
          },
          {
            h: '5. Les premiers supports',
            p: [
              'Un logo prend vie sur vos supports : cartes de visite, enseigne, sacs, menus, publications Instagram. Chez Pixel, nous concevons le logo puis l\'imprimons si vous le souhaitez, avec un devis fixe sous 24 h.',
            ],
          },
        ],
        cta: 'Lancer mon logo',
      },
      en: {
        title: 'Creating your company logo in Algeria: the 5 steps',
        excerpt: 'From the brief to the final files: how logo design works, and what you should receive at the end.',
        sections: [
          {
            h: '1. The brief',
            p: [
              'It all starts with your answers to a few questions: what do you sell, to whom, against which competitors? Which colours and brands do you like, and which do you want to avoid? A good brief saves rounds of changes.',
            ],
          },
          {
            h: '2. Concepts',
            p: ['The designer presents several different directions: a symbol, a typographic logo, a monogram. Judge them small, in black and white and on a dark background: a good logo stays readable everywhere.'],
          },
          {
            h: '3. Revisions',
            p: ['Pick one direction and refine it: colours, weights, spacing. Limit how many people give their opinion, or the logo loses its strength.'],
          },
          {
            h: '4. Final files',
            p: ['At the end, you should receive:'],
            list: [
              'vector files (AI, PDF, SVG) for print and signs',
              'PNGs for the web and social media',
              'colour, black and white and reversed versions',
              'a simple brand guide: colours, fonts and usage rules',
            ],
          },
          {
            h: '5. First applications',
            p: [
              'A logo comes to life on your materials: business cards, sign, bags, menus, Instagram posts. At Pixel, we design the logo and then print it if you like, with a fixed quote within 24 h.',
            ],
          },
        ],
        cta: 'Start my logo',
      },
      ar: {
        title: 'تصميم شعار مؤسستك في الجزائر: الخطوات الخمس',
        excerpt: 'من الطلب إلى الملفات النهائية: كيف يتم تصميم الشعار، وما الذي يجب أن تستلمه في النهاية.',
        sections: [
          {
            h: '1. الطلب',
            p: ['يبدأ كل شيء بإجاباتك عن بعض الأسئلة: ماذا تبيع، ولمن، وأمام أي منافسين؟ ما الألوان والعلامات التي تعجبك، وما التي تريد تجنبها؟ الطلب الجيد يوفّر جولات من التعديلات.'],
          },
          {
            h: '2. المقترحات',
            p: ['يقدم المصمم عدة اتجاهات مختلفة: رمز، أو شعار كتابي، أو حروف أولى. احكم عليها بحجم صغير، وبالأبيض والأسود، وعلى خلفية داكنة: الشعار الجيد يبقى مقروءًا في كل مكان.'],
          },
          {
            h: '3. التعديلات',
            p: ['اختر اتجاهًا واحدًا وحسّنه: الألوان، السماكات، المسافات. قلّل عدد من يبدون رأيهم، وإلا فقد الشعار قوته.'],
          },
          {
            h: '4. الملفات النهائية',
            p: ['في النهاية، يجب أن تستلم:'],
            list: ['ملفات متجهة (AI وPDF وSVG) للطباعة واللافتات', 'ملفات PNG للويب ومواقع التواصل', 'نسخًا ملونة وبالأبيض والأسود ومعكوسة', 'دليل هوية بسيطًا: الألوان والخطوط وقواعد الاستعمال'],
          },
          {
            h: '5. أولى التطبيقات',
            p: ['يأخذ الشعار حياته على موادك: بطاقات الأعمال، اللافتة، الأكياس، قوائم الطعام، منشورات إنستغرام. لدى Pixel نصمم الشعار ثم نطبعه إن رغبت، بعرض سعر ثابت خلال 24 ساعة.'],
          },
        ],
        cta: 'ابدأ تصميم شعاري',
      },
    },
  },
]

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug) ?? null
}
