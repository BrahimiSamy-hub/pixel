import caisseAr from '@/assets/solutions/pos/caisse-ar.webp'
import caisseFr from '@/assets/solutions/pos/caisse-fr.webp'
import cuisineAr from '@/assets/solutions/pos/cuisine-ar.webp'
import cuisineFr from '@/assets/solutions/pos/cuisine-fr.webp'
import posCover from '@/assets/solutions/pos-cover.jpg'
import type { Post } from './types'

// Price: src/shared/catalog/dev.ts (id "pos"). Features: src/data/solutions.ts. Food businesses only.
export const caissePos: Post = {
  slug: 'choisir-caisse-pos-algerie',
  category: 'web',
  service: 'dev',
  date: '2026-12-23',
  updated: '2026-12-29',
  author: 'Abdelali Bougherara',
  image: posCover,
  href: '/caisse-pos',
  copy: {
    fr: {
      title: 'Caisse POS pour restaurant en Algérie : comment choisir, et à quel prix',
      seoTitle: 'Caisse POS restaurant en Algérie : prix et choix',
      excerpt: 'Internet qui coupe, cuisine débordée, marge inconnue : les tests à faire avant d’acheter une caisse, avec notre prix en dinars.',
      answer:
        'Une bonne caisse de restaurant encaisse sans internet, envoie la commande en cuisine et vous montre votre marge. Chez Pixel, elle coûte 35 000 DA, installation et formation comprises, payables en trois fois. L’ordinateur et l’imprimante se comptent à part.',
      sections: [
        {
          h: 'Combien coûte une caisse POS pour restaurant ?',
          p: ['Notre logiciel coûte 35 000 DA. Le prix comprend l’installation sur place et la prise en main avec votre équipe. Le paiement se fait en trois fois :'],
          table: {
            head: ['Étape', 'Part', 'Montant'],
            rows: [
              ['Premier paiement', '20 %', '7 000 DA'],
              ['Deuxième paiement', '30 %', '10 500 DA'],
              ['Dernier paiement', '50 %', '17 500 DA'],
            ],
            note: 'Prix de décembre 2026, matériel non compris.',
          },
          after: ['Pour le matériel, il faut un ordinateur sous Windows 10 ou 11, tactile de préférence, et une imprimante ticket. Si vous en avez déjà, faites vérifier avant de racheter.'],
        },
        {
          h: 'Premier test : débranchez internet',
          p: [
            'Pendant la démonstration, demandez à couper la connexion, puis passez une commande et imprimez le ticket. Si le logiciel se bloque, il se bloquera aussi un vendredi soir.',
            'Une caisse qui enregistre tout sur votre ordinateur continue à vendre. Il lui faut alors une sauvegarde sérieuse. La nôtre fait une copie toutes les deux heures quand elle est ouverte, et une autre sur clé USB si vous le voulez.',
          ],
        },
        {
          h: 'Deuxième test : une vraie commande compliquée',
          p: ['Ne vous contentez pas d’un café à encaisser. Apportez une commande de votre restaurant et chronométrez-la :'],
          steps: [
            'Deux pizzas de tailles différentes, une à la sauce rouge et une à la blanche.',
            'Un supplément sur l’une des deux, et une boisson.',
            'Une remise sur un seul plat, pas sur toute la commande.',
            'Le client change d’avis et retire la boisson.',
            'Il paie 2 000 DA : la caisse doit afficher la monnaie à rendre.',
          ],
          image: { src: caisseFr, alt: 'Écran de vente de la Caisse Pixel avec les plats en photo et la commande à droite', caption: 'L’écran de vente : les plats en photo, la commande en cours sur le côté. Données d’exemple.' },
        },
        {
          h: 'La cuisine doit voir seulement ce qu’elle prépare',
          p: [
            'Un ticket cuisine n’est pas une copie du ticket client. Les prix et les boissons gênent le cuisinier. Il a besoin du plat, de la taille, des suppléments et du numéro de commande.',
            'Avec un écran en cuisine, la commande passe d’« en attente » à « en préparation », puis à « prête ». Personne n’a besoin de crier.',
          ],
          image: { src: cuisineFr, alt: 'Écran cuisine avec les commandes en attente, en préparation et prêtes', caption: 'L’écran cuisine, en trois colonnes. Données d’exemple.' },
        },
        {
          h: 'La question du patron : combien il me reste ?',
          p: [
            'Le chiffre d’affaires ne dit pas si vous gagnez de l’argent. Prenons un exemple : un burger vendu 400 DA dont les ingrédients coûtent 220 DA laisse 180 DA. S’il se vend 50 fois, cela fait 9 000 DA avant le loyer et les salaires.',
            'Une caisse de restaurant fait ce calcul si vous saisissez vos prix d’achat et vos recettes. Elle baisse aussi le stock à chaque vente et vous prévient quand un produit va manquer.',
          ],
        },
        {
          h: 'Qui peut annuler une vente ?',
          p: ['Demandez à voir les droits de chaque personne. Chez nous, chacun a son code PIN : le caissier vend, les rapports et les annulations restent au patron, et un journal garde la trace des actions.'],
        },
        {
          h: 'Quand notre caisse n’est pas la bonne',
          p: ['Elle est faite pour les restaurants, fast-foods, pizzerias et cafés. Parlez-nous d’abord de votre besoin si :'],
          list: [
            'vous tenez une supérette ou une boutique : il faut une version adaptée, sur devis',
            'vous voulez relier plusieurs caisses ou plusieurs adresses',
            'vous voulez des tickets en arabe : l’interface existe en arabe, mais les tickets s’impriment en français',
          ],
          after: ['Votre carte change souvent ? Pensez aussi au [menu QR code](/blog/menu-qr-code-restaurant-algerie). Et pour voir la caisse en images, ouvrez [notre projet Caisse POS](/portfolio/dev/caisse-pos).'],
        },
      ],
      cta: 'Voir la caisse POS',
    },
    en: {
      title: 'Restaurant POS in Algeria: how to choose one, and what it costs',
      seoTitle: 'Restaurant POS in Algeria: Price and How to Choose',
      excerpt: 'Internet cuts, a flooded kitchen, an unknown margin: what to test before buying a till, with our price in dinars.',
      answer:
        'A good restaurant till sells without internet, sends orders to the kitchen and shows your margin. Ours costs 35,000 DA with on-site installation and training, paid in three parts. The computer and printer are extra.',
      sections: [
        {
          h: 'What does a restaurant POS cost?',
          p: ['Our software costs 35,000 DA. That includes installing it at your place and showing your team how to use it. You pay in three parts:'],
          table: {
            head: ['Step', 'Share', 'Amount'],
            rows: [
              ['First payment', '20%', '7,000 DA'],
              ['Second payment', '30%', '10,500 DA'],
              ['Final payment', '50%', '17,500 DA'],
            ],
            note: 'December 2026 price, hardware not included.',
          },
          after: ['You need a Windows 10 or 11 computer, ideally with a touch screen, and a receipt printer. If you already own them, have them checked before buying new ones.'],
        },
        {
          h: 'First test: unplug the internet',
          p: [
            'During the demo, ask to cut the connection, then take an order and print the receipt. If the software freezes, it will freeze on a Friday night too.',
            'A till that stores everything on your computer keeps selling, but it needs proper backups. Ours makes a copy every two hours while it is open, plus one on a USB stick if you want it.',
          ],
        },
        {
          h: 'Second test: a difficult order',
          p: ['Ringing up one coffee proves nothing. Bring a real order from your restaurant and time it:'],
          steps: [
            'Two pizzas in different sizes, one with red sauce and one with white.',
            'An extra on one of them, and a drink.',
            'A discount on one dish, not on the whole order.',
            'The customer changes their mind and drops the drink.',
            'They pay with 2,000 DA: the till should show the change.',
          ],
          image: { src: caisseFr, alt: 'Pixel POS sales screen with dish photos and the current order on the right', caption: 'The sales screen, shown in French: dishes as photos, the order beside them. Sample data.' },
        },
        {
          h: 'The kitchen should only see what it cooks',
          p: [
            'A kitchen ticket is not a copy of the receipt. Prices and drinks get in the cook’s way. They need the dish, the size, the extras and the order number.',
            'With a kitchen screen, each order moves from waiting to cooking to ready. Nobody has to shout.',
          ],
          image: { src: cuisineFr, alt: 'Kitchen screen with orders waiting, being prepared and ready', caption: 'The kitchen screen in three columns, shown in French. Sample data.' },
        },
        {
          h: 'The owner’s question: how much is left?',
          p: [
            'Sales alone don’t tell you whether you are making money. For example, a burger sold at 400 DA with 220 DA of ingredients leaves 180 DA. Sell 50 and that is 9,000 DA before rent and wages.',
            'A restaurant POS does this for you once you enter purchase prices and recipes. It also takes ingredients out of stock with each sale and warns you when something is running low.',
          ],
        },
        {
          h: 'Who is allowed to cancel a sale?',
          p: ['Ask to see what each person can do. With ours, everyone has a PIN: cashiers sell, reports and cancellations stay with the owner, and a log keeps track of actions.'],
        },
        {
          h: 'When our POS is not the right one',
          p: ['It is made for restaurants, fast food, pizzerias and cafés. Talk to us first if:'],
          list: ['you run a grocery or a shop: you need an adapted version, on quote', 'you want to link several tills or several locations', 'you need Arabic receipts: the screens work in Arabic, but receipts print in French'],
          after: ['Does your menu change often? Look at [QR code menus](/blog/menu-qr-code-restaurant-algerie) too. To see the POS in pictures, open [our POS project](/portfolio/dev/caisse-pos).'],
        },
      ],
      cta: 'See the POS',
    },
    ar: {
      title: 'نظام كاشير للمطاعم في الجزائر: كيف تختاره وكم يكلّف؟',
      seoTitle: 'كاشير POS للمطاعم في الجزائر: السعر وطريقة الاختيار',
      excerpt: 'انقطاع الإنترنت، ضغط المطبخ، ربح غير معروف: اختبارات تجريها قبل شراء الكاشير، مع سعرنا بالدينار.',
      answer:
        'الكاشير الجيد للمطعم يبيع دون إنترنت ويرسل الطلب إلى المطبخ ويُظهر هامش ربحك. سعره عند Pixel هو 35 000 دج شاملًا التركيب والتدريب، ويُدفع على ثلاث مراحل. الحاسوب والطابعة يُحسبان على حدة.',
      sections: [
        {
          h: 'كم يكلّف نظام كاشير لمطعم؟',
          p: ['سعر برنامجنا 35 000 دج، ويشمل التركيب في محلك وتدريب فريقك على استعماله. ويكون الدفع على ثلاث مراحل:'],
          table: {
            head: ['المرحلة', 'النسبة', 'المبلغ'],
            rows: [
              ['الدفعة الأولى', '20%', '7 000 دج'],
              ['الدفعة الثانية', '30%', '10 500 دج'],
              ['الدفعة الأخيرة', '50%', '17 500 دج'],
            ],
            note: 'سعر ديسمبر 2026 دون العتاد.',
          },
          after: ['تحتاج إلى حاسوب بنظام Windows 10 أو 11، ويُفضّل أن تكون شاشته لمسية، وإلى طابعة تذاكر. إن كنت تملكهما فاطلب فحصهما قبل شراء جديد.'],
        },
        {
          h: 'الاختبار الأول: اقطع الإنترنت',
          p: [
            'أثناء العرض، اطلب قطع الاتصال ثم سجّل طلبًا واطبع التذكرة. إذا توقف البرنامج أمامك فسيتوقف أيضًا في سهرة مزدحمة.',
            'الكاشير الذي يحفظ كل شيء على حاسوبك يواصل البيع، لكنه يحتاج إلى نسخ احتياطي جدّي. برنامجنا ينشئ نسخة كل ساعتين ما دام مفتوحًا، ونسخة أخرى على مفتاح USB إن أردت.',
          ],
        },
        {
          h: 'الاختبار الثاني: طلب صعب من مطعمك',
          p: ['بيع فنجان قهوة لا يثبت شيئًا. أحضر طلبًا حقيقيًا واحسب الوقت:'],
          steps: [
            'بيتزا كبيرة وأخرى صغيرة، واحدة بالصلصة الحمراء وواحدة بالبيضاء.',
            'إضافة على إحداهما ومشروب.',
            'تخفيض على طبق واحد لا على الطلب كله.',
            'يغيّر الزبون رأيه ويلغي المشروب.',
            'يدفع 2 000 دج، ويجب أن يُظهر الكاشير الباقي.',
          ],
          image: { src: caisseAr, alt: 'شاشة البيع في كاشير Pixel بصور الأطباق والطلب الحالي', caption: 'شاشة البيع بالعربية: الأطباق بالصور والطلب على الجانب. بيانات للتوضيح.' },
        },
        {
          h: 'المطبخ يرى ما يحضّره فقط',
          p: [
            'تذكرة المطبخ ليست نسخة من تذكرة الزبون. الأسعار والمشروبات تشوّش على الطباخ، فهو يحتاج إلى الطبق والحجم والإضافات ورقم الطلب.',
            'مع شاشة في المطبخ ينتقل الطلب من الانتظار إلى التحضير ثم إلى جاهز، دون صراخ.',
          ],
          image: { src: cuisineAr, alt: 'شاشة المطبخ بالطلبات في الانتظار وقيد التحضير والجاهزة', caption: 'شاشة المطبخ في ثلاثة أعمدة. بيانات للتوضيح.' },
        },
        {
          h: 'سؤال صاحب المحل: كم بقي لي؟',
          p: [
            'رقم المبيعات لا يخبرك إن كنت تربح. مثال: برغر يُباع بـ400 دج ومكوّناته بـ220 دج يترك 180 دج. إذا بعت 50 حبة فذلك 9 000 دج قبل الكراء والأجور.',
            'يقوم كاشير المطعم بهذا الحساب بعد إدخال أسعار الشراء والوصفات. كما ينقص المخزون مع كل عملية بيع وينبّهك قبل نفاد المنتج.',
          ],
        },
        {
          h: 'من يستطيع إلغاء عملية بيع؟',
          p: ['اطلب رؤية صلاحيات كل شخص. في نظامنا لكل واحد رمز PIN: الكاشير يبيع، والتقارير والإلغاءات تبقى لصاحب المحل، وسجلّ يحفظ العمليات.'],
        },
        {
          h: 'متى لا يناسبك نظامنا؟',
          p: ['هو مصمّم للمطاعم والوجبات السريعة والبيتزا والمقاهي. تحدّث معنا أولًا إذا:'],
          list: ['كان لديك محل مواد غذائية أو متجر، فهذا يحتاج إلى نسخة خاصة حسب الطلب', 'أردت ربط عدة صناديق أو عدة فروع', 'أردت تذاكر بالعربية: الواجهة متوفرة بالعربية لكن التذاكر تُطبع بالفرنسية'],
          after: ['هل تتغير قائمتك كثيرًا؟ اطّلع أيضًا على [القائمة برمز QR](/blog/menu-qr-code-restaurant-algerie). ولرؤية الكاشير بالصور افتح [مشروع الكاشير](/portfolio/dev/caisse-pos).'],
        },
      ],
      cta: 'شاهد نظام الكاشير',
    },
  },
}
