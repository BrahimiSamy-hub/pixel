import type { Locale } from '@/i18n/routing'

/** The POS exists in French and Arabic: the English page shows the French screens and says so. */
export const posScreens = ['caisse', 'paiement', 'cuisine', 'tables', 'stock', 'rapports', 'dashboard'] as const
export type PosScreen = (typeof posScreens)[number]

export const posTour: Record<Locale, { title: string; lead: string; note: string; pick: string; tillAlt: string; ticketAlt: string; screens: Record<PosScreen, [label: string, text: string]> }> = {
  fr: {
    title: 'Les vrais écrans, pas une maquette.',
    lead: 'Voici la caisse telle que votre équipe l’utilisera, en français ou en arabe.',
    note: 'Restaurant et chiffres d’exemple.',
    pick: 'Choisir un écran',
    tillAlt: 'Écran de la caisse : burgers en photo, panier et bouton Encaisser',
    ticketAlt: 'Ticket de caisse imprimé par le logiciel',
    screens: {
      caisse: ['Caisse', 'Vos plats en photo, rangés par catégorie. On touche, le panier se remplit : à emporter, sur place ou en livraison.'],
      paiement: ['Paiement', 'Tapez le montant reçu : la monnaie à rendre s’affiche, puis le ticket s’imprime.'],
      cuisine: ['Cuisine', 'Chaque commande passe de « en attente » à « en préparation », puis « prête ». Après 15 minutes, elle devient rouge.'],
      tables: ['Tables', 'Libres, occupées ou réservées, avec le montant de chaque table. À activer si vous servez sur place.'],
      stock: ['Stock', 'Donnez la recette d’un plat : chaque vente retire les ingrédients. Une alerte vous prévient quand il en reste peu.'],
      rapports: ['Rapports', 'Chiffre d’affaires, marge et meilleures ventes, par jour ou par mois. Export en Excel, CSV ou PDF.'],
      dashboard: ['Tableau de bord', 'La journée en un coup d’œil, en thème clair ou sombre.'],
    },
  },
  en: {
    title: 'The real screens, not a mock-up.',
    lead: 'This is the POS your team will use. Its interface is in French or Arabic; the screens below are in French.',
    note: 'Sample restaurant and figures.',
    pick: 'Choose a screen',
    tillAlt: 'The till screen: burgers with photos, the cart and the checkout button',
    ticketAlt: 'Receipt printed by the software',
    screens: {
      caisse: ['Till', 'Your dishes with photos, sorted by category. Tap to fill the cart: takeaway, eat in or delivery.'],
      paiement: ['Payment', 'Type the amount received: the change appears, then the receipt prints.'],
      cuisine: ['Kitchen', 'Each order moves from waiting to in preparation, then ready. After 15 minutes it turns red.'],
      tables: ['Tables', 'Free, occupied or reserved, with the amount for each table. Turn it on if you serve on site.'],
      stock: ['Stock', 'Enter a dish’s recipe and each sale takes the ingredients out of stock. You get an alert when one runs low.'],
      rapports: ['Reports', 'Revenue, margin and best sellers, by day or by month. Export to Excel, CSV or PDF.'],
      dashboard: ['Dashboard', 'The day at a glance, in a light or dark theme.'],
    },
  },
  ar: {
    title: 'شاشات حقيقية، وليست تصميمًا.',
    lead: 'هذا هو النظام كما سيستعمله فريقك، بالعربية أو بالفرنسية.',
    note: 'المطعم والأرقام للمثال فقط.',
    pick: 'اختر شاشة',
    tillAlt: 'شاشة البيع: صور البرغر والسلة وزر الدفع',
    ticketAlt: 'تذكرة مطبوعة من البرنامج',
    screens: {
      caisse: ['البيع', 'أطباقك بالصور ومرتبة حسب الفئة. لمسة واحدة وتمتلئ السلة: سفري أو في المطعم أو توصيل.'],
      paiement: ['الدفع', 'أدخل المبلغ المستلم: يظهر الباقي ثم تُطبع التذكرة.'],
      cuisine: ['المطبخ', 'تنتقل كل طلبية من الانتظار إلى التحضير ثم جاهزة. وبعد 15 دقيقة تصبح حمراء.'],
      tables: ['الطاولات', 'شاغرة أو مشغولة أو محجوزة، مع مبلغ كل طاولة. فعّلها إذا كنت تخدم في المكان.'],
      stock: ['المخزون', 'أدخل وصفة الطبق، فتخصم كل عملية بيع مكوناته. ويصلك تنبيه عندما تقل الكمية.'],
      rapports: ['التقارير', 'المداخيل والهامش والأكثر مبيعًا، حسب اليوم أو الشهر. مع التصدير إلى Excel أو CSV أو PDF.'],
      dashboard: ['لوحة المتابعة', 'يومك في نظرة واحدة، بمظهر فاتح أو داكن.'],
    },
  },
}
