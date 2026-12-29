import phones from '@/assets/projects/bylafamille/product-phones.webp'
import shopV2 from '@/assets/projects/bylafamille/shop-v2.webp'
import pixelShop from '@/assets/projects/pixel-site/macbook-shop.webp'
import type { Post } from './types'

// Prices: src/shared/catalog/dev.ts. Law 18-05 and the 69 wilayas checked on 29 December 2026.
export const siteEcommerce: Post = {
  slug: 'site-e-commerce-algerie-bonnes-pratiques',
  category: 'web',
  service: 'dev',
  date: '2026-12-03',
  updated: '2026-12-29',
  author: 'Samy Brahimi',
  image: pixelShop,
  href: '/developpement',
  copy: {
    fr: {
      title: 'Ouvrir une boutique en ligne en Algérie : prix, livraison et règles à connaître',
      seoTitle: 'Créer une boutique en ligne en Algérie : le guide',
      excerpt: 'Paiement à la livraison, 69 wilayas, colis refusés, inscription au registre : ce qu’il faut prévoir avant de vendre en ligne.',
      answer:
        'Pour vendre en ligne en Algérie, il faut une inscription au registre du commerce ou de l’artisanat, un formulaire de commande court et des frais de livraison clairs pour chaque wilaya. Chez Pixel, une boutique coûte 2 000 DA par mois, sans frais de création.',
      sections: [
        {
          h: 'Combien coûte une boutique en ligne ?',
          p: ['Deux chemins existent. L’abonnement convient pour démarrer ; le sur-mesure, quand votre activité a des besoins à elle.'],
          table: {
            head: ['Formule', 'Prix', 'Première année'],
            rows: [
              ['Boutique', '2 000 DA / mois', '24 000 DA'],
              ['Boutique + application de gestion', '3 000 DA / mois', '36 000 DA'],
              ['Boutique sur mesure', 'Sur devis', 'Selon le projet'],
            ],
            note: 'Prix de décembre 2026. Le nom de domaine n’est pas compris : comptez 3 000 DA par an pour un .com.',
          },
        },
        {
          h: 'Êtes-vous en règle pour vendre ?',
          p: ['La loi 18-05 du 10 mai 2018 encadre la vente en ligne. Avant d’ouvrir, vérifiez ces trois points avec le CNRC, le Centre national du registre du commerce :'],
          list: [
            'Votre inscription au registre du commerce, ou à celui de l’artisanat et des métiers.',
            'Le dépôt de votre nom de domaine auprès du CNRC.',
            'Les règles sur l’hébergement et l’extension du site. Posez la question avant d’acheter votre nom de domaine.',
          ],
          after: ['Nous créons des boutiques, nous ne sommes pas juristes. La réponse du CNRC passe avant la nôtre.'],
        },
        {
          h: 'Un formulaire de commande de cinq lignes',
          p: [
            'Beaucoup de clients paient à la livraison. Vous n’avez donc pas besoin de créer un compte pour eux. Demandez le nom, le téléphone, la wilaya, la commune et le choix entre domicile et point relais.',
            'Affichez le total avec la livraison avant le bouton de commande. Un prix qui change à la fin fait partir le client, ou pire, il refuse le colis.',
          ],
          image: { src: phones, alt: 'Ancienne et nouvelle fiche produit de ByLaFamille sur deux iPhone', caption: 'ByLaFamille, avant et après : à droite, le prix et le bouton d’achat restent visibles.' },
        },
        {
          h: '58 ou 69 wilayas ? Vérifiez votre liste',
          p: [
            'L’Algérie compte maintenant 69 wilayas. Les onze nouvelles, comme Barika, Bou Saâda ou Messaad, doivent exercer pleinement à partir du 1er janvier 2027.',
            'Ouvrez votre propre formulaire et cherchez-les. Si elles manquent, demandez à votre société de livraison comment elle les nomme. Un client de Barika ne doit pas avoir à deviner s’il faut choisir Batna.',
          ],
        },
        {
          h: 'Moins de colis refusés',
          p: ['Un colis refusé coûte la livraison et le retour. Quelques habitudes simples aident :'],
          steps: [
            'Appelez avant d’expédier, et confirmez la taille ou la couleur.',
            'Donnez un délai que vous pouvez tenir, même s’il est plus long.',
            'Montrez le produit tel qu’il est, avec ses dimensions.',
            'Notez la raison de chaque refus. Au bout d’un mois, vous verrez ce qui revient.',
          ],
        },
        {
          h: 'La page produit fait la vente',
          p: ['Vos clients arrivent souvent d’Instagram ou de Facebook, directement sur un produit. Cette page doit donc répondre à tout, seule :'],
          list: [
            'plusieurs photos nettes, dont une avec un objet connu pour donner l’échelle',
            'le prix, les tailles et le stock',
            'la garantie et ce qui se passe en cas de défaut',
            'le délai et les frais de livraison',
            'un bouton d’achat toujours visible',
          ],
          image: { src: shopV2, alt: 'Page « Air fryer » de la boutique ByLaFamille avec les filtres à gauche', caption: 'Quand le catalogue grandit, les filtres deviennent aussi importants que les photos.' },
          after: ['Les photos se préparent avant le site. Voyez [comment préparer un shooting](/blog/photographie-professionnelle-entreprise).'],
        },
        {
          h: 'Quand rester sur Instagram',
          p: [
            'Si vous vendez trois produits et recevez deux commandes par semaine, un compte bien tenu suffit. La boutique devient utile quand vous répétez les mêmes réponses toute la journée, ou quand vous perdez des commandes dans les messages.',
            'Pour comparer avec un site vitrine, lisez [le prix d’un site web sur trois ans](/blog/prix-site-web-algerie).',
          ],
        },
      ],
      sources: [
        { label: 'Ministère du Commerce : loi n° 18-05 relative au commerce électronique', href: 'https://commerce.gov.dz/fr/reglementation/loi-n-deg-18-05' },
        { label: 'Algérie360 : l’Algérie passe officiellement à 69 wilayas', href: 'https://www.algerie360.com/organisation-territoriale-lalgerie-passe-officiellement-a-69-wilayas/' },
      ],
      cta: 'Voir nos offres web',
    },
    en: {
      title: 'Opening an online shop in Algeria: prices, delivery and rules to know',
      seoTitle: 'Opening an Online Shop in Algeria: a Guide',
      excerpt: 'Cash on delivery, 69 wilayas, refused parcels, trade registration: what to plan before you sell online.',
      answer:
        'To sell online in Algeria you need to be on the trade or crafts register, with a short order form and clear delivery fees for every wilaya (province). At Pixel, a shop costs 2,000 DA a month with no set-up fee.',
      sections: [
        {
          h: 'What does an online shop cost?',
          p: ['There are two routes. A subscription suits a start; a custom shop makes sense when your business has its own needs.'],
          table: {
            head: ['Option', 'Price', 'Year one'],
            rows: [
              ['Shop', '2,000 DA / month', '24,000 DA'],
              ['Shop + management app', '3,000 DA / month', '36,000 DA'],
              ['Custom shop', 'On quote', 'Depends on the project'],
            ],
            note: 'December 2026 prices. The domain is not included: allow 3,000 DA a year for a .com.',
          },
        },
        {
          h: 'Are you allowed to sell?',
          p: ['Law 18-05 of 10 May 2018 governs online sales. Before opening, check three things with the CNRC, the national trade register centre:'],
          list: ['Your entry on the trade register, or the crafts register.', 'Filing your domain name with the CNRC.', 'The rules on hosting and domain extension. Ask before you buy a domain.'],
          after: ['We build shops; we are not lawyers. The CNRC’s answer comes before ours.'],
        },
        {
          h: 'A five-line order form',
          p: [
            'Many customers pay on delivery, so they don’t need an account. Ask for name, phone, wilaya, town and whether they want home delivery or a pick-up point.',
            'Show the total with delivery before the order button. A price that changes at the end loses the customer or, worse, they refuse the parcel.',
          ],
          image: { src: phones, alt: 'Old and new ByLaFamille product pages on two iPhones', caption: 'ByLaFamille before and after: on the right, price and buy button stay in view.' },
        },
        {
          h: '58 or 69 wilayas? Check your list',
          p: [
            'Algeria now has 69 wilayas. The eleven new ones, such as Barika, Bou Saâda and Messaad, are due to be fully working from 1 January 2027.',
            'Open your own order form and look for them. If they are missing, ask your delivery company what it calls them. A customer in Barika shouldn’t have to guess whether to pick Batna.',
          ],
        },
        {
          h: 'Fewer refused parcels',
          p: ['A refused parcel costs you delivery and return. A few simple habits help:'],
          steps: ['Call before you ship, and confirm the size or colour.', 'Give a delivery time you can keep, even if it is longer.', 'Show the product as it is, with its dimensions.', 'Write down why each parcel was refused. After a month you will see the pattern.'],
        },
        {
          h: 'The product page makes the sale',
          p: ['Customers often land on a product straight from Instagram or Facebook. That page has to answer everything by itself:'],
          list: ['several sharp photos, one with a familiar object for scale', 'price, sizes and stock', 'the guarantee, and what happens if something is faulty', 'delivery time and fee', 'a buy button that is always visible'],
          image: { src: shopV2, alt: 'ByLaFamille air fryer page with filters on the left', caption: 'As a catalogue grows, filters matter as much as photos.' },
          after: ['Get the photos ready before the site: see [how to prepare a shoot](/blog/photographie-professionnelle-entreprise).'],
        },
        {
          h: 'When to stay on Instagram',
          p: [
            'If you sell three products and get two orders a week, a well-kept account is enough. A shop becomes useful when you repeat the same answers all day, or lose orders in your messages.',
            'To compare it with a showcase site, read [website prices over three years](/blog/prix-site-web-algerie).',
          ],
        },
      ],
      sources: [
        { label: 'Algerian Ministry of Trade: law 18-05 on e-commerce (in French)', href: 'https://commerce.gov.dz/fr/reglementation/loi-n-deg-18-05' },
        { label: 'Algérie360: Algeria officially moves to 69 wilayas (in French)', href: 'https://www.algerie360.com/organisation-territoriale-lalgerie-passe-officiellement-a-69-wilayas/' },
      ],
      cta: 'See our website offers',
    },
    ar: {
      title: 'فتح متجر إلكتروني في الجزائر: السعر والتوصيل والقواعد',
      seoTitle: 'إنشاء متجر إلكتروني في الجزائر: دليل عملي',
      excerpt: 'الدفع عند الاستلام، 69 ولاية، الطرود المرفوضة، السجل التجاري: ما تحضّره قبل البيع عبر الإنترنت.',
      answer:
        'للبيع عبر الإنترنت في الجزائر تحتاج إلى القيد في السجل التجاري أو سجل الصناعة التقليدية والحرف، واستمارة طلب قصيرة، وسعر توصيل واضح لكل ولاية. عند Pixel يكلّف المتجر 2 000 دج شهريًا دون تكاليف إنشاء.',
      sections: [
        {
          h: 'كم يكلّف المتجر الإلكتروني؟',
          p: ['أمامك طريقان: الاشتراك مناسب للبداية، والمتجر الخاص مناسب عندما تكون لنشاطك احتياجات مختلفة.'],
          table: {
            head: ['الصيغة', 'السعر', 'السنة الأولى'],
            rows: [
              ['متجر', '2 000 دج / شهر', '24 000 دج'],
              ['متجر + تطبيق تسيير', '3 000 دج / شهر', '36 000 دج'],
              ['متجر حسب الطلب', 'عرض سعر', 'حسب المشروع'],
            ],
            note: 'أسعار ديسمبر 2026. النطاق غير مشمول: احسب 3 000 دج سنويًا لنطاق ‎.com.',
          },
        },
        {
          h: 'هل وضعك قانوني للبيع؟',
          p: ['ينظّم القانون 18-05 المؤرخ في 10 ماي 2018 التجارة الإلكترونية. قبل الافتتاح تحقق من ثلاث نقاط لدى المركز الوطني للسجل التجاري CNRC:'],
          list: ['قيدك في السجل التجاري أو سجل الصناعة التقليدية والحرف.', 'إيداع اسم النطاق لدى المركز.', 'القواعد الخاصة بالاستضافة وامتداد الموقع. اسأل قبل شراء النطاق.'],
          after: ['نحن ننشئ المتاجر ولسنا رجال قانون. جواب المركز يسبق جوابنا.'],
        },
        {
          h: 'استمارة طلب من خمسة أسطر',
          p: [
            'كثير من الزبائن يدفعون عند الاستلام، فلا حاجة إلى إنشاء حساب. اطلب الاسم والهاتف والولاية والبلدية، والاختيار بين المنزل ونقطة الاستلام.',
            'أظهر المجموع مع التوصيل قبل زر الطلب. السعر الذي يتغير في النهاية يُبعد الزبون، أو يجعله يرفض الطرد.',
          ],
          image: { src: phones, alt: 'صفحة منتج ByLaFamille القديمة والجديدة على هاتفين', caption: 'ByLaFamille قبل وبعد: على اليمين يبقى السعر وزر الشراء ظاهرين.' },
        },
        {
          h: '58 أم 69 ولاية؟ راجع قائمتك',
          p: [
            'أصبحت الجزائر تضم 69 ولاية. ومن المنتظر أن تمارس الولايات الإحدى عشرة الجديدة، مثل بريكة وبوسعادة ومسعد، صلاحياتها كاملة ابتداءً من 1 جانفي 2027.',
            'افتح استمارة متجرك وابحث عنها. إن لم تجدها فاسأل شركة التوصيل عن التسمية التي تستعملها. لا يجب أن يخمّن زبون من بريكة إن كان عليه اختيار باتنة.',
          ],
        },
        {
          h: 'طرود مرفوضة أقل',
          p: ['الطرد المرفوض يكلّفك التوصيل والإرجاع. تساعدك عادات بسيطة:'],
          steps: ['اتصل قبل الإرسال وأكّد المقاس أو اللون.', 'أعطِ مدة توصيل تستطيع احترامها ولو كانت أطول.', 'أظهر المنتج كما هو مع أبعاده.', 'سجّل سبب كل رفض، وبعد شهر سترى ما يتكرر.'],
        },
        {
          h: 'صفحة المنتج هي التي تبيع',
          p: ['يصل الزبائن غالبًا من إنستغرام أو فيسبوك مباشرة إلى المنتج، فيجب أن تجيب هذه الصفحة وحدها عن كل شيء:'],
          list: ['عدة صور واضحة، إحداها مع شيء معروف لتقدير الحجم', 'السعر والمقاسات والمخزون', 'الضمان وما يحدث عند وجود عيب', 'مدة التوصيل وسعره', 'زر شراء ظاهر دائمًا'],
          image: { src: shopV2, alt: 'صفحة القلايات الهوائية في متجر ByLaFamille مع المرشّحات', caption: 'عندما يكبر الكتالوج تصبح المرشّحات مهمة بقدر الصور.' },
          after: ['جهّز الصور قبل الموقع: اقرأ [كيف تحضّر جلسة تصوير](/blog/photographie-professionnelle-entreprise).'],
        },
        {
          h: 'متى تكتفي بإنستغرام؟',
          p: [
            'إذا كنت تبيع ثلاثة منتجات وتصلك طلبيتان في الأسبوع فحساب منظّم يكفي. يصبح المتجر مفيدًا عندما تكرر الأجوبة نفسها طوال اليوم أو تضيع طلباتك بين الرسائل.',
            'للمقارنة مع موقع تعريفي اقرأ [سعر الموقع على ثلاث سنوات](/blog/prix-site-web-algerie).',
          ],
        },
      ],
      sources: [
        { label: 'وزارة التجارة: القانون 18-05 المتعلق بالتجارة الإلكترونية (بالفرنسية)', href: 'https://commerce.gov.dz/fr/reglementation/loi-n-deg-18-05' },
        { label: 'Algérie360: الجزائر تنتقل رسميًا إلى 69 ولاية (بالفرنسية)', href: 'https://www.algerie360.com/organisation-territoriale-lalgerie-passe-officiellement-a-69-wilayas/' },
      ],
      cta: 'شاهد عروض المواقع',
    },
  },
}
