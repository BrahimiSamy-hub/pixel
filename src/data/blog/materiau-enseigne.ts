import elriadh from '@/assets/signs/elriadh.jpg'
import fastfood from '@/assets/signs/fastfood.jpg'
import littlebee from '@/assets/signs/littlebee.jpg'
import type { Post } from './types'

// Prices and sheet sizes: src/shared/catalog/enseigne.ts.
export const materiauEnseigne: Post = {
  slug: 'enseigne-lumineuse-quel-materiau',
  category: 'design',
  service: 'enseigne',
  date: '2026-11-19',
  updated: '2026-12-29',
  author: 'Mohamed Salah Bouzidi',
  image: littlebee,
  href: '/publicite',
  copy: {
    fr: {
      title: 'Forex, Alucobond, PMMA ou néon LED : quelle matière pour votre enseigne ?',
      seoTitle: 'Enseigne : Forex, Alucobond, PMMA ou néon LED ?',
      excerpt: 'Dehors, dedans ou en vitrine : la matière à choisir selon l’endroit, avec les prix au m² et les erreurs qui coûtent cher.',
      answer:
        'Pour une façade exposée au soleil et à la pluie, prenez l’Alucobond. Pour l’intérieur ou un petit budget, le Forex suffit. Si la lumière doit traverser l’enseigne, il faut du PMMA. Le néon LED sert surtout à créer une ambiance, dedans ou derrière une vitrine.',
      sections: [
        {
          h: 'Les quatre matières en un tableau',
          p: ['Commencez par l’endroit où l’enseigne sera posée. Le style vient après.'],
          table: {
            head: ['Matière', 'Où la poser', 'Lumière', 'Prix au m²'],
            rows: [
              ['Forex', 'Intérieur, vitrine', 'Devant ou derrière', '2 500 à 4 500 DA'],
              ['Alucobond', 'Façade extérieure', 'Devant ou derrière', '5 000 à 5 500 DA'],
              ['PMMA', 'Boîtier, lettres', 'À travers la matière', '7 000 DA'],
              ['Néon LED', 'Intérieur, vitrine', 'Il est la lumière', 'Sur devis'],
            ],
            note: 'Nos prix de décembre 2026, matière seule. Le détail et des exemples calculés sont dans notre article sur le prix d’une enseigne.',
          },
        },
        {
          h: 'Forex : pour l’intérieur et les petits budgets',
          p: [
            'Le Forex est une plaque de PVC légère, facile à découper. On en fait des lettres en relief, des logos muraux et des panneaux de vitrine. Il existe en 5, 8 et 10 mm : plus c’est épais, plus le relief se voit.',
            'Son point faible est l’extérieur. En plein soleil, le PVC se déforme et jaunit avec le temps. Pour une façade au sud, l’économie du départ se paie plus tard.',
          ],
        },
        {
          h: 'Alucobond : pour la façade',
          p: [
            'Deux fines feuilles d’aluminium autour d’un cœur en plastique : la plaque est rigide, légère et ne rouille pas. C’est le fond habituel d’une enseigne extérieure, sur lequel on fixe les lettres.',
            'Nous le proposons en 31 coloris. Attention à la longueur : la plaque standard mesure 244 cm. Au-delà, il faut un raccord, ou passer au grand format de 300 cm, disponible en noir, blanc et gris.',
          ],
          image: { src: elriadh, alt: 'Enseigne découpée noire et dorée de la bijouterie El Riadh, avec deux lions', caption: 'El Riadh Bijouterie : une forme découpée se reconnaît de plus loin qu’un rectangle.' },
        },
        {
          h: 'PMMA : quand la lumière doit traverser',
          p: [
            'Le PMMA, aussi appelé plexiglas, laisse passer la lumière. On place les LED derrière ou à l’intérieur, et toute la surface s’éclaire. C’est la matière des boîtiers et des lettres lumineuses que l’on lit de nuit.',
            'C’est aussi la plus chère, à 7 000 DA/m². Vous pouvez la réserver aux lettres et garder un fond en Alucobond : l’œil voit la lumière, pas le fond.',
          ],
          image: { src: fastfood, alt: 'Maquette d’une enseigne Fast Food en forme de burger, éteinte puis allumée', caption: 'La même enseigne, éteinte puis allumée. Demandez toujours à voir les deux.' },
        },
        {
          h: 'Néon LED : pour l’ambiance',
          p: [
            'Un tube souple éclairé par des LED dessine un mot ou un dessin. Il est parfait sur le mur d’un café, d’un salon ou d’un coin photo.',
            'Il ne remplace pas une enseigne de façade. En plein jour, un trait fin se lit mal depuis la rue.',
          ],
        },
        {
          h: 'Quel choix pour votre commerce ?',
          p: ['Quelques situations courantes :'],
          list: [
            'Restaurant ouvert le soir : fond en Alucobond, lettres ou boîtier en PMMA éclairés.',
            'Bijouterie ou boutique en rue piétonne : Alucobond découpé, lumière douce derrière.',
            'Magasin dans un centre commercial : Forex 10 mm, car l’enseigne est à l’abri.',
            'Café qui veut être photographié : enseigne simple dehors, néon LED à l’intérieur.',
          ],
        },
        {
          h: 'Trois erreurs que l’on paie plus tard',
          p: [],
          steps: [
            'Choisir le Forex pour une façade en plein soleil parce qu’il coûte moins cher.',
            'Valider l’enseigne de jour seulement. Exigez une maquette allumée.',
            'Oublier l’arrivée électrique. Prévoyez-la avant la pose, pas après.',
          ],
          after: ['Pour passer aux chiffres, lisez [le prix d’une enseigne lumineuse en Algérie](/blog/prix-enseigne-lumineuse-algerie), avec trois tailles déjà calculées.'],
        },
      ],
      cta: 'Voir nos enseignes',
    },
    en: {
      title: 'Forex, Alucobond, PMMA or LED neon: which material for your sign?',
      seoTitle: 'Sign Materials: Forex, Alucobond, PMMA or LED Neon?',
      excerpt: 'Outdoors, indoors or in a window: which material suits each place, with prices per m² and the mistakes that cost money.',
      answer:
        'For a shopfront exposed to sun and rain, choose Alucobond. Indoors, or on a small budget, Forex is enough. If light has to shine through the sign, you need PMMA. LED neon is mostly for atmosphere, indoors or behind a window.',
      sections: [
        {
          h: 'The four materials in one table',
          p: ['Start with where the sign will hang. Style comes second.'],
          table: {
            head: ['Material', 'Where it works', 'Light', 'Price per m²'],
            rows: [
              ['Forex', 'Indoors, windows', 'In front or behind', '2,500 to 4,500 DA'],
              ['Alucobond', 'Outdoor shopfronts', 'In front or behind', '5,000 to 5,500 DA'],
              ['PMMA', 'Light boxes, letters', 'Through the material', '7,000 DA'],
              ['LED neon', 'Indoors, windows', 'It is the light', 'On quote'],
            ],
            note: 'Our prices in December 2026, material only.',
          },
        },
        {
          h: 'Forex: indoors and on small budgets',
          p: [
            'Forex is the local name for a light PVC foam board that is easy to cut. It makes raised letters, wall logos and window panels, in 5, 8 or 10 mm. The thicker it is, the more the relief shows.',
            'Its weak point is the outdoors. In direct sun, PVC warps and yellows over time. On a south-facing shopfront, the money saved at the start is spent later.',
          ],
        },
        {
          h: 'Alucobond: for the shopfront',
          p: [
            'Two thin sheets of aluminium around a plastic core make a panel that is stiff, light and rust-free. It is the usual background for an outdoor sign, with the letters fixed on top.',
            'We offer it in 31 colours. Watch the length: a standard sheet is 244 cm. Beyond that you need a joint, or the 300 cm sheet, which comes in black, white and grey.',
          ],
          image: { src: elriadh, alt: 'Black and gold cut-out sign for El Riadh jewellers, with two lions', caption: 'El Riadh jewellers: a cut-out shape is recognised from further away than a rectangle.' },
        },
        {
          h: 'PMMA: when light has to shine through',
          p: [
            'PMMA, also called plexiglass, lets light pass. LEDs sit behind or inside it and the whole surface glows. It is what light boxes and night-time letters are made of.',
            'It is also the most expensive, at 7,000 DA per m². You can keep it for the letters and use Alucobond behind them: people see the light, not the background.',
          ],
          image: { src: fastfood, alt: 'Mock-up of a burger-shaped Fast Food sign, off and then lit', caption: 'The same sign, off and then lit. Always ask to see both.' },
        },
        {
          h: 'LED neon: for atmosphere',
          p: ['A flexible tube lit by LEDs draws a word or a picture. It is perfect on the wall of a café, a salon or a photo corner.', 'It does not replace a shopfront sign. In daylight, a thin line is hard to read from the street.'],
        },
        {
          h: 'Which one for your business?',
          p: ['A few common cases:'],
          list: [
            'A restaurant open at night: Alucobond background, lit PMMA letters or light box.',
            'A jeweller or boutique on a walking street: cut-out Alucobond with soft light behind.',
            'A shop inside a mall: 10 mm Forex, because the sign is sheltered.',
            'A café that wants to be photographed: a simple sign outside, LED neon inside.',
          ],
        },
        {
          h: 'Three mistakes you pay for later',
          p: [],
          steps: ['Choosing Forex for a shopfront in full sun because it is cheaper.', 'Approving the sign in daylight only. Ask for a lit mock-up.', 'Forgetting the power supply. Plan it before fitting, not after.'],
          after: ['Ready for numbers? Read [what an illuminated sign costs in Algeria](/blog/prix-enseigne-lumineuse-algerie), with three sizes already worked out.'],
        },
      ],
      cta: 'See our signs',
    },
    ar: {
      title: 'فوركس أم ألوكوبوند أم PMMA أم نيون LED: أي مادة تختار للافتتك؟',
      seoTitle: 'مواد اللافتات: فوركس أم ألوكوبوند أم PMMA أم نيون؟',
      excerpt: 'في الخارج أو الداخل أو خلف الزجاج: المادة المناسبة لكل مكان، مع سعر المتر المربع والأخطاء المكلفة.',
      answer:
        'لواجهة معرّضة للشمس والمطر، اختر الألوكوبوند. في الداخل أو بميزانية صغيرة يكفي الفوركس. وإذا أردت أن يمر الضوء عبر اللافتة فأنت بحاجة إلى PMMA. أما نيون LED فهو لصنع الأجواء، في الداخل أو خلف الزجاج.',
      sections: [
        {
          h: 'المواد الأربع في جدول واحد',
          p: ['ابدأ بالمكان الذي ستُركّب فيه اللافتة، ثم فكّر في الشكل.'],
          table: {
            head: ['المادة', 'أين تُركّب', 'الضوء', 'سعر المتر المربع'],
            rows: [
              ['فوركس', 'الداخل والواجهة الزجاجية', 'من الأمام أو الخلف', 'من 2 500 إلى 4 500 دج'],
              ['ألوكوبوند', 'الواجهة الخارجية', 'من الأمام أو الخلف', 'من 5 000 إلى 5 500 دج'],
              ['PMMA', 'العلب الضوئية والحروف', 'يمر عبر المادة', '7 000 دج'],
              ['نيون LED', 'الداخل والواجهة الزجاجية', 'هو نفسه الضوء', 'حسب الطلب'],
            ],
            note: 'أسعارنا في ديسمبر 2026، للمادة فقط.',
          },
        },
        {
          h: 'الفوركس: للداخل وللميزانيات الصغيرة',
          p: [
            'الفوركس لوح خفيف من مادة PVC يسهل قصّه. نصنع منه الحروف البارزة وشعارات الجدران ولوحات الواجهات الزجاجية. يتوفر بسُمك 5 و8 و10 مم، وكلما زاد السُمك ظهر البروز أكثر.',
            'نقطة ضعفه هي الخارج. تحت الشمس المباشرة يتشوّه PVC ويصفرّ مع الوقت. وفي واجهة تقابل الجنوب، ما توفّره في البداية تدفعه لاحقًا.',
          ],
        },
        {
          h: 'الألوكوبوند: للواجهة',
          p: [
            'صفيحتان رقيقتان من الألمنيوم حول قلب بلاستيكي: لوح صلب وخفيف ولا يصدأ. وهو الخلفية المعتادة للافتة الخارجية، وتُثبّت الحروف فوقه.',
            'نوفّره بـ31 لونًا. انتبه إلى الطول: اللوح العادي 244 سم. بعد ذلك تحتاج إلى فاصل، أو إلى اللوح الكبير بطول 300 سم، المتوفر بالأسود والأبيض والرمادي.',
          ],
          image: { src: elriadh, alt: 'لافتة مقصوصة بالأسود والذهبي لمجوهرات الرياض، عليها أسدان', caption: 'مجوهرات الرياض: الشكل المقصوص يُعرف من مسافة أبعد من المستطيل.' },
        },
        {
          h: 'PMMA: عندما يجب أن يمر الضوء',
          p: [
            'يسمح PMMA، المعروف بالبليكسي، بمرور الضوء. توضع مصابيح LED خلفه أو داخله فتضيء المساحة كلها. منه تُصنع العلب الضوئية والحروف التي تُقرأ ليلًا.',
            'وهو أيضًا الأغلى: 7 000 دج للمتر المربع. يمكنك تخصيصه للحروف فقط مع خلفية من الألوكوبوند، فالعين ترى الضوء لا الخلفية.',
          ],
          image: { src: fastfood, alt: 'تصميم لافتة Fast Food على شكل برغر مطفأة ثم مضاءة', caption: 'اللافتة نفسها مطفأة ثم مضاءة. اطلب دائمًا رؤية الحالتين.' },
        },
        {
          h: 'نيون LED: لصنع الأجواء',
          p: ['أنبوب مرن تضيئه مصابيح LED ويرسم كلمة أو شكلًا. يناسب جدار مقهى أو صالون أو ركنًا للتصوير.', 'لكنه لا يعوّض لافتة الواجهة، فالخط الرفيع تصعب قراءته من الشارع في وضح النهار.'],
        },
        {
          h: 'ماذا يناسب محلّك؟',
          p: ['بعض الحالات الشائعة:'],
          list: [
            'مطعم يفتح ليلًا: خلفية ألوكوبوند مع حروف أو علبة ضوئية من PMMA.',
            'محل مجوهرات أو بوتيك في شارع للمشاة: ألوكوبوند مقصوص مع ضوء خافت من الخلف.',
            'محل داخل مركز تجاري: فوركس 10 مم، لأن اللافتة محمية.',
            'مقهى يريد أن يصوّره زبائنه: لافتة بسيطة في الخارج ونيون LED في الداخل.',
          ],
        },
        {
          h: 'ثلاثة أخطاء تدفع ثمنها لاحقًا',
          p: [],
          steps: ['اختيار الفوركس لواجهة تحت الشمس لأنه أرخص.', 'اعتماد اللافتة نهارًا فقط. اطلب تصميمًا وهي مضاءة.', 'نسيان التوصيل الكهربائي. جهّزه قبل التركيب لا بعده.'],
          after: ['للانتقال إلى الأرقام، اقرأ [سعر اللافتة المضيئة في الجزائر](/blog/prix-enseigne-lumineuse-algerie) مع ثلاثة مقاسات محسوبة.'],
        },
      ],
      cta: 'شاهد لافتاتنا',
    },
  },
}
