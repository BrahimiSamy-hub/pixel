import hand from '@/assets/projects/menus/la-scene/hand.webp'
import table from '@/assets/projects/menus/speedy-food/table.webp'
import menusCover from '@/assets/solutions/menus-cover.jpg'
import type { Post } from './types'

// Printed menu prices: src/shared/catalog/creative.ts (menus). The digital menu is on quote.
export const menuQr: Post = {
  slug: 'menu-qr-code-restaurant-algerie',
  category: 'web',
  service: 'dev',
  date: '2026-12-23',
  updated: '2026-12-29',
  author: 'Abdelali Bougherara',
  image: menusCover,
  href: '/menu-digital',
  copy: {
    fr: {
      title: 'Menu QR code pour restaurant : ce que onze menus réels nous ont appris',
      seoTitle: 'Menu QR code restaurant en Algérie : le guide',
      excerpt: 'PDF, photo ou vraie page ? Ce que nous avons retenu de onze menus créés en Algérie, avec la taille des QR codes et le coût du papier.',
      answer:
        'Un bon menu QR code ouvre une page web lisible sans zoomer, pas un PDF. Le client scanne avec l’appareil photo, sans application. Vous changez un prix en ligne et le QR code imprimé reste le même. Gardez toujours quelques cartes papier.',
      sections: [
        {
          h: 'PDF, photo ou page web ?',
          p: ['Le QR code n’est qu’une porte. Tout dépend de ce qui se trouve derrière.'],
          table: {
            head: ['', 'PDF ou photo', 'Page web'],
            rows: [
              ['Lire sur un téléphone', 'Il faut zoomer', 'Texte à la bonne taille'],
              ['Changer un prix', 'Refaire le fichier', 'Corriger une ligne'],
              ['Trois langues', 'Trois fichiers', 'Un bouton'],
              ['Mise en ligne', 'Quelques minutes', 'Un vrai travail'],
            ],
            note: 'Un PDF dépanne pour une soirée ou un menu unique. Au quotidien, il fatigue vos clients.',
          },
        },
        {
          h: 'Ce que nous ont appris onze menus',
          p: ['Nous avons créé des menus pour des fast-foods, des cafés, des pâtisseries et des restaurants. Ces choix sont revenus à chaque fois :'],
          list: [
            'Les catégories restent visibles en haut de l’écran. Sans cela, il faut tout faire défiler pour trouver les desserts.',
            'Les tailles et leurs prix sont sur la même ligne. « L 700, XL 900 » évite une question au serveur.',
            'Il n’y a pas de barre de recherche. Avec de bonnes catégories, elle prend de la place pour rien.',
            'Un plat sans photo peut rester beau. Une illustration ou une belle typographie vaut mieux qu’une image floue.',
            'Chaque lieu garde son ambiance : rideau de théâtre pour La Scène, tableau noir pour Speedy Food.',
          ],
          image: { src: hand, alt: 'Menu digital du restaurant La Scène ouvert sur un téléphone, à table', caption: 'La Scène : le menu s’ouvre comme un rideau de théâtre.' },
          after: ['Vous pouvez ouvrir les menus depuis [notre portfolio](/portfolio/dev) et les essayer sur votre téléphone.'],
        },
        {
          h: 'Quelle taille pour le QR code ?',
          p: ['La règle pratique : divisez la distance de lecture par dix.'],
          table: {
            head: ['Emplacement', 'Distance', 'Côté minimum'],
            rows: [
              ['Table', '30 cm', '3 cm'],
              ['Comptoir', '50 cm', '5 cm'],
              ['Vitrine', '1,5 m', '15 cm'],
            ],
            note: 'Laissez une marge claire autour du code. Si vous mettez un logo au centre, testez avec plusieurs téléphones.',
          },
          after: ['Imprimez-en un seul, posez-le à sa vraie place et essayez-le le soir, avec l’éclairage de la salle. Un plastique brillant sous une lampe suffit à bloquer la lecture.'],
          image: { src: table, alt: 'QR code de table de Speedy Food posé près d’un repas', caption: 'Un QR code par table, numéroté, aux couleurs de Speedy Food.' },
        },
        {
          h: 'Combien coûte le papier, à côté ?',
          p: [
            'Chez nous, un menu A4 recto-verso plastifié coûte 350 DA pièce. Vingt menus reviennent à 7 000 DA. Si vos prix changent trois fois dans l’année, vous payez 21 000 DA d’impression, sans compter la mise en page.',
            'Le menu digital, lui, est sur devis : le prix dépend du nombre de plats, des photos et des supports à imprimer. Demandez les deux chiffres et comparez sur un an, pas sur un mois.',
          ],
        },
        {
          h: 'Les pièges à éviter',
          p: [],
          list: [
            'Un QR code gratuit qui expire ou qui affiche de la publicité. Vérifiez qui possède l’adresse.',
            'Un réseau trop faible au fond de la salle. Testez depuis la dernière table.',
            'Un prix en ligne différent de celui de la caisse.',
            'Aucune carte papier pour les clients sans téléphone ou qui n’aiment pas scanner.',
          ],
        },
        {
          h: 'Ce que notre menu ne fait pas',
          p: [
            'Le client consulte, mais ne commande pas depuis la page. La commande passe toujours par votre équipe. Si vous voulez la commande à table, dites-le dès le départ : c’est un autre projet.',
            'Pour la prise de commande et la cuisine, voyez plutôt [comment choisir une caisse POS](/blog/choisir-caisse-pos-algerie).',
          ],
        },
      ],
      cta: 'Voir le menu digital',
    },
    en: {
      title: 'QR code menus for restaurants: what eleven real ones taught us',
      seoTitle: 'QR Code Menus in Algeria: a Practical Guide',
      excerpt: 'PDF, photo or real page? What we learned from eleven menus made in Algeria, with QR code sizes and the cost of paper.',
      answer:
        'A good QR code menu opens a web page you can read without zooming, not a PDF. Customers scan it with their camera, no app needed. You change a price online and the printed code stays the same. Always keep a few paper menus.',
      sections: [
        {
          h: 'PDF, photo or web page?',
          p: ['The QR code is only a door. What matters is what is behind it.'],
          table: {
            head: ['', 'PDF or photo', 'Web page'],
            rows: [
              ['Reading on a phone', 'People have to zoom', 'Text at the right size'],
              ['Changing a price', 'Redo the file', 'Edit one line'],
              ['Three languages', 'Three files', 'One button'],
              ['Getting online', 'A few minutes', 'Real work'],
            ],
            note: 'A PDF is fine for one evening or a set menu. Day after day, it wears customers out.',
          },
        },
        {
          h: 'What eleven menus taught us',
          p: ['We have built menus for fast food places, cafés, pastry shops and restaurants. The same choices kept coming back:'],
          list: [
            'Categories stay visible at the top. Otherwise people scroll through everything to find dessert.',
            'Sizes and prices share a line. “L 700, XL 900” saves the waiter a question.',
            'There is no search bar. With clear categories, it takes up space for nothing.',
            'A dish without a photo can still look good. A drawing or fine lettering beats a blurry picture.',
            'Each place keeps its own mood: a theatre curtain for La Scène, a chalkboard for Speedy Food.',
          ],
          image: { src: hand, alt: 'The La Scène restaurant menu open on a phone at the table', caption: 'La Scène: the menu opens like a theatre curtain.' },
          after: ['Open the menus from [our portfolio](/portfolio/dev) and try them on your own phone.'],
        },
        {
          h: 'How big should the QR code be?',
          p: ['A handy rule: divide the scanning distance by ten.'],
          table: {
            head: ['Where', 'Distance', 'Minimum side'],
            rows: [
              ['Table', '30 cm', '3 cm'],
              ['Counter', '50 cm', '5 cm'],
              ['Window', '1.5 m', '15 cm'],
            ],
            note: 'Leave a light margin around the code. If you put a logo in the middle, test it with several phones.',
          },
          after: ['Print just one, put it in its real place and try it in the evening, under the room’s lighting. Shiny plastic below a lamp is enough to block a scan.'],
          image: { src: table, alt: 'Speedy Food table QR code next to a meal', caption: 'One numbered QR code per table, in Speedy Food’s colours.' },
        },
        {
          h: 'And what does paper cost?',
          p: [
            'With us, a laminated double-sided A4 menu costs 350 DA. Twenty come to 7,000 DA. Change your prices three times a year and you spend 21,000 DA on printing, before any layout work.',
            'The digital menu is priced on quote: it depends on the number of dishes, the photos and what needs printing. Ask for both figures and compare them over a year, not a month.',
          ],
        },
        {
          h: 'Traps to avoid',
          p: [],
          list: [
            'A free QR code that expires or shows adverts. Check who owns the address.',
            'A weak signal at the back of the room. Test from the last table.',
            'An online price that differs from the till.',
            'No paper menu for people without a phone, or who dislike scanning.',
          ],
        },
        {
          h: 'What our menu does not do',
          p: [
            'Customers read it but don’t order from it. Orders still go through your team. If you want ordering at the table, say so from the start: it is a different project.',
            'For taking orders and running the kitchen, read [how to choose a restaurant POS](/blog/choisir-caisse-pos-algerie).',
          ],
        },
      ],
      cta: 'See the digital menu',
    },
    ar: {
      title: 'قائمة QR للمطاعم: ماذا تعلّمنا من إحدى عشرة قائمة حقيقية؟',
      seoTitle: 'قائمة QR للمطاعم في الجزائر: دليل عملي',
      excerpt: 'ملف PDF أم صورة أم صفحة حقيقية؟ ما تعلّمناه من إحدى عشرة قائمة أنجزناها في الجزائر، مع مقاسات الرموز وتكلفة الورق.',
      answer:
        'القائمة الجيدة برمز QR تفتح صفحة ويب تُقرأ دون تكبير، لا ملف PDF. يمسح الزبون الرمز بالكاميرا دون تطبيق. تغيّر السعر على الإنترنت ويبقى الرمز المطبوع نفسه. واحتفظ دائمًا ببعض القوائم الورقية.',
      sections: [
        {
          h: 'ملف PDF أم صورة أم صفحة ويب؟',
          p: ['الرمز مجرد باب، والمهم هو ما خلفه.'],
          table: {
            head: ['', 'PDF أو صورة', 'صفحة ويب'],
            rows: [
              ['القراءة على الهاتف', 'تحتاج إلى تكبير', 'نص بالحجم المناسب'],
              ['تغيير سعر', 'إعادة الملف', 'تعديل سطر واحد'],
              ['ثلاث لغات', 'ثلاثة ملفات', 'زر واحد'],
              ['النشر', 'بضع دقائق', 'عمل حقيقي'],
            ],
            note: 'ملف PDF يكفي لسهرة واحدة أو قائمة ثابتة، لكنه يُتعب الزبائن في الاستعمال اليومي.',
          },
        },
        {
          h: 'ماذا تعلّمنا من إحدى عشرة قائمة؟',
          p: ['أنجزنا قوائم لمطاعم سريعة ومقاهٍ ومحلات حلويات ومطاعم. تكررت الاختيارات نفسها:'],
          list: [
            'تبقى الأقسام ظاهرة أعلى الشاشة، وإلا مرّر الزبون القائمة كلها ليجد التحلية.',
            'الأحجام وأسعارها في سطر واحد: «L 700، XL 900» توفّر سؤالًا على النادل.',
            'لا يوجد شريط بحث. مع أقسام واضحة يأخذ مساحة بلا فائدة.',
            'الطبق دون صورة قد يبقى جميلًا. رسم أو خط أنيق أفضل من صورة غير واضحة.',
            'لكل محل أجواؤه: ستار مسرح لمطعم La Scène وسبورة سوداء لـSpeedy Food.',
          ],
          image: { src: hand, alt: 'قائمة مطعم La Scène مفتوحة على هاتف فوق الطاولة', caption: 'La Scène: تنفتح القائمة مثل ستار المسرح.' },
          after: ['افتح القوائم من [معرض أعمالنا](/portfolio/dev) وجرّبها على هاتفك.'],
        },
        {
          h: 'ما الحجم المناسب لرمز QR؟',
          p: ['قاعدة عملية: اقسم مسافة القراءة على عشرة.'],
          table: {
            head: ['المكان', 'المسافة', 'أصغر ضلع'],
            rows: [
              ['الطاولة', '30 سم', '3 سم'],
              ['الكونتوار', '50 سم', '5 سم'],
              ['الواجهة', '1.5 م', '15 سم'],
            ],
            note: 'اترك هامشًا فاتحًا حول الرمز. وإذا وضعت شعارًا في الوسط فجرّبه بعدة هواتف.',
          },
          after: ['اطبع واحدًا فقط وضعه في مكانه الحقيقي وجرّبه مساءً تحت إضاءة القاعة. بلاستيك لامع تحت مصباح يكفي لمنع القراءة.'],
          image: { src: table, alt: 'رمز QR لطاولة Speedy Food بجانب وجبة', caption: 'رمز مرقّم لكل طاولة بألوان Speedy Food.' },
        },
        {
          h: 'وكم يكلّف الورق؟',
          p: [
            'عندنا تكلّف القائمة الورقية A4 بوجهين مع التغليف 350 دج للواحدة، أي 7 000 دج لعشرين قائمة. إذا تغيّرت أسعارك ثلاث مرات في السنة فستدفع 21 000 دج للطباعة دون احتساب التصميم.',
            'أما القائمة الرقمية فسعرها حسب الطلب: عدد الأطباق والصور والمطبوعات. اطلب الرقمين وقارن على سنة لا على شهر.',
          ],
        },
        {
          h: 'أخطاء يجب تجنبها',
          p: [],
          list: ['رمز مجاني تنتهي صلاحيته أو يعرض إعلانات. تأكد من مالك العنوان.', 'شبكة ضعيفة في آخر القاعة. جرّب من أبعد طاولة.', 'سعر على الإنترنت يختلف عن سعر الصندوق.', 'عدم توفير قائمة ورقية لمن لا يملك هاتفًا أو لا يحب المسح.'],
        },
        {
          h: 'ما الذي لا تفعله قائمتنا؟',
          p: [
            'يتصفح الزبون القائمة لكنه لا يطلب منها، فالطلب يمر دائمًا عبر فريقك. إذا أردت الطلب من الطاولة فأخبرنا من البداية، لأنه مشروع آخر.',
            'لتسجيل الطلبات والمطبخ اقرأ [كيف تختار نظام كاشير لمطعمك](/blog/choisir-caisse-pos-algerie).',
          ],
        },
      ],
      cta: 'شاهد القائمة الرقمية',
    },
  },
}
