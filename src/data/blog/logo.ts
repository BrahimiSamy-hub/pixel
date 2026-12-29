import juice from '@/assets/portfolio/logo/logo10.jpg'
import darYasmine from '@/assets/portfolio/logo/logo4.jpg'
import dolceVita from '@/assets/portfolio/logo/logo5.jpg'
import type { Post } from './types'

// What a new logo includes: src/shared/catalog/creative.ts (logo). Price on quote.
export const logo: Post = {
  slug: 'creer-logo-entreprise-algerie',
  category: 'design',
  service: 'creative',
  date: '2026-11-12',
  updated: '2026-12-29',
  author: 'Mohamed Salah Bouzidi',
  image: darYasmine,
  href: '/creation-logo-algerie',
  copy: {
    fr: {
      title: 'Créer un logo en Algérie : du nom aux fichiers pour l’enseigne',
      seoTitle: 'Créer un logo d’entreprise en Algérie : le guide',
      excerpt: 'Quel type de logo choisir, que penser d’un logo fait par IA, et les fichiers à exiger pour ne pas repayer au moment de l’enseigne.',
      answer:
        'Un logo se construit en quatre temps : vos réponses, deux propositions, des corrections, puis les fichiers. Exigez toujours un fichier vectoriel (AI, PDF ou SVG). Sans lui, votre logo ne pourra pas être découpé pour une enseigne ni agrandi proprement.',
      sections: [
        {
          h: 'Quel type de logo pour votre commerce ?',
          p: ['Le bon type dépend surtout de votre nom et de l’endroit où on le verra.'],
          table: {
            head: ['Type', 'Il convient si', 'Attention à'],
            rows: [
              ['Nom écrit', 'Votre nom est court', 'La lecture de loin'],
              ['Initiales', 'Votre nom est long', 'Rester reconnaissable'],
              ['Symbole + nom', 'Vous débutez', 'Trop de détails'],
              ['Emblème', 'Restaurant, artisan', 'Illisible en petit'],
              ['Mascotte', 'Enfants, fast-food', 'Coût de découpe'],
            ],
            note: 'Si vous débutez, un symbole accompagné du nom est le choix le plus souple : vous pourrez utiliser l’un sans l’autre plus tard.',
          },
        },
        {
          h: 'Trois logos, trois raisons',
          p: [
            'Dar Yasmine utilise une fleur dans un cercle. Le dessin fonctionne seul sur une assiette ou un sac, sans le nom.',
            'La Dolce Vita a choisi un emblème : le nom, les couverts et le verre tiennent dans un bouclier. C’est chaleureux sur une carte de restaurant, mais il faut une version simplifiée pour les petites tailles.',
          ],
          image: { src: dolceVita, alt: 'Identité du restaurant La Dolce Vita : emblème, enseigne et menus', caption: 'La Dolce Vita : un emblème qui passe du menu à l’enseigne.' },
          after: ['My Juice, enfin, est un nom écrit à la main. Il est court, donc il se lit d’un coup d’œil sur un gobelet.'],
        },
        {
          h: 'Comment se passe la création chez nous',
          p: [],
          steps: [
            'Vous répondez à quelques questions : le nom exact, vos clients, trois mots sur la marque, et ce que vous ne voulez surtout pas.',
            'Nous présentons deux propositions. Vous gardez une seule piste.',
            'Trois séries de corrections sont comprises. Regroupez vos remarques au lieu de les envoyer une par une.',
            'Vous recevez les fichiers. Si vous le voulez, nous imprimons ensuite vos premiers supports.',
          ],
          after: ['Le prix est fixé sur devis, sous 24 heures, avant de commencer.'],
        },
        {
          h: 'Le test des 16 pixels et des 10 mètres',
          p: [
            'Avant de valider, réduisez le logo à la taille d’une icône de téléphone. Imprimez-le ensuite en noir sur une feuille A4 et regardez-le depuis l’autre bout du magasin.',
            'S’il devient une tache dans un cas ou dans l’autre, il est trop compliqué. Les traits trop fins disparaissent aussi quand on les découpe dans du Forex ou de l’Alucobond.',
          ],
          image: { src: juice, alt: 'Identité My Juice : logo, gobelets et enseigne', caption: 'My Juice : le même dessin sur un gobelet et sur une enseigne.' },
        },
        {
          h: 'Et un logo fait par une IA ?',
          p: [
            'C’est utile pour chercher une idée. Le problème arrive après : vous obtenez une image, pas un fichier vectoriel. Les lettres sont parfois fausses, surtout en arabe, et une autre entreprise peut recevoir un dessin proche du vôtre.',
            'Si vous en avez déjà un que vous aimez, il n’est pas perdu. Nous pouvons le redessiner proprement en vecteur, sur devis.',
          ],
        },
        {
          h: 'Les fichiers à exiger',
          p: ['Ne payez pas le solde avant de les avoir ouverts :'],
          list: [
            'un fichier vectoriel : AI, PDF ou SVG, pour l’imprimeur et l’enseigniste',
            'un PNG à fond transparent, pour le web et les réseaux',
            'une version en une seule couleur, une version claire et une version foncée',
            'les codes des couleurs et les noms des polices',
          ],
          after: ['Votre nom compte autant que le dessin. Avant d’imprimer mille cartes, renseignez-vous auprès de l’INAPI, l’institut algérien où l’on dépose les marques. Puis passez à l’étape suivante : [le prix d’une enseigne lumineuse](/blog/prix-enseigne-lumineuse-algerie).'],
        },
      ],
      cta: 'Lancer mon logo',
    },
    en: {
      title: 'Creating a logo in Algeria: from your name to sign-ready files',
      seoTitle: 'Creating a Business Logo in Algeria: a Guide',
      excerpt: 'Which type of logo to choose, what to think of AI logos and which files to ask for, so you don’t pay twice when the sign is made.',
      answer:
        'A logo is made in four steps: your answers, two proposals, corrections, then the files. Always ask for a vector file (AI, PDF or SVG). Without it, the logo can’t be cut for a sign or enlarged cleanly.',
      sections: [
        {
          h: 'Which type of logo suits you?',
          p: ['It depends mostly on your name and where people will see it.'],
          table: {
            head: ['Type', 'Good when', 'Watch out for'],
            rows: [
              ['Wordmark', 'Your name is short', 'Reading it from afar'],
              ['Initials', 'Your name is long', 'Staying recognisable'],
              ['Symbol + name', 'You are starting out', 'Too much detail'],
              ['Emblem', 'Restaurants, crafts', 'Unreadable when small'],
              ['Mascot', 'Children, fast food', 'Cutting costs'],
            ],
            note: 'If you are starting out, a symbol with the name is the most flexible: later you can use either one alone.',
          },
        },
        {
          h: 'Three logos, three reasons',
          p: [
            'Dar Yasmine uses a flower in a circle. It works by itself on a plate or a bag, without the name.',
            'La Dolce Vita chose an emblem: the name, cutlery and glass sit inside a shield. It feels warm on a restaurant menu, but needs a simpler version for small sizes.',
          ],
          image: { src: dolceVita, alt: 'La Dolce Vita restaurant identity: emblem, sign and menus', caption: 'La Dolce Vita: an emblem that goes from the menu to the sign.' },
          after: ['My Juice is hand lettering. The name is short, so you read it at a glance on a cup.'],
        },
        {
          h: 'How we make a logo',
          p: [],
          steps: [
            'You answer a few questions: the exact name, your customers, three words about the brand and what you definitely don’t want.',
            'We show two proposals. You keep one direction.',
            'Three rounds of changes are included. Group your comments instead of sending them one by one.',
            'You receive the files. If you like, we then print your first items.',
          ],
          after: ['The price is set by quote within 24 hours, before we start.'],
        },
        {
          h: 'The 16-pixel and 10-metre test',
          p: [
            'Before approving, shrink the logo to the size of a phone icon. Then print it in black on A4 and look at it from across the shop.',
            'If it turns into a blob either way, it is too complicated. Very thin lines also vanish when they are cut from Forex or Alucobond.',
          ],
          image: { src: juice, alt: 'My Juice identity: logo, cups and sign', caption: 'My Juice: the same lettering on a cup and on a sign.' },
        },
        {
          h: 'What about an AI logo?',
          p: [
            'It is useful for finding an idea. The trouble comes later: you get a picture, not a vector file. Letters can be wrong, above all in Arabic, and another company may receive something very similar.',
            'If you already have one you love, it isn’t wasted. We can redraw it properly as a vector, on quote.',
          ],
        },
        {
          h: 'Files to ask for',
          p: ['Open them before you pay the balance:'],
          list: ['a vector file: AI, PDF or SVG, for printers and sign makers', 'a PNG with a transparent background, for web and social media', 'a one-colour version, a light one and a dark one', 'the colour codes and font names'],
          after: ['Your name matters as much as the drawing. Before printing a thousand cards, check with INAPI, the Algerian institute where trademarks are registered. Next step: [what an illuminated sign costs](/blog/prix-enseigne-lumineuse-algerie).'],
        },
      ],
      cta: 'Start my logo',
    },
    ar: {
      title: 'تصميم شعار في الجزائر: من الاسم إلى ملفات اللافتة',
      seoTitle: 'تصميم شعار لمؤسستك في الجزائر: دليل عملي',
      excerpt: 'أي نوع من الشعارات تختار، وما رأينا في شعار الذكاء الاصطناعي، والملفات التي تطلبها كي لا تدفع مرتين عند صنع اللافتة.',
      answer:
        'يمر الشعار بأربع مراحل: إجاباتك، ثم اقتراحان، ثم التعديلات، ثم الملفات. اطلب دائمًا ملفًا متجهيًا (AI أو PDF أو SVG). من دونه لا يمكن قصّ الشعار للافتة ولا تكبيره بوضوح.',
      sections: [
        {
          h: 'أي نوع يناسب مشروعك؟',
          p: ['يتوقف ذلك خاصة على اسمك والمكان الذي سيُرى فيه.'],
          table: {
            head: ['النوع', 'مناسب إذا', 'انتبه إلى'],
            rows: [
              ['اسم مكتوب', 'كان الاسم قصيرًا', 'قراءته من بعيد'],
              ['أحرف أولى', 'كان الاسم طويلًا', 'سهولة تمييزه'],
              ['رمز + اسم', 'كنت في البداية', 'كثرة التفاصيل'],
              ['شارة', 'مطعم أو حرفي', 'صعوبة قراءتها صغيرة'],
              ['شخصية', 'أطفال أو وجبات سريعة', 'تكلفة القصّ'],
            ],
            note: 'في البداية، الرمز مع الاسم هو الأكثر مرونة، فيمكنك لاحقًا استعمال كل واحد وحده.',
          },
        },
        {
          h: 'ثلاثة شعارات وثلاثة أسباب',
          p: [
            'يستعمل Dar Yasmine زهرة داخل دائرة. يعمل الرسم وحده على صحن أو كيس دون الاسم.',
            'واختار La Dolce Vita شارة تجمع الاسم وأدوات المائدة والكأس داخل درع. تبدو دافئة على قائمة المطعم لكنها تحتاج إلى نسخة أبسط للأحجام الصغيرة.',
          ],
          image: { src: dolceVita, alt: 'هوية مطعم La Dolce Vita: الشارة واللافتة والقوائم', caption: 'La Dolce Vita: شارة تنتقل من القائمة إلى اللافتة.' },
          after: ['أما My Juice فاسم مكتوب بخط اليد، وهو قصير فيُقرأ بلمحة على الكوب.'],
        },
        {
          h: 'كيف نصمم الشعار؟',
          p: [],
          steps: ['تجيب عن بعض الأسئلة: الاسم الدقيق، وزبائنك، وثلاث كلمات عن العلامة، وما لا تريده إطلاقًا.', 'نقدّم اقتراحين وتختار اتجاهًا واحدًا.', 'ثلاث جولات من التعديلات مشمولة. اجمع ملاحظاتك بدل إرسالها واحدة واحدة.', 'تستلم الملفات، ونطبع لك أولى المطبوعات إن أردت.'],
          after: ['يُحدَّد السعر حسب الطلب خلال 24 ساعة وقبل بدء العمل.'],
        },
        {
          h: 'اختبار 16 بكسل و10 أمتار',
          p: ['قبل الموافقة صغّر الشعار إلى حجم أيقونة هاتف. ثم اطبعه بالأسود على ورقة A4 وانظر إليه من آخر المحل.', 'إذا أصبح بقعة في إحدى الحالتين فهو معقّد أكثر من اللازم. كما تختفي الخطوط الرفيعة عند قصّها في الفوركس أو الألوكوبوند.'],
          image: { src: juice, alt: 'هوية My Juice: الشعار والأكواب واللافتة', caption: 'My Juice: الخط نفسه على الكوب وعلى اللافتة.' },
        },
        {
          h: 'وماذا عن شعار بالذكاء الاصطناعي؟',
          p: [
            'هو مفيد للبحث عن فكرة. لكن المشكلة تأتي بعد ذلك: تحصل على صورة لا على ملف متجهي. وقد تكون الحروف خاطئة، خاصة بالعربية، وقد تحصل شركة أخرى على رسم قريب من رسمك.',
            'إن كان لديك شعار تحبه فلم يضِع. يمكننا إعادة رسمه بشكل نظيف كملف متجهي حسب الطلب.',
          ],
        },
        {
          h: 'الملفات التي يجب أن تطلبها',
          p: ['افتحها قبل دفع المبلغ المتبقي:'],
          list: ['ملف متجهي: AI أو PDF أو SVG للطابع وصانع اللافتات', 'ملف PNG بخلفية شفافة للويب ومواقع التواصل', 'نسخة بلون واحد ونسخة فاتحة ونسخة داكنة', 'رموز الألوان وأسماء الخطوط'],
          after: ['اسمك مهم بقدر الرسم. قبل طباعة ألف بطاقة استفسر لدى INAPI، المعهد الجزائري الذي تُسجَّل فيه العلامات. ثم انتقل إلى [سعر اللافتة المضيئة](/blog/prix-enseigne-lumineuse-algerie).'],
        },
      ],
      cta: 'ابدأ شعاري',
    },
  },
}
