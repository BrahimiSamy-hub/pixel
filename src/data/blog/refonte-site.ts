import cover from '@/assets/projects/bylafamille/cover.webp'
import homeV1 from '@/assets/projects/bylafamille/home-v1.webp'
import homeV2 from '@/assets/projects/bylafamille/home-v2.webp'
import type { Post } from './types'

// Measurements: Lighthouse, phone, median of 3 runs per version, run on our own machine (December 2026).
export const refonteSite: Post = {
  slug: 'refonte-site-web-avant-apres',
  category: 'web',
  service: 'dev',
  date: '2026-12-29',
  author: 'Samy Brahimi',
  image: cover,
  imagePosition: '50% 30%',
  href: '/developpement/devis',
  copy: {
    fr: {
      title: 'Refonte de site web : ce qui a changé pour ByLaFamille, chiffres à l’appui',
      seoTitle: 'Refonte de site web : un avant/après mesuré',
      excerpt: 'Nous avons mesuré la même boutique algérienne avant et après sa refonte. Les résultats, la méthode et ce qui reste à améliorer.',
      answer:
        'Après la refonte de la boutique ByLaFamille, sa note de vitesse sur téléphone est passée de 60 à 89 sur 100, et sa page d’accueil de 2,1 à 0,9 Mo. Le contenu principal apparaît en 3,8 secondes au lieu de 11,2 sur une connexion 4G lente.',
      sections: [
        {
          h: 'Les résultats, avant et après',
          p: ['ByLaFamille vend de l’électroménager européen en ligne en Algérie. Nous avons testé la page d’accueil de l’ancienne version (V1) et celle de la nouvelle (V2) avec le même outil.'],
          table: {
            head: ['Mesure', 'V1', 'V2'],
            rows: [
              ['Vitesse, sur 100', '60', '89'],
              ['SEO, sur 100', '83', '100'],
              ['Accessibilité, sur 100', '85', '100'],
              ['Contenu principal visible', '11,2 s', '3,8 s'],
              ['Poids de la page', '2,1 Mo', '0,9 Mo'],
            ],
            note: 'Lighthouse, mode téléphone, valeur médiane de trois tests par version, décembre 2026.',
          },
        },
        {
          h: 'Comment nous avons mesuré',
          p: [
            'Nous avons lancé les deux versions sur le même ordinateur, avec les mêmes réglages, sans les outils publicitaires. Chaque version a été testée trois fois et nous gardons la valeur du milieu.',
            'Ce sont donc des tests de laboratoire. Le site en ligne, avec ses outils publicitaires et la connexion réelle de chaque visiteur, peut donner d’autres chiffres. Ils ne prouvent pas non plus une hausse des ventes : nous ne l’avons pas mesurée.',
          ],
        },
        {
          h: 'Pourquoi le poids compte autant',
          p: [
            'Sur un forfait mobile, chaque image se télécharge avant de s’afficher. La nouvelle page pèse 1,2 Mo de moins. Sur un réseau lent, c’est la différence entre voir un produit et regarder un écran vide.',
            'La première chose à vérifier est donc simple : vos photos sont-elles envoyées à la taille d’un téléphone, ou à celle d’un appareil photo ?',
          ],
          image: { src: homeV1, alt: 'Page d’accueil de l’ancienne version de ByLaFamille', caption: 'La V1 de la page d’accueil.' },
        },
        {
          h: 'Ce que le client voit de différent',
          p: ['La vitesse ne suffit pas. La V2 a aussi une page d’accueil redessinée, des filtres qui restent à côté des produits sur ordinateur et une fiche produit pensée pour le téléphone.'],
          image: { src: homeV2, alt: 'Page d’accueil de la nouvelle version de ByLaFamille', caption: 'La V2, plus légère et plus simple à parcourir.' },
          after: ['Vous pouvez faire glisser l’ancienne version sur la nouvelle dans [notre page projet ByLaFamille](/portfolio/dev/refonte-bylafamille).'],
        },
        {
          h: 'Ce qui n’est pas encore parfait',
          p: ['Google conseille d’afficher le contenu principal en 2,5 secondes ou moins. À 3,8 secondes sur une 4G lente, la V2 est bien meilleure que la V1, mais elle peut encore progresser. Une refonte est un nouveau départ, pas une fin.'],
        },
        {
          h: 'Faut-il refaire votre site ?',
          p: ['Une refonte se justifie si au moins deux de ces points vous concernent :'],
          list: [
            'le site met plus de cinq secondes à s’afficher sur votre téléphone, Wi-Fi coupé',
            'il faut zoomer pour lire ou pour toucher un bouton',
            'vous ne pouvez pas changer un prix sans appeler quelqu’un',
            'vos clients posent toujours des questions dont la réponse est sur le site',
          ],
          after: ['Si un seul point pose problème, une correction coûte moins cher qu’un nouveau site. Demandez-la d’abord.'],
        },
        {
          h: 'Ne perdez pas votre place sur Google',
          p: ['C’est le plus grand risque d’une refonte. Avant la mise en ligne :'],
          steps: [
            'Faites la liste des adresses de l’ancien site.',
            'Gardez les mêmes adresses quand c’est possible.',
            'Redirigez chaque ancienne adresse vers la page équivalente, pas toutes vers l’accueil.',
            'Gardez les textes qui vous amènent déjà des visiteurs.',
            'Surveillez les erreurs dans la Search Console pendant les semaines suivantes.',
          ],
          after: ['Pour le budget, consultez [le prix d’un site web en Algérie](/blog/prix-site-web-algerie).'],
        },
      ],
      sources: [
        { label: 'web.dev : Largest Contentful Paint, le seuil de 2,5 secondes', href: 'https://web.dev/articles/lcp' },
        { label: 'Google Search Central : changer les adresses d’un site', href: 'https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes' },
      ],
      cta: 'Parler de ma refonte',
    },
    en: {
      title: 'Website redesign: what changed for ByLaFamille, with measurements',
      seoTitle: 'Website Redesign: a Measured Before and After',
      excerpt: 'We measured the same Algerian shop before and after its redesign. The results, the method and what could still be better.',
      answer:
        'After the redesign of the ByLaFamille shop, its phone speed score went from 60 to 89 out of 100 and its home page from 2.1 to 0.9 MB. On slow 4G, the main content appears in 3.8 seconds instead of 11.2.',
      sections: [
        {
          h: 'The results, before and after',
          p: ['ByLaFamille sells European home appliances online in Algeria. We tested the home page of the old version (V1) and the new one (V2) with the same tool.'],
          table: {
            head: ['Measure', 'V1', 'V2'],
            rows: [
              ['Speed, out of 100', '60', '89'],
              ['SEO, out of 100', '83', '100'],
              ['Accessibility, out of 100', '85', '100'],
              ['Main content visible', '11.2 s', '3.8 s'],
              ['Page weight', '2.1 MB', '0.9 MB'],
            ],
            note: 'Lighthouse, phone mode, median of three tests per version, December 2026.',
          },
        },
        {
          h: 'How we measured',
          p: [
            'We ran both versions on the same computer with the same settings, without advertising trackers. Each one was tested three times and we kept the middle value.',
            'These are lab tests. The live site, with its trackers and each visitor’s real connection, can give other numbers. They don’t prove that sales went up either: we haven’t measured that.',
          ],
        },
        {
          h: 'Why weight matters so much',
          p: [
            'On mobile data, every picture has to download before it shows. The new page is 1.2 MB lighter. On a slow network, that separates seeing a product from staring at a blank screen.',
            'So check one thing first: are your photos sent at phone size, or at camera size?',
          ],
          image: { src: homeV1, alt: 'Home page of the old ByLaFamille site', caption: 'V1 of the home page.' },
        },
        {
          h: 'What shoppers see',
          p: ['Speed is not enough. V2 also has a redrawn home page, filters that stay beside the products on desktop and a product page made for phones.'],
          image: { src: homeV2, alt: 'Home page of the new ByLaFamille site', caption: 'V2, lighter and easier to browse.' },
          after: ['You can slide the old version over the new one on [our ByLaFamille project page](/portfolio/dev/refonte-bylafamille).'],
        },
        {
          h: 'What is not perfect yet',
          p: ['Google recommends showing the main content within 2.5 seconds. At 3.8 seconds on slow 4G, V2 is far better than V1, but there is room to improve. A redesign is a fresh start, not the finish line.'],
        },
        {
          h: 'Do you need a redesign?',
          p: ['It makes sense if at least two of these are true:'],
          list: [
            'the site takes more than five seconds to show on your phone with Wi-Fi off',
            'people have to zoom to read or to tap a button',
            'you can’t change a price without calling someone',
            'customers keep asking questions the site already answers',
          ],
          after: ['If only one is true, a repair costs less than a new site. Ask for that first.'],
        },
        {
          h: 'Don’t lose your place on Google',
          p: ['This is the biggest risk of a redesign. Before going live:'],
          steps: [
            'List the addresses of the old site.',
            'Keep the same addresses wherever you can.',
            'Redirect each old address to its matching page, not all of them to the home page.',
            'Keep the texts that already bring visitors.',
            'Watch for errors in Search Console during the following weeks.',
          ],
          after: ['For the budget, see [website prices in Algeria](/blog/prix-site-web-algerie).'],
        },
      ],
      sources: [
        { label: 'web.dev: Largest Contentful Paint and the 2.5 second threshold', href: 'https://web.dev/articles/lcp' },
        { label: 'Google Search Central: moving a site with URL changes', href: 'https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes' },
      ],
      cta: 'Talk about my redesign',
    },
    ar: {
      title: 'إعادة تصميم موقع: ما الذي تغيّر في ByLaFamille بالأرقام',
      seoTitle: 'إعادة تصميم موقع: مقارنة قبل وبعد بالأرقام',
      excerpt: 'قسنا المتجر الجزائري نفسه قبل إعادة تصميمه وبعدها. النتائج والطريقة وما يمكن تحسينه بعد.',
      answer:
        'بعد إعادة تصميم متجر ByLaFamille ارتفعت نقطة السرعة على الهاتف من 60 إلى 89 من 100، وانخفض وزن الصفحة الرئيسية من 2.1 إلى 0.9 ميغابايت. ويظهر المحتوى الرئيسي خلال 3.8 ثوانٍ بدل 11.2 على شبكة 4G بطيئة.',
      sections: [
        {
          h: 'النتائج قبل وبعد',
          p: ['يبيع ByLaFamille أجهزة منزلية أوروبية عبر الإنترنت في الجزائر. اختبرنا الصفحة الرئيسية للنسخة القديمة (V1) والجديدة (V2) بالأداة نفسها.'],
          table: {
            head: ['القياس', 'V1', 'V2'],
            rows: [
              ['السرعة من 100', '60', '89'],
              ['SEO من 100', '83', '100'],
              ['سهولة الوصول من 100', '85', '100'],
              ['ظهور المحتوى الرئيسي', '11.2 ث', '3.8 ث'],
              ['وزن الصفحة', '2.1 ميغابايت', '0.9 ميغابايت'],
            ],
            note: 'أداة Lighthouse في وضع الهاتف، القيمة الوسطى لثلاثة اختبارات لكل نسخة، ديسمبر 2026.',
          },
        },
        {
          h: 'كيف أجرينا القياس',
          p: [
            'شغّلنا النسختين على الحاسوب نفسه وبالإعدادات نفسها، دون أدوات الإعلانات. اختبرنا كل نسخة ثلاث مرات واحتفظنا بالقيمة الوسطى.',
            'هذه إذن اختبارات مخبرية. قد يعطي الموقع المنشور أرقامًا أخرى حسب أدوات الإعلانات واتصال كل زائر. كما أنها لا تثبت ارتفاع المبيعات، فنحن لم نقس ذلك.',
          ],
        },
        {
          h: 'لماذا يهم وزن الصفحة؟',
          p: [
            'على بيانات الهاتف يجب تحميل كل صورة قبل ظهورها. الصفحة الجديدة أخف بـ1.2 ميغابايت، وعلى شبكة بطيئة هذا هو الفرق بين رؤية المنتج وانتظار شاشة فارغة.',
            'تحقق أولًا من أمر بسيط: هل تُرسل صورك بمقاس الهاتف أم بمقاس آلة التصوير؟',
          ],
          image: { src: homeV1, alt: 'الصفحة الرئيسية للنسخة القديمة من ByLaFamille', caption: 'النسخة V1 من الصفحة الرئيسية.' },
        },
        {
          h: 'ما الذي يراه الزبون؟',
          p: ['السرعة وحدها لا تكفي. في V2 أيضًا صفحة رئيسية بتصميم جديد، ومرشّحات تبقى بجانب المنتجات على الحاسوب، وصفحة منتج مصممة للهاتف.'],
          image: { src: homeV2, alt: 'الصفحة الرئيسية للنسخة الجديدة من ByLaFamille', caption: 'النسخة V2 أخف وأسهل في التصفح.' },
          after: ['يمكنك تمرير النسخة القديمة فوق الجديدة في [صفحة مشروع ByLaFamille](/portfolio/dev/refonte-bylafamille).'],
        },
        {
          h: 'ما الذي لم يكتمل بعد؟',
          p: ['ينصح Google بإظهار المحتوى الرئيسي خلال 2.5 ثانية أو أقل. عند 3.8 ثوانٍ على 4G بطيئة، النسخة V2 أفضل بكثير من V1 لكنها قابلة للتحسين. إعادة التصميم بداية جديدة وليست نهاية.'],
        },
        {
          h: 'هل تحتاج إلى إعادة تصميم موقعك؟',
          p: ['نعم، إذا انطبقت عليك نقطتان على الأقل:'],
          list: ['يحتاج الموقع إلى أكثر من خمس ثوانٍ ليظهر على هاتفك دون Wi-Fi', 'يضطر الزائر إلى التكبير ليقرأ أو ليضغط على زر', 'لا تستطيع تغيير سعر دون الاتصال بشخص ما', 'يسألك الزبائن دائمًا عن أمور موجودة في الموقع'],
          after: ['إن كانت نقطة واحدة فقط، فالإصلاح أرخص من موقع جديد. اطلبه أولًا.'],
        },
        {
          h: 'لا تفقد مكانك في Google',
          p: ['هذا أكبر خطر عند إعادة التصميم. قبل النشر:'],
          steps: ['اكتب قائمة بعناوين الموقع القديم.', 'احتفظ بالعناوين نفسها كلما أمكن.', 'حوّل كل عنوان قديم إلى الصفحة المقابلة له، لا إلى الصفحة الرئيسية.', 'احتفظ بالنصوص التي تجلب لك الزوار.', 'راقب الأخطاء في Search Console خلال الأسابيع التالية.'],
          after: ['لمعرفة الميزانية، اطّلع على [سعر موقع إلكتروني في الجزائر](/blog/prix-site-web-algerie).'],
        },
      ],
      sources: [
        { label: 'web.dev: مقياس LCP وحدّ 2.5 ثانية (بالإنجليزية)', href: 'https://web.dev/articles/lcp' },
        { label: 'Google Search Central: تغيير عناوين الموقع (بالإنجليزية)', href: 'https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes' },
      ],
      cta: 'لنتحدث عن موقعك',
    },
  },
}
