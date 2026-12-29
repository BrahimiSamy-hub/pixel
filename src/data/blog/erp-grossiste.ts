import app from '@/assets/projects/azir/app-and-erp.webp'
import reveal from '@/assets/projects/azir/erp-reveal.webp'
import scan from '@/assets/projects/azir/the-scan.webp'
import type { Post } from './types'

// Facts: the Azir ParaPharm project page (src/data/projects-dev.ts). Screens show sample data. Advice price: catalog/dev.ts.
export const erpGrossiste: Post = {
  slug: 'erp-grossiste-algerie',
  category: 'web',
  service: 'dev',
  date: '2026-12-29',
  author: 'Samy Brahimi',
  image: reveal,
  href: '/developpement/devis?offre=erp',
  copy: {
    fr: {
      title: 'ERP pour grossiste en Algérie : quand quitter Excel, et par où commencer',
      seoTitle: 'ERP pour grossiste en Algérie : par où commencer',
      excerpt: 'Lots, dates de péremption, bons papier et crédits clients : ce qu’un ERP doit régler, à partir de notre travail pour Azir ParaPharm.',
      answer:
        'Un grossiste a besoin d’un ERP quand le stock, les ventes et l’argent ne sont plus d’accord entre eux. Commencez par le stock et les ventes, puis ajoutez les achats et la trésorerie. Un ERP sur mesure se chiffre sur devis, après l’étude de votre façon de travailler.',
      sections: [
        {
          h: 'Excel suffit-il encore ?',
          p: ['Excel n’est pas un problème en soi. Pour une seule personne et une centaine d’articles, il fait très bien le travail. Le changement devient utile quand vous reconnaissez votre semaine ici :'],
          list: [
            'deux personnes ont deux versions du même fichier',
            'vous vendez un produit que le dépôt n’a plus',
            'vous découvrez un lot périmé en faisant le ménage',
            'personne ne sait dire tout de suite combien un client vous doit',
            'le même bon est recopié deux ou trois fois',
          ],
        },
        {
          h: 'L’exemple d’Azir ParaPharm',
          p: ['Azir ParaPharm vend des produits de parapharmacie. Nous avons créé un ERP qui réunit ses achats, son stock, ses ventes et sa trésorerie, en français, en arabe et en anglais. Les écrans de cet article montrent des données d’exemple.'],
          after: ['Dans ce métier, compter les boîtes ne suffit pas. Deux boîtes du même produit peuvent avoir deux dates de péremption et deux prix d’achat. Il faut donc suivre chaque lot.'],
        },
        {
          h: 'La règle du lot qui périme en premier',
          p: ['Voici un exemple simple. Le dépôt a deux lots du même produit, et un client en commande 30.'],
          table: {
            head: ['Lot', 'Péremption', 'En stock', 'À sortir'],
            rows: [
              ['A', 'Mars 2027', '20', '20'],
              ['B', 'Novembre 2027', '50', '10'],
            ],
            note: 'Exemple inventé pour expliquer la règle.',
          },
          after: ['Sans aide, le magasinier prend le carton le plus proche, souvent le plus récent. L’ERP propose le lot A d’abord et signale ceux qui approchent de leur date.'],
        },
        {
          h: 'Les bons papier ne vont pas disparaître',
          p: [
            'Vos fournisseurs continueront à livrer avec un bon imprimé. Le recopier prend du temps et crée des erreurs.',
            'Dans l’ERP d’Azir, on prend le bon en photo et les lignes se remplissent dans un brouillon. Une personne vérifie, puis valide. Cette vérification est voulue : un chiffre mal lu ne doit jamais entrer seul dans le stock.',
          ],
          image: { src: scan, alt: 'Bon de livraison papier à côté de son brouillon dans l’ERP', caption: 'À droite le papier, à gauche le brouillon à vérifier. Données d’exemple.' },
        },
        {
          h: 'Qui voit quoi ?',
          p: ['Tout montrer à tout le monde est une erreur classique. Décidez-le avant de créer le moindre écran :'],
          table: {
            head: ['Rôle', 'A besoin de', 'N’a pas besoin de'],
            rows: [
              ['Dépôt', 'Lots, emplacements, bons', 'Marges'],
              ['Commercial', 'Stock, prix, clients', 'Prix d’achat'],
              ['Achats', 'Fournisseurs, réceptions', 'Trésorerie complète'],
              ['Comptabilité', 'Factures, paiements', 'Modifier le stock'],
            ],
            note: 'Un point de départ, à adapter à votre équipe.',
          },
        },
        {
          h: 'Par où commencer sans tout bloquer',
          p: ['Changer tout le même jour est le meilleur moyen de revenir à Excel au bout d’une semaine. Avancez dans cet ordre :'],
          steps: [
            'Nettoyez la liste des produits : un nom, une unité, un code.',
            'Faites un inventaire réel, lot par lot.',
            'Démarrez le stock et les ventes ensemble.',
            'Ajoutez les achats, puis la trésorerie.',
            'Reliez l’application ou le site quand l’équipe est à l’aise.',
          ],
          image: { src: app, alt: 'Une commande passée sur téléphone et la même dans l’ERP', caption: 'Dernière étape chez Azir : la commande du téléphone arrive dans l’ERP, où l’équipe l’approuve.' },
        },
        {
          h: 'Combien ça coûte ?',
          p: [
            'Nous n’affichons pas de prix, car il dépend des modules, du nombre d’utilisateurs et des données à reprendre. Méfiez-vous d’un prix donné avant toute question.',
            'Si vous hésitez encore, une heure de conseil coûte 4 000 DA. Elle peut aussi vous montrer qu’un logiciel du marché suffit. Voyez [le projet Azir en images](/portfolio/dev/erp-azir-parapharm). Et si vous tenez un restaurant, ce n’est pas un ERP qu’il vous faut, mais [une caisse POS](/blog/choisir-caisse-pos-algerie).',
          ],
        },
      ],
      cta: 'Parler de mon ERP',
    },
    en: {
      title: 'ERP for wholesalers in Algeria: when to leave Excel and where to start',
      seoTitle: 'ERP for Wholesalers in Algeria: Where to Start',
      excerpt: 'Lots, expiry dates, paper notes and customer credit: what an ERP has to solve, drawn from our work for Azir ParaPharm.',
      answer:
        'A wholesaler needs an ERP when stock, sales and money no longer agree. Start with stock and sales, then add purchasing and cash. A custom ERP is priced on quote, after studying how you work.',
      sections: [
        {
          h: 'Is Excel still enough?',
          p: ['Excel is not the problem. For one person and a hundred items, it does the job well. Changing makes sense when this sounds like your week:'],
          list: ['two people have two versions of the same file', 'you sell a product the warehouse has run out of', 'you find an expired lot while tidying up', 'nobody can say straight away how much a customer owes you', 'the same note is copied out two or three times'],
        },
        {
          h: 'The example of Azir ParaPharm',
          p: ['Azir ParaPharm sells parapharmacy products. We built an ERP that brings its purchasing, stock, sales and cash together, in French, Arabic and English. The screens in this article show sample data.'],
          after: ['In this trade, counting boxes is not enough. Two boxes of the same product can have two expiry dates and two purchase prices, so every lot has to be tracked.'],
        },
        {
          h: 'First to expire, first to leave',
          p: ['A simple example: the warehouse has two lots of one product and a customer orders 30.'],
          table: {
            head: ['Lot', 'Expires', 'In stock', 'To pick'],
            rows: [
              ['A', 'March 2027', '20', '20'],
              ['B', 'November 2027', '50', '10'],
            ],
            note: 'An invented example to explain the rule.',
          },
          after: ['Without help, people take the nearest carton, often the newest. The ERP suggests lot A first and flags the ones getting close to their date.'],
        },
        {
          h: 'Paper notes are not going away',
          p: [
            'Your suppliers will keep delivering with a printed note. Copying it takes time and creates mistakes.',
            'In Azir’s ERP, you photograph the note and the lines fill in as a draft. Someone checks it, then confirms. That check is deliberate: a misread number should never enter stock by itself.',
          ],
          image: { src: scan, alt: 'Paper delivery note next to its draft in the ERP', caption: 'The paper on the right, the draft to check on the left. Sample data.' },
        },
        {
          h: 'Who sees what?',
          p: ['Showing everything to everyone is a classic mistake. Decide this before designing any screen:'],
          table: {
            head: ['Role', 'Needs', 'Doesn’t need'],
            rows: [
              ['Warehouse', 'Lots, locations, notes', 'Margins'],
              ['Sales', 'Stock, prices, customers', 'Purchase prices'],
              ['Purchasing', 'Suppliers, deliveries', 'Full cash position'],
              ['Accounting', 'Invoices, payments', 'Editing stock'],
            ],
            note: 'A starting point to adapt to your team.',
          },
        },
        {
          h: 'Where to start without stopping work',
          p: ['Changing everything on the same day is the surest way back to Excel within a week. Go in this order:'],
          steps: ['Clean the product list: one name, one unit, one code.', 'Do a real stock count, lot by lot.', 'Start stock and sales together.', 'Add purchasing, then cash.', 'Connect the app or website once the team is comfortable.'],
          image: { src: app, alt: 'An order placed on a phone and the same order in the ERP', caption: 'The last step at Azir: an order from the phone reaches the ERP, where the team approves it.' },
        },
        {
          h: 'What does it cost?',
          p: [
            'We don’t publish a price because it depends on the modules, the number of users and the data to bring over. Be wary of a price given before any questions.',
            'Still unsure? An hour of advice costs 4,000 DA, and it may show that off-the-shelf software is enough. See [the Azir project in pictures](/portfolio/dev/erp-azir-parapharm). If you run a restaurant, you don’t need an ERP but [a POS](/blog/choisir-caisse-pos-algerie).',
          ],
        },
      ],
      cta: 'Talk about my ERP',
    },
    ar: {
      title: 'نظام ERP لتجار الجملة في الجزائر: متى تترك Excel ومن أين تبدأ؟',
      seoTitle: 'نظام ERP لتجار الجملة في الجزائر: من أين تبدأ؟',
      excerpt: 'الدفعات وتواريخ الانتهاء والوصولات الورقية وديون الزبائن: ما يجب أن يحلّه النظام، انطلاقًا من عملنا مع Azir ParaPharm.',
      answer:
        'يحتاج تاجر الجملة إلى نظام ERP عندما لا تتطابق أرقام المخزون والمبيعات والأموال. ابدأ بالمخزون والمبيعات ثم أضف المشتريات والخزينة. يُحدَّد سعر النظام الخاص بعد دراسة طريقة عملك.',
      sections: [
        {
          h: 'هل ما زال Excel كافيًا؟',
          p: ['ليس Excel هو المشكلة. لشخص واحد ومئة منتج يؤدي العمل جيدًا. يصبح التغيير مفيدًا إذا كان هذا يشبه أسبوعك:'],
          list: ['شخصان لديهما نسختان من الملف نفسه', 'تبيع منتجًا نفد من المستودع', 'تكتشف دفعة منتهية الصلاحية أثناء الترتيب', 'لا أحد يعرف فورًا كم يدين لك زبون', 'يُعاد نسخ الوصل نفسه مرتين أو ثلاثًا'],
        },
        {
          h: 'مثال Azir ParaPharm',
          p: ['تبيع Azir ParaPharm منتجات شبه صيدلانية. أنجزنا لها نظامًا يجمع المشتريات والمخزون والمبيعات والخزينة بالعربية والفرنسية والإنجليزية. تعرض شاشات هذا المقال بيانات للتوضيح.'],
          after: ['في هذا المجال لا يكفي عدّ العلب. قد تكون لعلبتين من المنتج نفسه تاريخا انتهاء وسعرا شراء مختلفان، لذلك يجب متابعة كل دفعة.'],
        },
        {
          h: 'الأقرب انتهاءً يخرج أولًا',
          p: ['مثال بسيط: في المستودع دفعتان من المنتج نفسه وطلب زبون 30 وحدة.'],
          table: {
            head: ['الدفعة', 'الانتهاء', 'المخزون', 'ما يخرج'],
            rows: [
              ['A', 'مارس 2027', '20', '20'],
              ['B', 'نوفمبر 2027', '50', '10'],
            ],
            note: 'مثال افتراضي لشرح القاعدة.',
          },
          after: ['دون مساعدة يأخذ العامل أقرب كرتون، وغالبًا ما يكون الأحدث. يقترح النظام الدفعة A أولًا وينبّه إلى الدفعات القريبة من تاريخها.'],
        },
        {
          h: 'الوصولات الورقية لن تختفي',
          p: [
            'سيواصل موردوك التسليم بوصل مطبوع. ونسخه يدويًا يأخذ وقتًا ويسبب أخطاء.',
            'في نظام Azir تُصوَّر الورقة فتمتلئ الأسطر في مسودة، ثم يراجعها شخص ويؤكدها. هذه المراجعة مقصودة: لا يجب أن يدخل رقم قُرئ خطأً إلى المخزون وحده.',
          ],
          image: { src: scan, alt: 'وصل تسليم ورقي بجانب مسودته في النظام', caption: 'الورقة على اليمين والمسودة للمراجعة على اليسار. بيانات للتوضيح.' },
        },
        {
          h: 'من يرى ماذا؟',
          p: ['إظهار كل شيء للجميع خطأ شائع. قرّر ذلك قبل تصميم أي شاشة:'],
          table: {
            head: ['الدور', 'يحتاج إلى', 'لا يحتاج إلى'],
            rows: [
              ['المستودع', 'الدفعات والأماكن والوصولات', 'هوامش الربح'],
              ['المبيعات', 'المخزون والأسعار والزبائن', 'أسعار الشراء'],
              ['المشتريات', 'الموردون والاستلام', 'الخزينة كاملة'],
              ['المحاسبة', 'الفواتير والمدفوعات', 'تعديل المخزون'],
            ],
            note: 'نقطة انطلاق تكيّفها مع فريقك.',
          },
        },
        {
          h: 'من أين تبدأ دون توقيف العمل؟',
          p: ['تغيير كل شيء في يوم واحد أسرع طريق للعودة إلى Excel بعد أسبوع. اتبع هذا الترتيب:'],
          steps: ['نظّف قائمة المنتجات: اسم واحد ووحدة واحدة ورمز واحد.', 'قم بجرد حقيقي دفعة بدفعة.', 'شغّل المخزون والمبيعات معًا.', 'أضف المشتريات ثم الخزينة.', 'اربط التطبيق أو الموقع عندما يرتاح الفريق للنظام.'],
          image: { src: app, alt: 'طلب من الهاتف والطلب نفسه في النظام', caption: 'آخر خطوة عند Azir: يصل طلب الهاتف إلى النظام فيوافق عليه الفريق.' },
        },
        {
          h: 'كم يكلّف؟',
          p: [
            'لا ننشر سعرًا لأنه يتوقف على الوحدات وعدد المستعملين والبيانات المطلوب نقلها. احذر من سعر يُعطى قبل طرح أي سؤال.',
            'ما زلت مترددًا؟ ساعة استشارة بـ4 000 دج، وقد تُظهر لك أن برنامجًا جاهزًا يكفي. شاهد [مشروع Azir بالصور](/portfolio/dev/erp-azir-parapharm). وإن كان لديك مطعم فأنت لا تحتاج إلى ERP بل إلى [نظام كاشير](/blog/choisir-caisse-pos-algerie).',
          ],
        },
      ],
      cta: 'لنتحدث عن نظامك',
    },
  },
}
