import can from '@/assets/portfolio/food/food5.jpg'
import burger from '@/assets/portfolio/food/food10.jpg'
import redBox from '@/assets/portfolio/product/product1.jpg'
import type { Post } from './types'

// "From" prices: Photo Lab offers on the site. Print sizes: pixels ÷ 300 × 2.54 cm.
export const photoEntreprise: Post = {
  slug: 'photographie-professionnelle-entreprise',
  category: 'photo',
  service: 'photo',
  date: '2026-11-26',
  updated: '2026-12-29',
  author: 'Ahmed Cheribet',
  image: redBox,
  href: '/photo-lab',
  copy: {
    fr: {
      title: 'Photo professionnelle pour votre entreprise : quand payer, et comment préparer',
      seoTitle: 'Photo professionnelle pour entreprise en Algérie',
      excerpt: 'Quand un téléphone suffit, quand il faut un studio, les tailles d’image utiles et la liste à préparer avant un shooting.',
      answer:
        'Chez Pixel, un shooting photo commence à 4 000 DA et une production vidéo à 30 000 DA. Payez un professionnel pour vos produits principaux, vos impressions et vos publicités. Pour montrer le quotidien en story, votre téléphone suffit.',
      sections: [
        {
          h: 'Téléphone ou photographe ?',
          p: ['Tout ne mérite pas un studio. Voici notre avis, usage par usage.'],
          table: {
            head: ['Vous voulez', 'Téléphone', 'Photographe'],
            rows: [
              ['Montrer la vie du magasin', 'Oui', 'Inutile'],
              ['Annoncer un arrivage', 'Oui', 'Inutile'],
              ['Photos de la boutique en ligne', 'Risqué', 'Oui'],
              ['Menu, affiche, emballage', 'Non', 'Oui'],
              ['Publicité payante', 'Risqué', 'Oui'],
            ],
          },
          after: ['Une photo de produit sert pendant des mois. Une story disparaît en 24 heures. Mettez le budget sur la première.'],
        },
        {
          h: 'Ce que la lumière change',
          p: [
            'La différence vient rarement de l’appareil. Elle vient de la lumière. Un objet brillant reflète toute la pièce ; un tissu rouge devient orange sous une ampoule jaune ; un plat perd son relief sous un néon.',
            'En studio, on place chaque source de lumière. Pour un produit brillant comme une canette, on choisit exactement où se trouve le reflet.',
          ],
          image: { src: can, alt: 'Canette de boisson énergisante Izem, éclairée en vert dans la fumée', caption: 'Izem : la lumière verte rappelle la canette, et la forme reste nette.' },
        },
        {
          h: 'Quelle taille d’image demander ?',
          p: ['Une photo parfaite sur Instagram peut être floue une fois imprimée. Demandez toujours les fichiers en haute définition, et pas seulement ceux reçus par WhatsApp, qui les réduit.'],
          table: {
            head: ['Usage', 'Taille en pixels'],
            rows: [
              ['Publication Instagram verticale', '1080 × 1350'],
              ['Story ou réel', '1080 × 1920'],
              ['Impression A4', '2480 × 3508'],
              ['Impression A3', '3508 × 4961'],
            ],
            note: 'Impression calculée à 300 points par pouce. À cette qualité, une image de 1080 pixels de large ne fait que 9 cm sur le papier.',
          },
        },
        {
          h: 'Préparez votre shooting en une heure',
          p: ['Une bonne préparation fait gagner plus de temps qu’un meilleur appareil.'],
          steps: [
            'Écrivez la liste des photos, pas celle des produits : « la boîte ouverte, vue du dessus ».',
            'Dites où chaque image servira. Un site aime l’horizontal, un réel veut du vertical.',
            'Choisissez les exemplaires sans défaut. Un pli ou une rayure se voit plus qu’en magasin.',
            'Nettoyez tout et apportez un chiffon : les traces de doigts reviennent.',
            'Envoyez trois photos que vous aimez et une que vous n’aimez pas.',
          ],
        },
        {
          h: 'Cas particulier : la nourriture',
          p: [
            'Un plat a quelques minutes de beauté. La salade retombe, le fromage durcit, la glace fond. Prévoyez deux assiettes identiques : une pour régler la lumière, l’autre pour la vraie photo.',
            'Et montrez la portion que vous servez vraiment. Un client déçu par la taille s’en souvient plus longtemps que d’une belle image.',
          ],
          image: { src: burger, alt: 'Burger de Riza Food avec des frites sur une planche en bois', caption: 'Riza Food : le fromage est encore fondant et la garniture se voit bien.' },
          after: ['Ces photos peuvent servir aussi dans un [menu QR code](/blog/menu-qr-code-restaurant-algerie).'],
        },
        {
          h: 'Combien ça coûte ?',
          p: [
            'Un shooting commence à 4 000 DA, une vidéo à 30 000 DA. Le devis dépend du nombre d’images, du lieu et de la durée. Nous travaillons dans nos studios d’Alger et de Batna, ou chez vous.',
            'Si vous vendez en ligne, prévoyez les photos avant le site. Notre guide sur [la boutique en ligne en Algérie](/blog/site-e-commerce-algerie-bonnes-pratiques) explique pourquoi.',
          ],
        },
      ],
      cta: 'Voir les offres photo',
    },
    en: {
      title: 'Business photography: when to pay for it and how to prepare',
      seoTitle: 'Business Photography in Algeria: a Practical Guide',
      excerpt: 'When a phone is enough, when you need a studio, which image sizes to ask for and what to prepare before a shoot.',
      answer:
        'At Pixel, a photo shoot starts at 4,000 DA and a video at 30,000 DA. Pay a professional for your main products, print and advertising. For daily life in a story, your phone is enough.',
      sections: [
        {
          h: 'Phone or photographer?',
          p: ['Not everything deserves a studio. Here is our advice for each use.'],
          table: {
            head: ['You want', 'Phone', 'Photographer'],
            rows: [
              ['To show daily life in the shop', 'Yes', 'Not needed'],
              ['To announce new stock', 'Yes', 'Not needed'],
              ['Photos for an online shop', 'Risky', 'Yes'],
              ['A menu, poster or packaging', 'No', 'Yes'],
              ['Paid advertising', 'Risky', 'Yes'],
            ],
          },
          after: ['A product photo works for months. A story is gone in 24 hours. Spend on the first.'],
        },
        {
          h: 'What light changes',
          p: [
            'The difference rarely comes from the camera. It comes from the light. A shiny object reflects the whole room, red fabric turns orange under a yellow bulb and food looks flat under a strip light.',
            'In a studio, every light has its place. For something glossy like a can, we decide exactly where the reflection falls.',
          ],
          image: { src: can, alt: 'Izem energy drink can lit in green, surrounded by smoke', caption: 'Izem: the green light echoes the can and its outline stays crisp.' },
        },
        {
          h: 'Which image size should you ask for?',
          p: ['A photo that is perfect on Instagram can look blurry in print. Ask for the high-definition files, not only the ones sent on WhatsApp, which shrinks them.'],
          table: {
            head: ['Use', 'Size in pixels'],
            rows: [
              ['Vertical Instagram post', '1080 × 1350'],
              ['Story or reel', '1080 × 1920'],
              ['A4 print', '2480 × 3508'],
              ['A3 print', '3508 × 4961'],
            ],
            note: 'Print sizes are for 300 dots per inch. At that quality, an image 1080 pixels wide covers only 9 cm of paper.',
          },
        },
        {
          h: 'Prepare your shoot in an hour',
          p: ['Good preparation saves more time than a better camera.'],
          steps: [
            'List the photos, not the products: “the open box, from above”.',
            'Say where each one will be used. Websites like horizontal, reels need vertical.',
            'Pick flawless samples. A crease or scratch shows more than it does in the shop.',
            'Clean everything and bring a cloth: fingerprints come back.',
            'Send three photos you like and one you don’t.',
          ],
        },
        {
          h: 'A special case: food',
          p: [
            'A dish looks its best for a few minutes. Salad drops, cheese hardens, ice cream melts. Plan two identical plates: one to set the light and one for the real picture.',
            'Show the portion you actually serve, too. People remember a disappointing plate longer than a lovely photo.',
          ],
          image: { src: burger, alt: 'Riza Food burger with fries on a wooden board', caption: 'Riza Food: the cheese is still soft and you can see what is inside.' },
          after: ['The same photos can go into a [QR code menu](/blog/menu-qr-code-restaurant-algerie).'],
        },
        {
          h: 'What does it cost?',
          p: [
            'A shoot starts at 4,000 DA and a video at 30,000 DA. The quote depends on the number of images, the place and the time needed. We work in our studios in Algiers and Batna, or at your place.',
            'Selling online? Plan the photos before the website. Our guide to [online shops in Algeria](/blog/site-e-commerce-algerie-bonnes-pratiques) explains why.',
          ],
        },
      ],
      cta: 'See photo and video offers',
    },
    ar: {
      title: 'التصوير الاحترافي لمؤسستك: متى تدفع وكيف تستعد؟',
      seoTitle: 'التصوير الاحترافي للمؤسسات في الجزائر: دليل عملي',
      excerpt: 'متى يكفي الهاتف ومتى تحتاج إلى استوديو، ومقاسات الصور المفيدة، وما تحضّره قبل جلسة التصوير.',
      answer:
        'تبدأ جلسة التصوير عند Pixel من 4 000 دج وإنتاج الفيديو من 30 000 دج. ادفع لمحترف من أجل منتجاتك الأساسية والمطبوعات والإعلانات. أما يوميات المحل في الستوري فهاتفك يكفي.',
      sections: [
        {
          h: 'هاتف أم مصوّر؟',
          p: ['ليس كل شيء يستحق استوديو. هذا رأينا حسب كل استعمال.'],
          table: {
            head: ['ما تريده', 'الهاتف', 'المصوّر'],
            rows: [
              ['إظهار يوميات المحل', 'نعم', 'لا حاجة'],
              ['الإعلان عن سلعة جديدة', 'نعم', 'لا حاجة'],
              ['صور متجر إلكتروني', 'مخاطرة', 'نعم'],
              ['قائمة أو ملصق أو تغليف', 'لا', 'نعم'],
              ['إعلان مدفوع', 'مخاطرة', 'نعم'],
            ],
          },
          after: ['صورة المنتج تخدمك أشهرًا، والستوري تختفي بعد 24 ساعة. ضع ميزانيتك في الأولى.'],
        },
        {
          h: 'ما الذي يغيّره الضوء؟',
          p: [
            'نادرًا ما يأتي الفرق من آلة التصوير، بل من الضوء. الشيء اللامع يعكس الغرفة كلها، والقماش الأحمر يصبح برتقاليًا تحت مصباح أصفر، والطبق يفقد عمقه تحت النيون.',
            'في الاستوديو لكل ضوء مكانه. ومع منتج لامع مثل علبة مشروب نختار بدقة أين يظهر الانعكاس.',
          ],
          image: { src: can, alt: 'علبة مشروب الطاقة Izem بإضاءة خضراء وسط الدخان', caption: 'Izem: الضوء الأخضر يذكّر بلون العلبة وحدودها تبقى واضحة.' },
        },
        {
          h: 'أي مقاس تطلب؟',
          p: ['الصورة الممتازة على إنستغرام قد تظهر ضبابية عند الطباعة. اطلب الملفات بالدقة العالية، لا نسخ واتساب التي تصغّر حجمها.'],
          table: {
            head: ['الاستعمال', 'المقاس بالبكسل'],
            rows: [
              ['منشور إنستغرام عمودي', '1080 × 1350'],
              ['ستوري أو ريلز', '1080 × 1920'],
              ['طباعة A4', '2480 × 3508'],
              ['طباعة A3', '3508 × 4961'],
            ],
            note: 'مقاسات الطباعة محسوبة بدقة 300 نقطة في البوصة. بهذه الجودة لا تغطي صورة عرضها 1080 بكسل سوى 9 سم من الورق.',
          },
        },
        {
          h: 'حضّر جلستك في ساعة',
          p: ['التحضير الجيد يوفّر وقتًا أكثر من آلة تصوير أفضل.'],
          steps: ['اكتب قائمة الصور لا قائمة المنتجات: «العلبة مفتوحة من الأعلى».', 'حدّد أين ستُستعمل كل صورة. الموقع يناسبه الأفقي والريلز يحتاج إلى العمودي.', 'اختر قطعًا دون عيوب، فالخدش يظهر في الصورة أكثر من المحل.', 'نظّف كل شيء وأحضر قطعة قماش، فآثار الأصابع تعود.', 'أرسل ثلاث صور تعجبك وواحدة لا تعجبك.'],
        },
        {
          h: 'حالة خاصة: الطعام',
          p: [
            'يبقى الطبق جميلًا بضع دقائق فقط: السلطة تذبل والجبن يتصلّب والمثلجات تذوب. حضّر طبقين متطابقين، واحدًا لضبط الضوء والآخر للصورة.',
            'وأظهر الكمية التي تقدمها فعلًا. خيبة الزبون تبقى في ذاكرته أكثر من صورة جميلة.',
          ],
          image: { src: burger, alt: 'برغر Riza Food مع البطاطا على لوح خشبي', caption: 'Riza Food: الجبن ما زال طريًا والمكوّنات واضحة.' },
          after: ['يمكن استعمال الصور نفسها في [قائمة برمز QR](/blog/menu-qr-code-restaurant-algerie).'],
        },
        {
          h: 'كم تكلّف؟',
          p: [
            'تبدأ الجلسة من 4 000 دج والفيديو من 30 000 دج. يتوقف السعر على عدد الصور والمكان والمدة. نعمل في استوديوهاتنا بالعاصمة وباتنة أو عندك.',
            'تبيع عبر الإنترنت؟ جهّز الصور قبل الموقع. يشرح دليلنا عن [المتجر الإلكتروني في الجزائر](/blog/site-e-commerce-algerie-bonnes-pratiques) السبب.',
          ],
        },
      ],
      cta: 'شاهد عروض التصوير والفيديو',
    },
  },
}
