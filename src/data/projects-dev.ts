// Case studies of the apps, business software, websites and digital card, with the photos and words of their Instagram posts.
import azirApp from '@/assets/projects/azir/app-and-erp.webp'
import azirCover from '@/assets/projects/azir/cover.webp'
import azirDocs from '@/assets/projects/azir/from-order-to-delivery.webp'
import azirReveal from '@/assets/projects/azir/erp-reveal.webp'
import azirScan from '@/assets/projects/azir/the-scan.webp'
import blfCover from '@/assets/projects/bylafamille/cover.webp'
import blfHome1 from '@/assets/projects/bylafamille/home-v1.webp'
import blfHome2 from '@/assets/projects/bylafamille/home-v2.webp'
import blfPhones from '@/assets/projects/bylafamille/product-phones.webp'
import blfShop1 from '@/assets/projects/bylafamille/shop-v1.webp'
import blfShop2 from '@/assets/projects/bylafamille/shop-v2.webp'
import posChef from '@/assets/projects/caisse-pos/straight-to-the-chef.webp'
import posCover from '@/assets/projects/caisse-pos/cover.webp'
import posOffline from '@/assets/projects/caisse-pos/no-internet-no-stress.webp'
import posTaps from '@/assets/projects/caisse-pos/three-taps.webp'
import faimezCatalogue from '@/assets/projects/faimez/catalogue.webp'
import faimezColors from '@/assets/projects/faimez/eight-colors.webp'
import faimezCover from '@/assets/projects/faimez/cover.webp'
import faimezFilters from '@/assets/projects/faimez/filters.webp'
import faimezPhones from '@/assets/projects/faimez/phones.webp'
import appCover from '@/assets/projects/pixel-app/cover.webp'
import appHand from '@/assets/projects/pixel-app/hand-home.webp'
import appScan from '@/assets/projects/pixel-app/qr-scan.webp'
import appSeven from '@/assets/projects/pixel-app/seven-services.webp'
import appSteps from '@/assets/projects/pixel-app/three-steps.webp'
import cardCover from '@/assets/projects/pixel-card/cover.webp'
import cardHand from '@/assets/projects/pixel-card/hand.webp'
import cardPhones from '@/assets/projects/pixel-card/phones.webp'
import cardTable from '@/assets/projects/pixel-card/table.webp'
import waslaCall from '@/assets/projects/wasla-app/find-call-rate.webp'
import waslaCover from '@/assets/projects/wasla-app/cover.webp'
import waslaReveal from '@/assets/projects/wasla-app/app-reveal.webp'
import waslaSides from '@/assets/projects/wasla-app/two-sides-one-app.webp'
import siteCover from '@/assets/projects/wasla-site/cover.webp'
import siteReveal from '@/assets/projects/wasla-site/website-reveal.webp'
import siteScreens from '@/assets/projects/wasla-site/on-every-screen.webp'
import { l } from './project-text'
import type { Project } from './projects'

const same = (text: string) => l(text, text, text)
const client = (name: string) => ({ label: l('Client', 'Client', 'العميل'), value: same(name) })
const product = (name: string) => ({ label: l('Produit', 'Product', 'المنتج'), value: same(name) })
const mission = (fr: string, en: string, ar: string) => ({ label: l('Mission', 'Work', 'المهمة'), value: l(fr, en, ar) })
const languages = { label: l('Langues', 'Languages', 'اللغات'), value: l('Français, anglais, arabe', 'French, English, Arabic', 'الفرنسية والإنجليزية والعربية') }
const year = { label: l('Année', 'Year', 'السنة'), value: same('2026') }

const visible = l('Ce que vous voyez', 'What you see', 'ما تراه')
const behind = l('Ce qui travaille derrière', 'What works behind it', 'ما يعمل في الخلفية')
const easyToExtend = l('Facile à faire évoluer', 'Easy to extend', 'سهل التطوير')
const reactNative = l('Une seule app, pour iPhone et Android', 'One app for iPhone and Android', 'تطبيق واحد لـ iPhone وAndroid')
const faster = l('Des nouveautés plus vite', 'New features sooner', 'ميزات جديدة بسرعة أكبر')
const smooth = l('Des gestes et des animations fluides', 'Smooth gestures and animations', 'إيماءات وحركات سلسة')

export const faimezSite: Project = {
  slug: 'site-faimez',
  category: 'dev',
  group: 'web',
  number: '020',
  client: 'Faimez',
  year: '2026',
  kind: l('Site web', 'Website', 'موقع ويب'),
  title: l('Un coffre-fort,', 'One safe,', 'خزنة واحدة،'),
  accent: l('huit couleurs.', 'eight colours.', 'ثمانية ألوان.'),
  lead: l('Faimez propose des coffres-forts et des portes blindées à Batna. Son site aide à choisir le bon modèle avant de se déplacer.', 'Faimez offers safes and armoured doors in Batna. Its website helps people choose the right model before they visit.', 'تقدّم Faimez الخزائن الحديدية والأبواب المصفّحة في باتنة. يساعد موقعها على اختيار الطراز المناسب قبل التنقّل.'),
  meta: {
    title: l('Site web Faimez : coffres-forts à Batna', 'Faimez website: safes in Batna, Algeria', 'موقع Faimez: خزائن حديدية في باتنة'),
    description: l(
      'Le site que Pixel a créé pour Faimez : un catalogue de 55 modèles de coffres-forts, huit couleurs à essayer à l’écran et une demande de devis, en trois langues.',
      'The website Pixel built for Faimez: a catalogue of 55 safe models, eight colours to try on screen and a quote request, in three languages.',
      'الموقع الذي أنجزته Pixel لـ Faimez: كتالوج من 55 طرازًا من الخزائن، وثمانية ألوان للتجربة على الشاشة، وطلب عرض سعر، بثلاث لغات.',
    ),
  },
  shareTitle: 'Faimez website',
  cover: { src: faimezCover, alt: l('Le site Faimez sur un MacBook et un iPhone, à côté de deux clés en laiton', 'The Faimez website on a MacBook and an iPhone, next to two brass keys', 'موقع Faimez على MacBook وiPhone بجانب مفتاحين نحاسيين') },
  link: { href: 'https://faimez-drvm.vercel.app', label: l('Visiter le site', 'Visit the website', 'زيارة الموقع') },
  facts: [client('Faimez'), mission('Design et développement', 'Design and development', 'التصميم والتطوير'), languages, year],
  chapters: [
    {
      src: faimezCatalogue,
      alt: l('Le catalogue Faimez sur un MacBook', 'The Faimez catalogue on a MacBook', 'كتالوج Faimez على MacBook'),
      title: l('Choisir avant de se déplacer.', 'Choose before you visit.', 'اختر قبل أن تتنقّل.'),
      text: l('Du coffre de bureau à la chambre forte, chaque gamme a sa page, avec ses dimensions et son poids.', 'From the office safe to the strongroom, each range has its own page, with its dimensions and weight.', 'من خزنة المكتب إلى الغرفة المحصّنة، لكل تشكيلة صفحتها مع الأبعاد والوزن.'),
    },
    {
      src: faimezColors,
      alt: l('Le même coffre-fort en blanc, gris clair, gris foncé, noir, rouge, bleu clair, bleu nuit et brun', 'The same safe in white, light grey, dark grey, black, red, light blue, midnight blue and brown', 'الخزنة نفسها بالأبيض والرمادي الفاتح والرمادي الداكن والأسود والأحمر والأزرق الفاتح والأزرق الليلي والبني'),
      title: l('Touchez une couleur, le coffre change.', 'Tap a colour, the safe changes.', 'المس لونًا فتتغيّر الخزنة.'),
      text: l('Pas besoin d’imaginer : la photo prend aussitôt la teinte choisie.', 'No need to imagine it: the photo takes the chosen colour straight away.', 'لا حاجة إلى التخيّل: تأخذ الصورة اللون المختار فورًا.'),
      points: [
        l('Huit couleurs, et d’autres sur demande', 'Eight colours, and others on request', 'ثمانية ألوان، وأخرى عند الطلب'),
        l('Le coffre fermé, ouvert ou de côté', 'The safe closed, open or from the side', 'الخزنة مغلقة أو مفتوحة أو من الجانب'),
        l('Une demande de devis qui part avec le bon modèle', 'A quote request that carries the right model', 'طلب عرض سعر يصل مع الطراز الصحيح'),
      ],
    },
    {
      src: faimezFilters,
      alt: l('Les filtres et les gammes du catalogue Faimez', 'The filters and ranges of the Faimez catalogue', 'مرشّحات وتشكيلات كتالوج Faimez'),
      title: l('55 modèles, sans s’y perdre.', '55 models, without getting lost.', '55 طرازًا دون أن تضيع بينها.'),
      text: l('Le visiteur filtre par catégorie, par gamme ou par hauteur, ou tape directement le nom du modèle.', 'Visitors filter by category, range or height, or simply type the model name.', 'يرشّح الزائر حسب الفئة أو التشكيلة أو الارتفاع، أو يكتب اسم الطراز مباشرة.'),
    },
    {
      src: faimezPhones,
      alt: l('Trois pages du site Faimez sur iPhone, dont une en arabe', 'Three pages of the Faimez website on iPhone, one of them in Arabic', 'ثلاث صفحات من موقع Faimez على iPhone، إحداها بالعربية'),
      title: l('Tout le catalogue dans la poche.', 'The whole catalogue in your pocket.', 'الكتالوج كاملًا في جيبك.'),
      text: l('Les mêmes modèles et les mêmes informations, en français, en anglais et en arabe.', 'The same models and the same information, in French, English and Arabic.', 'الطرازات نفسها والمعلومات نفسها، بالفرنسية والإنجليزية والعربية.'),
      points: [l('Rendez-vous et WhatsApp toujours à portée du pouce', 'Appointments and WhatsApp always within thumb’s reach', 'حجز موعد وواتساب دائمًا في متناول الإبهام')],
    },
  ],
  colors: [
    { name: 'Bronze', hex: '#8A6119' },
    { name: 'Encre', hex: '#141414' },
    { name: 'Coquille', hex: '#EDEBE6' },
    { name: 'Acier', hex: '#DCDCD8' },
    { name: 'Blanc', hex: '#FFFFFF' },
  ],
  stack: [
    {
      title: visible,
      items: [
        { name: 'Next.js 16', icon: 'nextjs', benefit: l('S’ouvre vite', 'Opens fast', 'يفتح بسرعة') },
        { name: 'React 19', icon: 'react', benefit: l('Fluide à utiliser', 'Smooth to use', 'سلس في الاستعمال') },
        { name: 'Tailwind CSS 4', icon: 'tailwind', benefit: l('Beau sur tous les écrans', 'Looks good on every screen', 'جميل على كل الشاشات') },
        { name: 'TypeScript', icon: 'typescript', benefit: easyToExtend },
      ],
    },
  ],
  quoteHref: '/developpement/devis?offre=vitrine',
}

export const byLaFamille: Project = {
  slug: 'refonte-bylafamille',
  category: 'dev',
  group: 'web',
  number: '019',
  client: 'ByLaFamille',
  year: '2026',
  kind: l('Refonte de site web', 'Website redesign', 'إعادة تصميم موقع'),
  title: l('Même boutique,', 'Same shop,', 'المتجر نفسه،'),
  accent: l('nouveau départ.', 'new start.', 'بداية جديدة.'),
  lead: l('ByLaFamille vend de l’électroménager européen en Algérie. Nous avons redessiné toute sa boutique en ligne.', 'ByLaFamille sells European home appliances in Algeria. We redesigned its whole online shop.', 'تبيع ByLaFamille الأجهزة المنزلية الأوروبية في الجزائر. أعدنا تصميم متجرها الإلكتروني بالكامل.'),
  meta: {
    title: l('Refonte du site ByLaFamille : avant et après', 'ByLaFamille website redesign: before and after', 'إعادة تصميم موقع ByLaFamille: قبل وبعد'),
    description: l(
      'Refonte d’une boutique en ligne en Algérie : le site ByLaFamille avant et après, avec les gains mesurés en vitesse, en référencement et en accessibilité.',
      'An online shop redesign in Algeria: the ByLaFamille website before and after, with measured gains in speed, SEO and accessibility.',
      'إعادة تصميم متجر إلكتروني في الجزائر: موقع ByLaFamille قبل وبعد، مع تحسّن مُقاس في السرعة ومحركات البحث وسهولة الوصول.',
    ),
  },
  shareTitle: 'Website redesign',
  cover: { src: blfCover, alt: l('Le nouveau site ByLaFamille sur un MacBook et un iPhone', 'The new ByLaFamille website on a MacBook and an iPhone', 'موقع ByLaFamille الجديد على MacBook وiPhone') },
  link: { href: 'https://by-lafamille.com', label: l('Visiter le site', 'Visit the website', 'زيارة الموقع') },
  facts: [client('ByLaFamille'), mission('Refonte, design et développement', 'Redesign, design and development', 'إعادة التصميم والتطوير'), languages, year],
  compares: [
    {
      title: l('Tout se voit dès l’arrivée.', 'Everything shows from the start.', 'كل شيء ظاهر منذ البداية.'),
      text: l('Avant, une seule offre remplissait l’écran. Maintenant, on voit aussi les promotions, une marque et les conditions de livraison.', 'Before, a single offer filled the screen. Now you also see the deals, a brand and the delivery terms.', 'من قبل كان عرض واحد يملأ الشاشة. الآن ترى أيضًا العروض وعلامة تجارية وشروط التوصيل.'),
      before: blfHome1,
      after: blfHome2,
    },
    {
      title: l('Trouver le bon produit, plus vite.', 'Find the right product, faster.', 'اعثر على المنتج المناسب أسرع.'),
      text: l('Les filtres étaient dans un panneau à ouvrir. Sur ordinateur, ils restent maintenant à côté des produits.', 'The filters were in a panel you had to open. On desktop, they now stay beside the products.', 'كانت المرشّحات داخل لوحة يجب فتحها. على الحاسوب أصبحت الآن بجانب المنتجات.'),
      before: blfShop1,
      after: blfShop2,
    },
  ],
  chapters: [
    {
      src: blfPhones,
      alt: l('La même page produit sur deux iPhone : l’ancienne à gauche, la nouvelle à droite', 'The same product page on two iPhones: the old one on the left, the new one on the right', 'صفحة المنتج نفسها على هاتفي iPhone: القديمة يسارًا والجديدة يمينًا'),
      title: l('Sur téléphone, prêt à acheter.', 'On a phone, ready to buy.', 'على الهاتف، جاهز للشراء.'),
      text: l('À gauche l’ancienne page, à droite la nouvelle, pour le même robot pâtissier.', 'The old page on the left, the new one on the right, for the same stand mixer.', 'الصفحة القديمة يسارًا والجديدة يمينًا، للعجّانة نفسها.'),
      points: [
        l('La photo entière dès l’ouverture', 'The whole photo as soon as it opens', 'الصورة كاملة فور الفتح'),
        l('Le prix et le bouton d’achat toujours visibles', 'Price and buy button always in view', 'السعر وزر الشراء ظاهران دائمًا'),
        l('Une barre de navigation à portée du pouce', 'A navigation bar within thumb’s reach', 'شريط تنقّل في متناول الإبهام'),
      ],
    },
  ],
  results: {
    rows: [
      { label: l('Vitesse sur téléphone, sur 100', 'Speed on a phone, out of 100', 'السرعة على الهاتف، من 100'), before: same('60'), after: same('89') },
      { label: l('Référencement, sur 100', 'SEO, out of 100', 'تحسين محركات البحث، من 100'), before: same('83'), after: same('100') },
      { label: l('Accessibilité, sur 100', 'Accessibility, out of 100', 'سهولة الوصول، من 100'), before: same('85'), after: same('100') },
      { label: l('Affichage du contenu principal, en 4G lente', 'Main content shown, on slow 4G', 'ظهور المحتوى الرئيسي، على 4G بطيء'), before: l('11,2 s', '11.2 s', '11.2 ث'), after: l('3,8 s', '3.8 s', '3.8 ث') },
      { label: l('Poids de la page d’accueil', 'Home page weight', 'حجم الصفحة الرئيسية'), before: l('2,1 Mo', '2.1 MB', '2.1 م.ب'), after: l('0,9 Mo', '0.9 MB', '0.9 م.ب') },
    ],
    note: l(
      'Page d’accueil, test Lighthouse sur téléphone, décembre 2026. Valeur médiane de trois tests, les deux versions sur le même ordinateur, sans outils publicitaires.',
      'Home page, Lighthouse phone test, December 2026. Median of three tests, both versions on the same computer, without advertising trackers.',
      'الصفحة الرئيسية، اختبار Lighthouse للهاتف، ديسمبر 2026. القيمة الوسطى لثلاثة اختبارات، النسختان على الحاسوب نفسه ودون أدوات إعلانية.',
    ),
  },
  colors: [
    { name: 'Marine', hex: '#171D66' },
    { name: 'Safran', hex: '#FFC23D' },
    { name: 'Brume', hex: '#ECEEFA' },
    { name: 'Promo', hex: '#C41F2B' },
    { name: 'Stock', hex: '#0A6C78' },
  ],
  stack: [
    {
      title: visible,
      items: [
        { name: 'Next.js 16', icon: 'nextjs', benefit: l('S’ouvre vite', 'Opens fast', 'يفتح بسرعة') },
        { name: 'React 19', icon: 'react', benefit: l('Fluide à utiliser', 'Smooth to use', 'سلس في الاستعمال') },
        { name: 'Motion', icon: 'framer', benefit: l('Des rayons qui glissent sous le doigt', 'Product rows that glide under your finger', 'صفوف منتجات تنزلق تحت الإصبع') },
      ],
    },
  ],
  quoteHref: '/developpement/devis?offre=ecommerce',
}

export const waslaSite: Project = {
  slug: 'site-wasla',
  category: 'dev',
  group: 'web',
  number: '018',
  client: 'Wasla',
  year: '2026',
  kind: l('Site web', 'Website', 'موقع ويب'),
  title: l('Wasla, l’annuaire', 'Wasla, the directory', 'Wasla، دليل'),
  accent: l('des artisans.', 'of tradespeople.', 'الحرفيين.'),
  lead: l('On choisit un métier, puis sa wilaya, et on compare des professionnels vérifiés.', 'Choose a trade, then your wilaya, and compare verified professionals.', 'اختر الحرفة ثم ولايتك، وقارن بين مهنيين موثّقين.'),
  meta: {
    title: l('Site web Wasla : annuaire d’artisans en Algérie', 'Wasla website: a directory of tradespeople', 'موقع Wasla: دليل الحرفيين في الجزائر'),
    description: l(
      'Le site que Pixel a créé pour Wasla : trouver un artisan vérifié en Algérie, comparer les prix et les avis, sur ordinateur comme sur téléphone.',
      'The website Pixel built for Wasla: find a verified tradesperson in Algeria and compare prices and reviews, on desktop and phone.',
      'الموقع الذي أنجزته Pixel لـ Wasla: اعثر على حرفي موثّق في الجزائر وقارن الأسعار والتقييمات، على الحاسوب والهاتف.',
    ),
  },
  shareTitle: 'Wasla website',
  cover: { src: siteCover, alt: l('Le site Wasla sur un MacBook et un iPhone', 'The Wasla website on a MacBook and an iPhone', 'موقع Wasla على MacBook وiPhone') },
  link: { href: 'https://waslanetwork.dz', label: l('Visiter le site', 'Visit the website', 'زيارة الموقع') },
  facts: [client('Wasla'), mission('Design et développement', 'Design and development', 'التصميم والتطوير'), languages, year],
  chapters: [
    {
      src: siteReveal,
      alt: l('L’annuaire Wasla sur un MacBook', 'The Wasla directory on a MacBook', 'دليل Wasla على MacBook'),
      title: l('Trouver un bon artisan, sans y passer la semaine.', 'Find a good tradesperson without losing a week.', 'اعثر على حرفي جيد دون أن تضيع أسبوعًا.'),
      text: l('Plombier, électricien, peintre : tous les métiers au même endroit. Gratuit pour les particuliers.', 'Plumber, electrician, painter: every trade in one place. Free for customers.', 'سبّاك وكهربائي ودهّان: كل الحرف في مكان واحد. مجاني للزبائن.'),
    },
    {
      src: siteScreens,
      alt: l('Trois pages du site Wasla sur iPhone', 'Three pages of the Wasla website on iPhone', 'ثلاث صفحات من موقع Wasla على iPhone'),
      title: l('Sur téléphone, rien ne se perd.', 'On a phone, nothing is lost.', 'على الهاتف، لا شيء يضيع.'),
      text: l('Les mêmes services et les mêmes tarifs, dans une page faite pour le pouce.', 'The same services and the same prices, on a page made for your thumb.', 'الخدمات نفسها والأسعار نفسها، في صفحة مصمّمة للإبهام.'),
      points: [
        l('Demandez avec vos mots, en français, en arabe ou en darija', 'Ask in your own words, in French, Arabic or Darija', 'اطلب بكلماتك، بالفرنسية أو العربية أو الدارجة'),
        l('Comparez les prix, les avis et les profils', 'Compare prices, reviews and profiles', 'قارن الأسعار والتقييمات والملفات'),
        l('Choisissez, et discutez avec votre artisan', 'Choose, and chat with your tradesperson', 'اختر وتحدّث مع الحرفي'),
      ],
    },
  ],
  colors: [
    { name: 'Lagon', hex: '#00829B' },
    { name: 'Ciel', hex: '#1E9FE0' },
    { name: 'Abricot', hex: '#FF9A62' },
    { name: 'Nuit', hex: '#0F172A' },
    { name: 'Brume', hex: '#F8FAFC' },
  ],
  stack: [
    {
      title: visible,
      items: [
        { name: 'Next.js 16', icon: 'nextjs', benefit: l('S’ouvre vite', 'Opens fast', 'يفتح بسرعة') },
        { name: 'React 19', icon: 'react', benefit: l('Fluide à utiliser', 'Smooth to use', 'سلس في الاستعمال') },
        { name: 'Tailwind CSS 4', icon: 'tailwind', benefit: l('Beau sur tous les écrans', 'Looks good on every screen', 'جميل على كل الشاشات') },
        { name: 'Framer Motion', icon: 'framer', benefit: l('Bouge en douceur', 'Moves gently', 'حركة ناعمة') },
      ],
    },
  ],
  quoteHref: '/developpement/devis?offre=vitrine',
}

export const pixelApp: Project = {
  slug: 'application-pixel',
  category: 'dev',
  group: 'app',
  number: '002',
  client: 'Pixel Creative Agency',
  year: '2026',
  kind: l('Application mobile', 'Mobile app', 'تطبيق جوال'),
  title: l('Toute l’agence', 'The whole agency', 'الوكالة كلها'),
  accent: l('dans votre poche.', 'in your pocket.', 'في جيبك.'),
  lead: l('Choisissez un service, voyez le prix, envoyez votre demande. Gratuite, sur iPhone et Android.', 'Choose a service, see the price, send your request. Free on iPhone and Android.', 'اختر خدمة، شاهد السعر، أرسل طلبك. مجاني على iPhone وAndroid.'),
  meta: {
    title: l('Application mobile Pixel : étude de cas', 'The Pixel mobile app: case study', 'تطبيق Pixel للجوال: دراسة حالة'),
    description: l(
      'Comment Pixel a créé son application iPhone et Android : sept services, les prix, les demandes sur WhatsApp et la carte de visite digitale.',
      'How Pixel built its iPhone and Android app: seven services, prices, WhatsApp requests and the digital business card.',
      'كيف أنجزت Pixel تطبيقها على iPhone وAndroid: سبع خدمات والأسعار والطلبات عبر واتساب وبطاقة الزيارة الرقمية.',
    ),
  },
  shareTitle: 'The Pixel mobile app',
  cover: { src: appCover, alt: l('Trois écrans de l’application Pixel sur iPhone', 'Three screens of the Pixel app on iPhone', 'ثلاث شاشات من تطبيق Pixel على iPhone') },
  link: { href: '/application', label: l('Télécharger l’app', 'Get the app', 'حمّل التطبيق') },
  facts: [client('Pixel Creative Agency'), mission('Design et développement', 'Design and development', 'التصميم والتطوير'), languages, year],
  chapters: [
    {
      src: appHand,
      alt: l('L’accueil de l’application Pixel, dans une main', 'The Pixel app home screen, held in a hand', 'الشاشة الرئيسية لتطبيق Pixel في اليد'),
      title: l('L’agence, à portée de main.', 'The agency at your fingertips.', 'الوكالة في متناول يدك.'),
      text: l('Les services, les réalisations et votre carte de visite digitale, dans une seule application.', 'Services, past work and your digital business card, in a single app.', 'الخدمات والأعمال وبطاقة زيارتك الرقمية في تطبيق واحد.'),
    },
    {
      src: appSteps,
      alt: l('Trois iPhone : le service, le prix, la demande', 'Three iPhones: the service, the price, the request', 'ثلاثة هواتف iPhone: الخدمة والسعر والطلب'),
      title: l('Trois étapes.', 'Three steps.', 'ثلاث خطوات.'),
      text: l('Pas de longue discussion pour connaître un prix.', 'No long conversation just to get a price.', 'لا حاجة إلى نقاش طويل لمعرفة السعر.'),
      points: [
        l('Choisissez un service', 'Choose a service', 'اختر خدمة'),
        l('Voyez le prix ou l’estimation', 'See the price or the estimate', 'شاهد السعر أو التقدير'),
        l('Envoyez votre demande sur WhatsApp', 'Send your request on WhatsApp', 'أرسل طلبك عبر واتساب'),
      ],
    },
    {
      src: appScan,
      alt: l('Un iPhone scanne la carte de visite digitale d’un autre', 'One iPhone scans another’s digital business card', 'هاتف iPhone يمسح بطاقة زيارة رقمية من هاتف آخر'),
      title: l('Votre carte de visite, en un scan.', 'Your business card in one scan.', 'بطاقة زيارتك بمسحة واحدة.'),
      text: l('Un QR code, et votre client enregistre votre contact.', 'One QR code, and your customer saves your contact.', 'رمز QR واحد، ويحفظ زبونك جهة اتصالك.'),
    },
    {
      src: appSeven,
      alt: l('Les sept services dans l’application Pixel', 'The seven services in the Pixel app', 'الخدمات السبع في تطبيق Pixel'),
      title: l('Sept services, une seule application.', 'Seven services, one app.', 'سبع خدمات في تطبيق واحد.'),
      text: l('Creative, Photo Lab, Dev, Events, Enseigne, Sounds et Tapini.', 'Creative, Photo Lab, Dev, Events, Enseigne, Sounds and Tapini.', 'Creative وPhoto Lab وDev وEvents وEnseigne وSounds وTapini.'),
    },
  ],
  stack: [
    {
      title: visible,
      items: [
        { name: 'React Native 0.88', icon: 'react', benefit: reactNative },
        { name: 'Expo 58', icon: 'expo', benefit: faster },
        { name: 'TypeScript 6', icon: 'typescript', benefit: easyToExtend },
        { name: 'Reanimated 4', benefit: smooth },
      ],
    },
    {
      title: behind,
      items: [
        { name: 'Node.js', icon: 'nodejs', benefit: l('Les mêmes prix que sur le site', 'The same prices as on the website', 'الأسعار نفسها كما في الموقع') },
        { name: 'PostgreSQL', icon: 'postgresql', benefit: l('Garde vos données', 'Stores your data', 'يحفظ بياناتك') },
      ],
    },
  ],
  quoteHref: '/developpement/devis?offre=mobile',
}

export const waslaApp: Project = {
  slug: 'application-wasla',
  category: 'dev',
  group: 'app',
  number: '006',
  client: 'Wasla',
  year: '2026',
  kind: l('Application mobile', 'Mobile app', 'تطبيق جوال'),
  title: l('Un artisan vérifié,', 'A verified tradesperson,', 'حرفي موثّق،'),
  accent: l('près de chez vous.', 'near you.', 'بالقرب منك.'),
  lead: l('Wasla met en relation les particuliers et les artisans, partout en Algérie.', 'Wasla connects customers and tradespeople all over Algeria.', 'يربط Wasla بين الزبائن والحرفيين في كل أنحاء الجزائر.'),
  meta: {
    title: l('Application Wasla : trouver un artisan en Algérie', 'Wasla app: find a tradesperson in Algeria', 'تطبيق Wasla: اعثر على حرفي في الجزائر'),
    description: l(
      'L’application iPhone et Android que Pixel a créée pour Wasla : un assistant qui comprend le besoin, des artisans vérifiés et l’appel dans l’app.',
      'The iPhone and Android app Pixel built for Wasla: an assistant that understands the need, verified tradespeople and in-app calls.',
      'تطبيق iPhone وAndroid الذي أنجزته Pixel لـ Wasla: مساعد يفهم حاجتك وحرفيون موثّقون واتصال من داخل التطبيق.',
    ),
  },
  shareTitle: 'The Wasla mobile app',
  cover: { src: waslaCover, alt: l('Trois écrans de l’application Wasla sur iPhone', 'Three screens of the Wasla app on iPhone', 'ثلاث شاشات من تطبيق Wasla على iPhone') },
  link: { href: 'https://apps.apple.com/app/id6760976544', label: l('Voir sur l’App Store', 'See on the App Store', 'شاهد على App Store') },
  facts: [client('Wasla'), mission('Design et développement', 'Design and development', 'التصميم والتطوير'), languages, year],
  chapters: [
    {
      src: waslaReveal,
      alt: l('L’accueil de Wasla dans une main, devant un évier', 'The Wasla home screen in a hand, by a sink', 'الشاشة الرئيسية لـ Wasla في اليد أمام حوض المطبخ'),
      title: l('Une fuite sous l’évier ? Écrivez-le.', 'A leak under the sink? Just write it.', 'تسرّب تحت الحوض؟ اكتب ذلك.'),
      text: l('« Plombier à Batna » : l’assistant comprend le métier et montre les prestataires.', '“Plumber in Batna”: the assistant understands the trade and shows who can help.', '«سبّاك في باتنة»: يفهم المساعد الحرفة ويعرض مقدّمي الخدمة.'),
    },
    {
      src: waslaCall,
      alt: l('Trois iPhone : les profils, l’appel, les avis', 'Three iPhones: profiles, the call, reviews', 'ثلاثة هواتف iPhone: الملفات والاتصال والتقييمات'),
      title: l('Trouver, appeler, noter.', 'Find, call, rate.', 'ابحث، اتصل، قيّم.'),
      text: l('Tout se passe dans l’application, du premier contact à l’avis.', 'It all happens in the app, from first contact to the review.', 'كل شيء داخل التطبيق، من أول تواصل إلى التقييم.'),
      points: [
        l('Des prestataires vérifiés, avec leurs travaux et leurs avis', 'Verified professionals, with their work and reviews', 'مهنيون موثّقون مع أعمالهم وتقييماتهم'),
        l('L’appel se fait dans l’app, sans donner votre numéro', 'Calls are made in the app, without sharing your number', 'الاتصال من داخل التطبيق دون إعطاء رقمك'),
        l('Votre avis aide les suivants', 'Your review helps the next person', 'تقييمك يساعد من بعدك'),
      ],
    },
    {
      src: waslaSides,
      alt: l('Le client et l’artisan, chacun avec l’application Wasla', 'The customer and the tradesperson, each with the Wasla app', 'الزبون والحرفي، كلٌّ مع تطبيق Wasla'),
      title: l('Deux côtés, une seule application.', 'Two sides, one app.', 'طرفان وتطبيق واحد.'),
      text: l('Le client décrit le travail et son budget. L’artisan répond aux demandes de sa zone.', 'The customer describes the job and the budget. The tradesperson answers requests nearby.', 'يصف الزبون العمل وميزانيته، ويرد الحرفي على طلبات منطقته.'),
    },
  ],
  stack: [
    {
      title: l('Sous le capot', 'Under the hood', 'ما وراء التطبيق'),
      items: [
        { name: 'React Native', icon: 'react', benefit: reactNative },
        { name: 'Expo', icon: 'expo', benefit: faster },
        { name: 'TypeScript', icon: 'typescript', benefit: easyToExtend },
        { name: 'LiveKit', benefit: l('Les appels vocaux dans l’app', 'Voice calls in the app', 'مكالمات صوتية داخل التطبيق') },
      ],
    },
  ],
  quoteHref: '/developpement/devis?offre=mobile',
}

export const azirErp: Project = {
  slug: 'erp-azir-parapharm',
  category: 'dev',
  group: 'software',
  number: '004',
  client: 'Azir ParaPharm',
  year: '2026',
  kind: l('ERP sur mesure', 'Custom ERP', 'نظام ERP مخصّص'),
  title: l('Toute l’entreprise', 'The whole company', 'الشركة كلها'),
  accent: l('sur un écran.', 'on one screen.', 'على شاشة واحدة.'),
  lead: l('Achats, stock, ventes et trésorerie, réunis dans un logiciel fait pour la parapharmacie.', 'Purchasing, stock, sales and cash, brought together in software made for a parapharmacy business.', 'المشتريات والمخزون والمبيعات والخزينة في برنامج مصمّم لمستلزمات الصيدلة.'),
  meta: {
    title: l('ERP Azir ParaPharm : logiciel sur mesure', 'Azir ParaPharm ERP: custom software', 'نظام ERP لـ Azir ParaPharm: برنامج مخصّص'),
    description: l(
      'L’ERP que Pixel a créé pour Azir ParaPharm : achats, stock par lot, ventes, trésorerie, scan des bons et commandes venues de l’application.',
      'The ERP Pixel built for Azir ParaPharm: purchasing, lot-based stock, sales, cash, delivery-note scanning and orders from the app.',
      'نظام ERP الذي أنجزته Pixel لـ Azir ParaPharm: المشتريات والمخزون حسب الدفعات والمبيعات والخزينة ومسح الوصولات وطلبات التطبيق.',
    ),
  },
  shareTitle: 'Azir ParaPharm ERP',
  cover: { src: azirCover, alt: l('L’ERP Azir ParaPharm sur un ordinateur', 'The Azir ParaPharm ERP on a computer', 'نظام Azir ParaPharm على حاسوب') },
  facts: [client('Azir ParaPharm'), mission('ERP sur mesure', 'Custom ERP', 'نظام ERP مخصّص'), languages, year],
  chapters: [
    {
      src: azirReveal,
      alt: l('Le tableau de bord de l’ERP sur un iMac', 'The ERP dashboard on an iMac', 'لوحة تحكم النظام على iMac'),
      title: l('Tout se voit d’un coup d’œil.', 'Everything at a glance.', 'كل شيء من نظرة واحدة.'),
      text: l('Le tableau de bord réunit les ventes, les achats et l’argent. Les noms et les chiffres montrés sont des exemples.', 'The dashboard brings together sales, purchases and money. The names and figures shown are examples.', 'تجمع لوحة التحكم المبيعات والمشتريات والأموال. الأسماء والأرقام المعروضة أمثلة.'),
    },
    {
      src: azirDocs,
      alt: l('Trois documents imprimés par l’ERP', 'Three documents printed by the ERP', 'ثلاث وثائق مطبوعة من النظام'),
      title: l('De la réception à la livraison.', 'From receipt to delivery.', 'من الاستلام إلى التسليم.'),
      text: l('Chaque étape a son document, prêt à imprimer.', 'Every step has its document, ready to print.', 'لكل خطوة وثيقتها الجاهزة للطباعة.'),
      points: [
        l('Chaque lot suivi : quantité, prix et date de péremption', 'Every lot tracked: quantity, price and expiry date', 'متابعة كل دفعة: الكمية والسعر وتاريخ الانتهاء'),
        l('Les lots bientôt périmés sont signalés', 'Lots close to expiry are flagged', 'تنبيه للدفعات القريبة من الانتهاء'),
        l('Celui qui périme le plus tôt part en premier', 'The first to expire is the first to leave', 'الأقرب انتهاءً يخرج أولًا'),
      ],
    },
    {
      src: azirScan,
      alt: l('Un bon papier à côté de son brouillon dans l’ERP', 'A paper note next to its draft in the ERP', 'وصل ورقي بجانب مسودته في النظام'),
      title: l('Un bon papier devient un brouillon.', 'A paper note becomes a draft.', 'وصل ورقي يصبح مسودة.'),
      text: l('Prenez-le en photo : les lignes se remplissent. Vous vérifiez, puis vous validez.', 'Take a photo: the lines fill in. You check, then confirm.', 'التقط صورة فتمتلئ الأسطر. تراجعها ثم تؤكد.'),
    },
    {
      src: azirApp,
      alt: l('Une commande sur téléphone, et la même dans l’ERP', 'An order on a phone, and the same one in the ERP', 'طلب على الهاتف والطلب نفسه في النظام'),
      title: l('L’application parle à l’ERP.', 'The app talks to the ERP.', 'التطبيق متصل بالنظام.'),
      text: l('Le client commande sur son téléphone, la commande arrive dans l’ERP, l’équipe l’approuve et la livraison commence.', 'The customer orders by phone, the order reaches the ERP, the team approves it and delivery begins.', 'يطلب الزبون من هاتفه، يصل الطلب إلى النظام، يوافق عليه الفريق ويبدأ التوصيل.'),
      points: [
        l('Chacun ses droits : achats, commercial, comptabilité, dépôt', 'Access by role: purchasing, sales, accounting, warehouse', 'لكلٍّ صلاحياته: المشتريات والمبيعات والمحاسبة والمستودع'),
        l('Tout est noté : qui a fait quoi, et quand', 'Everything is logged: who did what, and when', 'كل شيء مسجّل: من فعل ماذا ومتى'),
      ],
    },
  ],
  quoteHref: '/developpement/devis?offre=erp',
}

export const caissePos: Project = {
  slug: 'caisse-pos',
  category: 'dev',
  group: 'software',
  number: '005',
  client: 'Pixel Creative Agency',
  label: 'Caisse POS',
  year: '2026',
  kind: l('Logiciel de caisse', 'Point-of-sale software', 'برنامج صندوق'),
  title: l('Une caisse prête', 'A till ready', 'صندوق جاهز'),
  accent: l('pour le coup de feu.', 'for the rush.', 'لساعة الذروة.'),
  lead: l('Notre logiciel pour restaurants, fast-foods, pizzerias et cafés. Il continue même sans internet.', 'Our software for restaurants, fast food, pizzerias and cafés. It keeps going even without internet.', 'برنامجنا للمطاعم والوجبات السريعة والبيتزا والمقاهي. يعمل حتى بدون إنترنت.'),
  meta: {
    title: l('Caisse POS pour restaurants : étude de cas', 'Restaurant POS software: case study', 'نظام صندوق للمطاعم: دراسة حالة'),
    description: l(
      'La caisse que Pixel a créée pour la restauration en Algérie : vente en trois gestes, écran cuisine, stock, rapports, et le service continue sans internet.',
      'The till Pixel built for restaurants in Algeria: sales in three taps, a kitchen screen, stock and reports, and it works offline.',
      'الصندوق الذي أنجزته Pixel للمطاعم في الجزائر: بيع بثلاث لمسات وشاشة مطبخ ومخزون وتقارير، ويعمل بدون إنترنت.',
    ),
  },
  shareTitle: 'Restaurant POS software',
  cover: { src: posCover, alt: l('La Caisse POS, son imprimante de tickets et un burger', 'The POS till, its receipt printer and a burger', 'نظام الصندوق مع طابعة التذاكر وبرغر') },
  link: { href: '/caisse-pos', label: l('Découvrir la caisse', 'Discover the till', 'اكتشف الصندوق') },
  facts: [product('Caisse POS'), mission('Design et développement', 'Design and development', 'التصميم والتطوير'), { label: l('Langues', 'Languages', 'اللغات'), value: l('Français, arabe', 'French, Arabic', 'الفرنسية والعربية') }, year],
  chapters: [
    {
      src: posTaps,
      alt: l('Le paiement en espèces sur l’écran de la caisse', 'A cash payment on the till screen', 'الدفع نقدًا على شاشة الصندوق'),
      title: l('Un plat, le montant, le ticket.', 'A dish, the amount, the receipt.', 'طبق، مبلغ، تذكرة.'),
      text: l('La monnaie à rendre s’affiche toute seule. Sur place, à emporter ou en livraison.', 'The change due appears by itself. Dine-in, takeaway or delivery.', 'يظهر الباقي تلقائيًا. في المكان أو للأخذ أو للتوصيل.'),
    },
    {
      src: posChef,
      alt: l('L’écran cuisine au-dessus du passe', 'The kitchen screen above the pass', 'شاشة المطبخ فوق منضدة التسليم'),
      title: l('Du comptoir à la cuisine.', 'From the counter to the kitchen.', 'من الواجهة إلى المطبخ.'),
      text: l('Le chef voit chaque commande sur son écran, et le comptoir sait quand elle est prête.', 'The chef sees each order on screen, and the counter knows when it is ready.', 'يرى الطاهي كل طلب على شاشته، وتعرف الواجهة متى يصبح جاهزًا.'),
    },
    {
      src: posOffline,
      alt: l('Le tableau de bord de la Caisse POS', 'The POS dashboard', 'لوحة تحكم نظام الصندوق'),
      title: l('La connexion coupe ? Le service continue.', 'Connection down? Service goes on.', 'انقطع الاتصال؟ الخدمة مستمرة.'),
      text: l('Tout est enregistré sur votre ordinateur, avec une copie automatique toutes les 2 heures. Le restaurant et les chiffres montrés sont des exemples.', 'Everything is saved on your computer, with an automatic copy every 2 hours. The restaurant and figures shown are examples.', 'كل شيء محفوظ على حاسوبك مع نسخة تلقائية كل ساعتين. المطعم والأرقام المعروضة أمثلة.'),
      points: [
        l('Les tables : libres, occupées ou réservées', 'Tables: free, taken or booked', 'الطاولات: شاغرة أو مشغولة أو محجوزة'),
        l('Chaque vente retire les ingrédients du stock', 'Each sale takes its ingredients out of stock', 'كل عملية بيع تخصم المكونات من المخزون'),
        l('Vos ventes et votre marge, chaque jour', 'Your sales and margin, every day', 'مبيعاتك وهامش ربحك كل يوم'),
      ],
    },
  ],
  quoteHref: '/developpement/devis?offre=pos',
}

export const pixelCard: Project = {
  slug: 'carte-digitale-pixel',
  category: 'dev',
  group: 'card',
  number: '017',
  client: 'Pixel Creative Agency',
  year: '2026',
  kind: l('Carte de visite digitale', 'Digital business card', 'بطاقة زيارة رقمية'),
  title: l('Un geste,', 'One tap,', 'لمسة واحدة،'),
  accent: l('un contact.', 'one contact.', 'وجهة اتصال.'),
  lead: l('On approche la carte ou on scanne le QR code, et la fiche s’ouvre. Rien à installer.', 'Tap the card or scan the QR code, and the page opens. Nothing to install.', 'قرّب البطاقة أو امسح رمز QR فتُفتح الصفحة. لا شيء للتثبيت.'),
  meta: {
    title: l('Carte de visite digitale Pixel : étude de cas', 'Pixel digital business card: case study', 'بطاقة Pixel الرقمية: دراسة حالة'),
    description: l(
      'La carte de visite digitale de l’agence Pixel : NFC et QR code, appel, WhatsApp, itinéraire et réseaux au même endroit, en trois langues.',
      'Pixel’s own digital business card: NFC and QR code, call, WhatsApp, directions and social links in one place, in three languages.',
      'بطاقة الزيارة الرقمية لوكالة Pixel: NFC ورمز QR، واتصال وواتساب واتجاهات وشبكات في مكان واحد، بثلاث لغات.',
    ),
  },
  shareTitle: 'Digital business card',
  cover: { src: cardCover, alt: l('La carte digitale Pixel sur un iPhone, à côté de cartes imprimées', 'The Pixel digital card on an iPhone, next to printed cards', 'بطاقة Pixel الرقمية على iPhone بجانب بطاقات مطبوعة') },
  link: { href: '/c/pixel', plain: true, label: l('Ouvrir notre carte', 'Open our card', 'افتح بطاقتنا') },
  facts: [client('Pixel Creative Agency'), mission('Carte NFC et QR code', 'NFC card and QR code', 'بطاقة NFC ورمز QR'), languages, year],
  chapters: [
    {
      src: cardHand,
      alt: l('Une carte NFC approchée d’un iPhone', 'An NFC card held near an iPhone', 'بطاقة NFC بالقرب من iPhone'),
      title: l('Tout est là.', 'It’s all there.', 'كل شيء هنا.'),
      text: l('Appel, WhatsApp, itinéraire, réseaux. Un numéro change ? La carte reste la même.', 'Call, WhatsApp, directions, social links. A number changes? The card stays the same.', 'اتصال وواتساب واتجاهات وشبكات. تغيّر رقم؟ تبقى البطاقة نفسها.'),
    },
    {
      src: cardPhones,
      alt: l('La carte digitale en français, en anglais et en arabe', 'The digital card in French, English and Arabic', 'البطاقة الرقمية بالفرنسية والإنجليزية والعربية'),
      title: l('Une carte, trois langues.', 'One card, three languages.', 'بطاقة واحدة بثلاث لغات.'),
      text: l('Et un bouton pour enregistrer le contact dans le téléphone.', 'And one button to save the contact to the phone.', 'وزر واحد لحفظ جهة الاتصال في الهاتف.'),
    },
    {
      src: cardTable,
      alt: l('Le QR code de la carte Pixel sur un comptoir', 'The Pixel card QR code on a counter', 'رمز QR لبطاقة Pixel على الواجهة'),
      title: l('Sur le comptoir aussi.', 'On the counter too.', 'على الواجهة أيضًا.'),
      text: l('À l’accueil, en vitrine, sur vos cartes imprimées : un seul QR code.', 'At reception, in the window, on your printed cards: a single QR code.', 'في الاستقبال وعلى الواجهة وعلى بطاقاتك المطبوعة: رمز QR واحد.'),
    },
  ],
  quoteHref: '/carte-visite-digitale',
}
