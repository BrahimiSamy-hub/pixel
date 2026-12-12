import type { StaticImageData } from 'next/image'
import type { Locale } from '@/i18n/routing'
import type { ServiceId } from '@/lib/studios'
import comfort from '@/assets/portfolio/landingPage/ComfortSpaceMockup.jpg'
import logo4 from '@/assets/portfolio/logo/logo4.jpg'
import redBox from '@/assets/portfolio/product/product1.jpg'
import elriadh from '@/assets/signs/elriadh.jpg'
import groom from '@/assets/portfolio/wedding/wedding3.jpg'

/**
 * Blog articles. Written for the questions clients ask before a quote; each one links to the
 * service (and landing page) it is about. Prices quoted are the ones on the service pages.
 */
export type PostSection = { h: string; p: string[]; list?: string[] }
export type PostCopy = { title: string; excerpt: string; sections: PostSection[]; cta: string }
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
