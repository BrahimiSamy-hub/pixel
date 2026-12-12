import type { StaticImageData } from 'next/image'
import type { Locale } from '@/i18n/routing'
import type { ServiceId } from '@/lib/studios'
import wedding from '@/assets/portfolio/wedding/wedding.jpg'
import wedding3 from '@/assets/portfolio/wedding/wedding3.jpg'
import wedding7 from '@/assets/portfolio/wedding/wedding7.jpg'
import wedding9 from '@/assets/portfolio/wedding/wedding9.jpg'
import wedding11 from '@/assets/portfolio/wedding/wedding11.jpg'
import shooting9 from '@/assets/portfolio/Shooting/shooting9.jpg'
import shooting12 from '@/assets/portfolio/Shooting/shooting12.jpg'
import shooting4 from '@/assets/portfolio/Shooting/shooting4.jpg'
import elriadh from '@/assets/signs/elriadh.jpg'
import lettres from '@/assets/signs/lettres.jpg'
import boitier from '@/assets/signs/boitier-pmma.jpg'
import logo1 from '@/assets/portfolio/logo/logo1.jpg'
import logo4 from '@/assets/portfolio/logo/logo4.jpg'
import logo8 from '@/assets/portfolio/logo/logo8.jpg'

/**
 * Landing pages for the searches clients actually type ("photographe mariage Batna"…). Each one
 * targets one keyword, links to its service page and ends in a quote; only facts the service pages
 * already state (prices, packs, materials) are used.
 */
export type LandingCopy = {
  title: string
  description: string
  eyebrow: string
  h1: string
  lead: string
  offerTitle: string
  offer: string[]
  priceTitle: string
  price: string
  stepsTitle: string
  steps: { title: string; text: string }[]
  faqTitle: string
  faq: { q: string; a: string }[]
  cta: string
  parentLink: string
  alts: string[]
}

export type Landing = {
  path: string
  service: ServiceId
  parent: string
  priceFrom?: number
  images: StaticImageData[]
  copy: Record<Locale, LandingCopy>
}

const weddingSteps = {
  fr: [
    { title: 'Vérifiez votre date', text: 'Sur WhatsApp ou par le formulaire : nous confirmons la disponibilité de l\'équipe.' },
    { title: 'Choisissez votre pack', text: 'Six packs de 29 000 à 130 000 DA ; nous ajoutons seulement les extras qui manquent au vôtre.' },
    { title: 'Le jour J', text: 'Préparation homme et femme, cortège, soirée : l\'équipe couvre chaque moment en photo et en vidéo.' },
    { title: 'La livraison', text: 'Photos traitées, film monté sur clé USB, photobook et cadres selon votre pack.' },
  ],
  en: [
    { title: 'Check your date', text: 'On WhatsApp or with the form: we confirm the team is available.' },
    { title: 'Pick your package', text: 'Six packages from 29,000 to 130,000 DA; we only add the extras yours lacks.' },
    { title: 'The big day', text: 'Groom and bride preparation, procession, party: the team covers every moment in photo and video.' },
    { title: 'Delivery', text: 'Edited photos, the film on a USB drive, photobook and frames depending on your package.' },
  ],
  ar: [
    { title: 'تحقق من تاريخك', text: 'عبر واتساب أو الاستمارة: نؤكد لك توفر الفريق.' },
    { title: 'اختر باقتك', text: 'ست باقات من 29 000 إلى 130 000 دج، ولا نضيف إلا ما ينقص باقتك.' },
    { title: 'يوم العرس', text: 'تحضير العريس والعروس، الموكب، الحفل: يغطي الفريق كل لحظة بالصورة والفيديو.' },
    { title: 'التسليم', text: 'صور معالجة، وفيلم على مفتاح USB، وألبوم وإطارات حسب باقتك.' },
  ],
}

const weddingOffer = {
  fr: [
    'De 2 à 6 photographes et vidéastes selon le pack',
    'Couverture photo et vidéo, préparation homme et femme',
    'Montage vidéo FHD, 4K ou court métrage 6K',
    'Shooting studio, photobook et cadres 60×40 cm',
    'Prises de vue drone dans les grands packs',
  ],
  en: [
    '2 to 6 photographers and videographers depending on the package',
    'Photo and video coverage, groom and bride preparation',
    'FHD or 4K edit, or a 6K short film',
    'Studio shoot, photobook and 60×40 cm frames',
    'Drone shots in the larger packages',
  ],
  ar: [
    'من 2 إلى 6 مصورين ومصوري فيديو حسب الباقة',
    'تغطية بالصورة والفيديو، وتحضير العريس والعروس',
    'مونتاج FHD أو 4K، أو فيلم قصير 6K',
    'تصوير في الاستوديو، ألبوم صور، وإطارات 60×40 سم',
    'تصوير بالدرون في الباقات الكبرى',
  ],
}

function weddingLanding(city: 'batna' | 'alger'): Landing {
  const fr = city === 'batna' ? 'Batna' : 'Alger'
  const en = city === 'batna' ? 'Batna' : 'Algiers'
  const ar = city === 'batna' ? 'باتنة' : 'الجزائر العاصمة'
  const near = {
    fr: city === 'batna' ? 'Batna, Biskra, Khenchela et toute la région des Aurès' : 'Alger, Blida, Boumerdès et Tipaza',
    en: city === 'batna' ? 'Batna, Biskra, Khenchela and the whole Aurès region' : 'Algiers, Blida, Boumerdès and Tipaza',
    ar: city === 'batna' ? 'باتنة وبسكرة وخنشلة وكل منطقة الأوراس' : 'الجزائر العاصمة والبليدة وبومرداس وتيبازة',
  }
  return {
    path: `/photographe-mariage-${city}`,
    service: 'events',
    parent: '/mariage',
    priceFrom: 29000,
    images: city === 'batna' ? [wedding3, wedding7, wedding11] : [wedding, wedding9, wedding3],
    copy: {
      fr: {
        title: `Photographe & vidéaste de mariage à ${fr}`,
        description: `Photographe et vidéaste de mariage à ${fr} : 6 packs de 29 000 à 130 000 DA, 2 à 6 photographes, film 4K ou 6K, drone, photobook. Vérifiez votre date.`,
        eyebrow: `Pixel Weddings · ${fr}`,
        h1: `Photographe de mariage à ${fr}`,
        lead: `Notre équipe photo et vidéo couvre votre mariage à ${fr}, des préparatifs à la soirée. Vous choisissez un pack, nous nous occupons de chaque image.`,
        offerTitle: 'Ce qui est compris',
        offer: weddingOffer.fr,
        priceTitle: 'Prix d\'un photographe de mariage',
        price: `Nos six packs vont de 29 000 à 130 000 DA. Le prix dépend du nombre de photographes, de la qualité du film et des extras (photobook, cadres, drone). Nous couvrons ${near.fr}.`,
        stepsTitle: 'Comment ça se passe',
        steps: weddingSteps.fr,
        faqTitle: `Questions sur les mariages à ${fr}`,
        faq: [
          { q: `Combien coûte un photographe de mariage à ${fr} ?`, a: 'De 29 000 à 130 000 DA selon le pack : nombre de photographes, montage FHD, 4K ou 6K, photobook, cadres et drone.' },
          { q: 'Combien de temps à l\'avance faut-il réserver ?', a: 'Les samedis d\'été partent vite : réservez plusieurs mois avant. Vérifiez votre date sur WhatsApp au 0770 69 69 82.' },
          { q: 'Filmez-vous aussi la préparation de la mariée ?', a: 'Oui, la préparation homme et femme est incluse dans la couverture, avec une équipe adaptée.' },
          { q: 'Vous déplacez-vous dans les autres wilayas ?', a: 'Oui, partout en Algérie ; les frais de déplacement éventuels sont indiqués dans le devis.' },
        ],
        cta: 'Vérifier ma date',
        parentLink: 'Comparer les 6 packs mariage',
        alts: [`Mariée et marié à ${fr}`, `Détails du mariage à ${fr}`, 'Cortège de mariage'],
      },
      en: {
        title: `Wedding Photographer & Videographer in ${en}`,
        description: `Wedding photographer and videographer in ${en}: 6 packages from 29,000 to 130,000 DA, 2 to 6 photographers, 4K or 6K film, drone, photobook. Check your date.`,
        eyebrow: `Pixel Weddings · ${en}`,
        h1: `Wedding photographer in ${en}`,
        lead: `Our photo and video team covers your wedding in ${en}, from the preparations to the party. You pick a package; we take care of every image.`,
        offerTitle: 'What is included',
        offer: weddingOffer.en,
        priceTitle: 'Wedding photographer prices',
        price: `Our six packages range from 29,000 to 130,000 DA. The price depends on the number of photographers, film quality and extras (photobook, frames, drone). We cover ${near.en}.`,
        stepsTitle: 'How it works',
        steps: weddingSteps.en,
        faqTitle: `Weddings in ${en}: questions`,
        faq: [
          { q: `How much does a wedding photographer cost in ${en}?`, a: 'From 29,000 to 130,000 DA depending on the package: number of photographers, FHD, 4K or 6K edit, photobook, frames and drone.' },
          { q: 'How far ahead should we book?', a: 'Summer Saturdays go fast: book several months ahead. Check your date on WhatsApp at 0770 69 69 82.' },
          { q: 'Do you film the bride\'s preparation too?', a: 'Yes, groom and bride preparation is included in the coverage, with a suitable team.' },
          { q: 'Do you travel to other provinces?', a: 'Yes, anywhere in Algeria; any travel costs are shown in the quote.' },
        ],
        cta: 'Check my date',
        parentLink: 'Compare the 6 wedding packages',
        alts: [`Bride and groom in ${en}`, `Wedding details in ${en}`, 'Wedding procession'],
      },
      ar: {
        title: `مصور ومصور فيديو أعراس في ${ar}`,
        description: `مصور أعراس في ${ar}: 6 باقات من 29 000 إلى 130 000 دج، من 2 إلى 6 مصورين، فيلم 4K أو 6K، درون، ألبوم صور. تحقق من تاريخك.`,
        eyebrow: `Pixel Weddings · ${ar}`,
        h1: `مصور أعراس في ${ar}`,
        lead: `يغطي فريقنا للتصوير والفيديو عرسك في ${ar}، من التحضيرات إلى الحفل. أنت تختار الباقة، ونحن نهتم بكل صورة.`,
        offerTitle: 'ما تشمله الخدمة',
        offer: weddingOffer.ar,
        priceTitle: 'سعر مصور الأعراس',
        price: `تتراوح باقاتنا الست بين 29 000 و130 000 دج، ويتوقف السعر على عدد المصورين وجودة الفيلم والإضافات (ألبوم، إطارات، درون). نغطي ${near.ar}.`,
        stepsTitle: 'كيف تسير الأمور',
        steps: weddingSteps.ar,
        faqTitle: `أسئلة عن الأعراس في ${ar}`,
        faq: [
          { q: `كم يكلف مصور الأعراس في ${ar}؟`, a: 'من 29 000 إلى 130 000 دج حسب الباقة: عدد المصورين، مونتاج FHD أو 4K أو 6K، ألبوم، إطارات ودرون.' },
          { q: 'كم من الوقت مسبقًا يجب الحجز؟', a: 'أيام السبت في الصيف تُحجز بسرعة: احجز قبل عدة أشهر. تحقق من تاريخك على واتساب 0770 69 69 82.' },
          { q: 'هل تصورون تحضير العروس أيضًا؟', a: 'نعم، تحضير العريس والعروس مشمول في التغطية، بفريق مناسب.' },
          { q: 'هل تتنقلون إلى الولايات الأخرى؟', a: 'نعم، في كل الجزائر، وتُذكر مصاريف التنقل إن وُجدت في عرض السعر.' },
        ],
        cta: 'تحقق من تاريخي',
        parentLink: 'قارن باقات الأعراس الست',
        alts: [`العروسان في ${ar}`, `تفاصيل العرس في ${ar}`, 'موكب العرس'],
      },
    },
  }
}

const videographer: Landing = {
  path: '/videaste-alger',
  service: 'photo',
  parent: '/photo-lab',
  priceFrom: 30000,
  images: [shooting12, shooting9, shooting4],
  copy: {
    fr: {
      title: 'Vidéaste à Alger : spot publicitaire, réels & tournage',
      description: 'Vidéaste à Alger pour spots publicitaires, réels, clips, interviews et podcasts. Studio équipé à Alger ou tournage sur site, dès 30 000 DA.',
      eyebrow: 'Pixel Photo Lab · Alger',
      h1: 'Vidéaste à Alger',
      lead: 'Spots publicitaires, réels, clips et interviews : nous filmons dans notre studio d\'Alger ou directement dans votre boutique, vos bureaux ou votre événement.',
      offerTitle: 'Ce que nous filmons',
      offer: ['Spot publicitaire pour la TV et les réseaux sociaux', 'Réels et vidéos courtes, avec montage', 'Clip vidéo et teaser', 'Court métrage et documentaire d\'entreprise', 'Interview et podcast filmé'],
      priceTitle: 'Prix d\'un tournage vidéo',
      price: 'Une production vidéo commence à 30 000 DA. Le devis final dépend du lieu, de la durée du tournage et du nombre de vidéos livrées. Shooting photo dès 4 000 DA.',
      stepsTitle: 'Comment ça se passe',
      steps: [
        { title: 'Le brief', text: 'Vous nous dites ce que vous voulez montrer, à qui et sur quelle plateforme.' },
        { title: 'La préparation', text: 'Script, lieux, planning du tournage : tout est validé avec vous.' },
        { title: 'Le tournage', text: 'En studio à Alger ou sur site, avec lumière et son professionnels.' },
        { title: 'Montage et livraison', text: 'Montage, révisions selon vos retours, puis les fichiers prêts à publier.' },
      ],
      faqTitle: 'Questions sur la vidéo à Alger',
      faq: [
        { q: 'Combien coûte une vidéo publicitaire à Alger ?', a: 'À partir de 30 000 DA. Le prix dépend de la durée, du lieu et du nombre de vidéos ; vous recevez un devis sous 24 h.' },
        { q: 'Pouvez-vous filmer dans notre boutique ou nos bureaux ?', a: 'Oui, nous tournons sur site partout à Alger, ou dans notre studio.' },
        { q: 'Livrez-vous des formats pour Instagram et TikTok ?', a: 'Oui : formats verticaux pour les réels et TikTok, horizontaux pour YouTube et la TV.' },
        { q: 'Pouvez-vous gérer aussi nos réseaux sociaux ?', a: 'Oui, notre pack réseaux sociaux comprend la création de contenu, la publication et un rapport mensuel.' },
      ],
      cta: 'Demander un devis vidéo',
      parentLink: 'Voir toutes les offres photo & vidéo',
      alts: ['Shooting vidéo en studio à Alger', 'Production publicitaire', 'Tournage produit'],
    },
    en: {
      title: 'Videographer in Algiers: commercials, reels & filming',
      description: 'Videographer in Algiers for commercials, reels, music videos, interviews and podcasts. Equipped studio in Algiers or on-site filming, from 30,000 DA.',
      eyebrow: 'Pixel Photo Lab · Algiers',
      h1: 'Videographer in Algiers',
      lead: 'Commercials, reels, music videos and interviews: we film in our Algiers studio or right at your shop, office or event.',
      offerTitle: 'What we film',
      offer: ['Commercials for TV and social media', 'Reels and short videos, edited', 'Music videos and teasers', 'Short films and corporate documentaries', 'Interviews and filmed podcasts'],
      priceTitle: 'Video production prices',
      price: 'A video production starts at 30,000 DA. The final quote depends on location, shoot length and the number of videos delivered. Photo shoots from 4,000 DA.',
      stepsTitle: 'How it works',
      steps: [
        { title: 'The brief', text: 'You tell us what to show, to whom and on which platform.' },
        { title: 'Preparation', text: 'Script, locations, shooting schedule: everything is approved with you.' },
        { title: 'The shoot', text: 'In our Algiers studio or on site, with professional light and sound.' },
        { title: 'Edit and delivery', text: 'Editing, revisions based on your feedback, then files ready to publish.' },
      ],
      faqTitle: 'Video in Algiers: questions',
      faq: [
        { q: 'How much does a commercial cost in Algiers?', a: 'From 30,000 DA. The price depends on length, location and number of videos; you get a quote within 24 h.' },
        { q: 'Can you film at our shop or office?', a: 'Yes, we film on site anywhere in Algiers, or in our studio.' },
        { q: 'Do you deliver formats for Instagram and TikTok?', a: 'Yes: vertical formats for reels and TikTok, horizontal for YouTube and TV.' },
        { q: 'Can you also manage our social media?', a: 'Yes, our social media package includes content creation, publishing and a monthly report.' },
      ],
      cta: 'Get a video quote',
      parentLink: 'See all photo & video offers',
      alts: ['Video shoot in the Algiers studio', 'Commercial production', 'Product filming'],
    },
    ar: {
      title: 'مصور فيديو في الجزائر العاصمة: إعلانات، ريلز وتصوير',
      description: 'مصور فيديو في الجزائر العاصمة للإعلانات والريلز والكليبات والمقابلات والبودكاست. استوديو مجهز في العاصمة أو تصوير في عين المكان، ابتداءً من 30 000 دج.',
      eyebrow: 'Pixel Photo Lab · الجزائر العاصمة',
      h1: 'مصور فيديو في الجزائر العاصمة',
      lead: 'إعلانات وريلز وكليبات ومقابلات: نصور في استوديونا بالعاصمة أو مباشرة في محلك أو مكتبك أو فعاليتك.',
      offerTitle: 'ما نصوره',
      offer: ['إعلانات للتلفزيون ومواقع التواصل', 'ريلز وفيديوهات قصيرة مع المونتاج', 'كليب فيديو وتيزر', 'فيلم قصير ووثائقي للمؤسسات', 'مقابلة وبودكاست مصور'],
      priceTitle: 'سعر تصوير الفيديو',
      price: 'يبدأ الإنتاج المرئي من 30 000 دج، ويتوقف عرض السعر النهائي على المكان ومدة التصوير وعدد الفيديوهات. التصوير الفوتوغرافي ابتداءً من 4 000 دج.',
      stepsTitle: 'كيف تسير الأمور',
      steps: [
        { title: 'الطلب', text: 'تخبرنا بما تريد إظهاره ولمن وعلى أي منصة.' },
        { title: 'التحضير', text: 'السيناريو والأماكن وجدول التصوير: كل شيء يُصادق عليه معك.' },
        { title: 'التصوير', text: 'في استوديو العاصمة أو في عين المكان، بإضاءة وصوت احترافيين.' },
        { title: 'المونتاج والتسليم', text: 'مونتاج وتعديلات حسب ملاحظاتك، ثم ملفات جاهزة للنشر.' },
      ],
      faqTitle: 'أسئلة عن الفيديو في العاصمة',
      faq: [
        { q: 'كم يكلف فيديو إعلاني في الجزائر العاصمة؟', a: 'ابتداءً من 30 000 دج، ويتوقف السعر على المدة والمكان وعدد الفيديوهات، وتتلقى عرض السعر خلال 24 ساعة.' },
        { q: 'هل يمكنكم التصوير في محلنا أو مكاتبنا؟', a: 'نعم، نصور في عين المكان في كل العاصمة، أو في استوديونا.' },
        { q: 'هل تسلمون صيغًا لإنستغرام وتيك توك؟', a: 'نعم: صيغ عمودية للريلز وتيك توك، وأفقية ليوتيوب والتلفزيون.' },
        { q: 'هل يمكنكم تسيير حساباتنا على مواقع التواصل؟', a: 'نعم، تشمل باقة مواقع التواصل إنشاء المحتوى والنشر وتقريرًا شهريًا.' },
      ],
      cta: 'اطلب عرض سعر للفيديو',
      parentLink: 'كل عروض التصوير والفيديو',
      alts: ['تصوير فيديو في استوديو العاصمة', 'إنتاج إعلاني', 'تصوير منتج'],
    },
  },
}

const signBatna: Landing = {
  path: '/enseigne-lumineuse-batna',
  service: 'enseigne',
  parent: '/publicite',
  images: [elriadh, lettres, boitier],
  copy: {
    fr: {
      title: 'Enseigne lumineuse à Batna : fabrication & pose',
      description: 'Enseignes lumineuses à Batna : lettres découpées, boîtier lumineux, néon LED, Alucobond, PMMA et Forex. Fabriquées dans notre atelier, posées par notre équipe.',
      eyebrow: 'Pixel Advertisement · Batna',
      h1: 'Enseigne lumineuse à Batna',
      lead: 'Nous fabriquons votre enseigne dans notre atelier de Batna et notre équipe la pose sur votre façade : lettres découpées, boîtier lumineux ou néon LED.',
      offerTitle: 'Ce que nous fabriquons',
      offer: ['Lettres découpées lumineuses (PMMA, Alucobond)', 'Boîtier lumineux et caisson', 'Néon LED intérieur et extérieur', 'Habillage de vitrine et vitrophanie', 'Bâches, panneaux et stickers de façade'],
      priceTitle: 'Prix d\'une enseigne lumineuse',
      price: 'Le prix dépend de la taille, de la matière (Forex, Alucobond, PMMA) et de l\'éclairage LED. Donnez les dimensions de votre façade : vous recevez un prix sous 24 h. Vous pouvez aussi estimer votre enseigne en ligne.',
      stepsTitle: 'Comment ça se passe',
      steps: [
        { title: 'Les mesures', text: 'Vous envoyez une photo et les dimensions de la façade, ou nous venons mesurer à Batna.' },
        { title: 'La maquette', text: 'Nous dessinons l\'enseigne sur la photo de votre façade, de jour et de nuit.' },
        { title: 'La fabrication', text: 'Découpe, montage et éclairage LED dans notre atelier de Batna.' },
        { title: 'La pose', text: 'Notre équipe installe et branche l\'enseigne sur votre façade.' },
      ],
      faqTitle: 'Questions sur les enseignes à Batna',
      faq: [
        { q: 'Combien coûte une enseigne lumineuse à Batna ?', a: 'Le prix dépend de la taille, de la matière et de l\'éclairage. Envoyez les dimensions dans le devis express pour un prix sous 24 h.' },
        { q: 'Quelle matière choisir ?', a: 'Alucobond pour l\'extérieur, PMMA (plexiglas) pour un rendu lumineux haut de gamme, Forex pour l\'intérieur et les petits budgets.' },
        { q: 'Posez-vous l\'enseigne vous-mêmes ?', a: 'Oui, la fabrication et la pose sont faites par notre équipe dans toute la wilaya de Batna.' },
        { q: 'Faites-vous aussi les enseignes pour Biskra ou Khenchela ?', a: 'Oui ; pour une pose hors de Batna, les conditions sont précisées dans le devis.' },
      ],
      cta: 'Chiffrer mon enseigne',
      parentLink: 'Estimer mon enseigne en ligne',
      alts: ['Enseigne lumineuse El Riadh', 'Lettres découpées lumineuses', 'Boîtier lumineux en PMMA'],
    },
    en: {
      title: 'Illuminated Signs in Batna: manufacturing & installation',
      description: 'Illuminated signs in Batna: cut letters, light boxes, LED neon, Alucobond, PMMA and Forex. Made in our workshop and installed by our team.',
      eyebrow: 'Pixel Advertisement · Batna',
      h1: 'Illuminated signs in Batna',
      lead: 'We make your sign in our Batna workshop and our team installs it on your shopfront: cut letters, a light box or LED neon.',
      offerTitle: 'What we make',
      offer: ['Illuminated cut letters (PMMA, Alucobond)', 'Light boxes and cabinets', 'Indoor and outdoor LED neon', 'Shopfront dressing and window graphics', 'Banners, panels and facade stickers'],
      priceTitle: 'Illuminated sign prices',
      price: 'The price depends on size, material (Forex, Alucobond, PMMA) and LED lighting. Send your shopfront dimensions and get a price within 24 h. You can also estimate your sign online.',
      stepsTitle: 'How it works',
      steps: [
        { title: 'Measuring', text: 'Send a photo and the shopfront dimensions, or we come to measure in Batna.' },
        { title: 'The mock-up', text: 'We draw the sign on a photo of your shopfront, by day and by night.' },
        { title: 'Manufacturing', text: 'Cutting, assembly and LED lighting in our Batna workshop.' },
        { title: 'Installation', text: 'Our team installs and connects the sign on your shopfront.' },
      ],
      faqTitle: 'Signs in Batna: questions',
      faq: [
        { q: 'How much does an illuminated sign cost in Batna?', a: 'It depends on size, material and lighting. Send the dimensions in the express quote for a price within 24 h.' },
        { q: 'Which material should I choose?', a: 'Alucobond for outdoors, PMMA (acrylic) for a premium lit look, Forex for indoors and small budgets.' },
        { q: 'Do you install the sign yourselves?', a: 'Yes, our team makes and installs signs across Batna province.' },
        { q: 'Do you make signs for Biskra or Khenchela too?', a: 'Yes; for installation outside Batna, the terms are set out in the quote.' },
      ],
      cta: 'Price my sign',
      parentLink: 'Estimate my sign online',
      alts: ['El Riadh illuminated sign', 'Illuminated cut letters', 'PMMA light box'],
    },
    ar: {
      title: 'لافتات مضيئة في باتنة: صنع وتركيب',
      description: 'لافتات مضيئة في باتنة: حروف مقطوعة، علب مضيئة، نيون LED، ألوكوبوند، PMMA وفوركس. تُصنع في ورشتنا ويركبها فريقنا.',
      eyebrow: 'Pixel Advertisement · باتنة',
      h1: 'لافتات مضيئة في باتنة',
      lead: 'نصنع لافتتك في ورشتنا بباتنة ويركبها فريقنا على واجهتك: حروف مقطوعة أو علبة مضيئة أو نيون LED.',
      offerTitle: 'ما نصنعه',
      offer: ['حروف مقطوعة مضيئة (PMMA، ألوكوبوند)', 'علب مضيئة وصناديق', 'نيون LED داخلي وخارجي', 'تزيين الواجهات والملصقات الزجاجية', 'لافتات قماشية ولوحات وملصقات الواجهة'],
      priceTitle: 'سعر اللافتة المضيئة',
      price: 'يتوقف السعر على المقاس والمادة (فوركس أو ألوكوبوند أو PMMA) والإضاءة LED. أرسل مقاسات واجهتك وستتلقى سعرًا خلال 24 ساعة، أو قدّر لافتتك عبر الإنترنت.',
      stepsTitle: 'كيف تسير الأمور',
      steps: [
        { title: 'المقاسات', text: 'أرسل صورة ومقاسات الواجهة، أو نأتي لأخذ المقاسات في باتنة.' },
        { title: 'التصميم', text: 'نرسم اللافتة على صورة واجهتك، نهارًا وليلًا.' },
        { title: 'الصنع', text: 'القص والتركيب والإضاءة LED في ورشتنا بباتنة.' },
        { title: 'التركيب', text: 'يركّب فريقنا اللافتة ويوصلها بالكهرباء على واجهتك.' },
      ],
      faqTitle: 'أسئلة عن اللافتات في باتنة',
      faq: [
        { q: 'كم تكلف اللافتة المضيئة في باتنة؟', a: 'يتوقف السعر على المقاس والمادة والإضاءة. أرسل المقاسات في عرض السعر السريع لتتلقى سعرًا خلال 24 ساعة.' },
        { q: 'أي مادة أختار؟', a: 'الألوكوبوند للخارج، وPMMA (البليكسي) لإضاءة راقية، والفوركس للداخل والميزانيات الصغيرة.' },
        { q: 'هل تركّبون اللافتة بأنفسكم؟', a: 'نعم، يتكفل فريقنا بالصنع والتركيب في كل ولاية باتنة.' },
        { q: 'هل تصنعون لافتات لبسكرة أو خنشلة أيضًا؟', a: 'نعم، وللتركيب خارج باتنة تُحدد الشروط في عرض السعر.' },
      ],
      cta: 'احسب سعر لافتتي',
      parentLink: 'قدّر لافتتي عبر الإنترنت',
      alts: ['لافتة الرياض المضيئة', 'حروف مقطوعة مضيئة', 'علبة مضيئة من PMMA'],
    },
  },
}

const logo: Landing = {
  path: '/creation-logo-algerie',
  service: 'creative',
  parent: '/design-graphique',
  images: [logo1, logo4, logo8],
  copy: {
    fr: {
      title: 'Création de logo en Algérie : prix & identité visuelle',
      description: 'Création de logo et d\'identité visuelle en Algérie : propositions, retouches, fichiers vectoriels et charte graphique. Devis sous 24 h, impression à Batna.',
      eyebrow: 'Pixel Creative · Algérie',
      h1: 'Création de logo en Algérie',
      lead: 'Un logo qui se reconnaît sur une enseigne, un sac, un menu ou un écran de téléphone : nos designers le conçoivent avec vous, puis l\'impriment si vous le souhaitez.',
      offerTitle: 'Ce que vous recevez',
      offer: ['Plusieurs propositions de logo et des retouches', 'Fichiers vectoriels (AI, PDF, SVG) et PNG', 'Versions couleur, noir et blanc et inversée', 'Charte graphique : couleurs, polices, règles d\'usage', 'Déclinaisons : cartes de visite, réseaux sociaux, packaging'],
      priceTitle: 'Prix d\'un logo',
      price: 'Le prix dépend du nombre de propositions, des retouches et des fichiers livrés, du logo seul à l\'identité complète. Décrivez votre activité : vous recevez un prix fixe sous 24 h. Impression dès 1 800 DA/m².',
      stepsTitle: 'Comment ça se passe',
      steps: [
        { title: 'Le brief', text: 'Votre activité, vos clients, les couleurs et les marques que vous aimez.' },
        { title: 'Les propositions', text: 'Nos designers vous présentent plusieurs pistes de logo.' },
        { title: 'Les retouches', text: 'Nous affinons la piste choisie jusqu\'à votre validation.' },
        { title: 'La livraison', text: 'Tous les fichiers du logo et, si besoin, la charte et les premiers supports imprimés.' },
      ],
      faqTitle: 'Questions sur la création de logo',
      faq: [
        { q: 'Combien coûte un logo en Algérie ?', a: 'Cela dépend des propositions, des retouches et des fichiers livrés. Vous recevez un prix fixe sous 24 h après votre brief.' },
        { q: 'Combien de temps faut-il ?', a: 'Quelques jours pour les premières propositions ; le délai exact figure dans le devis.' },
        { q: 'Le logo m\'appartient-il ?', a: 'Oui, vous recevez tous les fichiers sources et pouvez utiliser le logo librement.' },
        { q: 'Travaillez-vous avec des clients hors de Batna et d\'Alger ?', a: 'Oui, tout se fait en ligne, partout en Algérie ; les impressions sont livrées chez vous.' },
      ],
      cta: 'Lancer mon logo',
      parentLink: 'Voir tous nos supports graphiques',
      alts: ['Logo créé par Pixel', 'Identité visuelle', 'Déclinaison de logo'],
    },
    en: {
      title: 'Logo Design in Algeria: prices & brand identity',
      description: 'Logo and brand identity design in Algeria: concepts, revisions, vector files and brand guide. Quote within 24 h, printing in Batna.',
      eyebrow: 'Pixel Creative · Algeria',
      h1: 'Logo design in Algeria',
      lead: 'A logo people recognise on a sign, a bag, a menu or a phone screen: our designers create it with you, then print it if you like.',
      offerTitle: 'What you receive',
      offer: ['Several logo concepts and revisions', 'Vector files (AI, PDF, SVG) and PNG', 'Colour, black and white and reversed versions', 'Brand guide: colours, fonts, usage rules', 'Applications: business cards, social media, packaging'],
      priceTitle: 'Logo prices',
      price: 'The price depends on the number of concepts, revisions and files delivered, from a logo alone to a full identity. Describe your business and get a fixed price within 24 h. Printing from 1,800 DA/m².',
      stepsTitle: 'How it works',
      steps: [
        { title: 'The brief', text: 'Your business, your customers, the colours and brands you like.' },
        { title: 'Concepts', text: 'Our designers present several logo directions.' },
        { title: 'Revisions', text: 'We refine the chosen direction until you approve it.' },
        { title: 'Delivery', text: 'All logo files and, if needed, the brand guide and first printed items.' },
      ],
      faqTitle: 'Logo design: questions',
      faq: [
        { q: 'How much does a logo cost in Algeria?', a: 'It depends on concepts, revisions and files delivered. You get a fixed price within 24 h of your brief.' },
        { q: 'How long does it take?', a: 'A few days for the first concepts; the exact timeline is in the quote.' },
        { q: 'Do I own the logo?', a: 'Yes, you receive all source files and can use the logo freely.' },
        { q: 'Do you work with clients outside Batna and Algiers?', a: 'Yes, everything happens online, anywhere in Algeria; prints are delivered to you.' },
      ],
      cta: 'Start my logo',
      parentLink: 'See all our graphic design work',
      alts: ['Logo designed by Pixel', 'Brand identity', 'Logo applications'],
    },
    ar: {
      title: 'تصميم شعار في الجزائر: الأسعار والهوية البصرية',
      description: 'تصميم شعار وهوية بصرية في الجزائر: مقترحات، تعديلات، ملفات متجهة ودليل الهوية. عرض سعر خلال 24 ساعة، وطباعة في باتنة.',
      eyebrow: 'Pixel Creative · الجزائر',
      h1: 'تصميم شعار في الجزائر',
      lead: 'شعار يُعرف على اللافتة والكيس وقائمة الطعام وشاشة الهاتف: يصممه مصممونا معك، ثم نطبعه إن رغبت.',
      offerTitle: 'ما تستلمه',
      offer: ['عدة مقترحات للشعار مع التعديلات', 'ملفات متجهة (AI وPDF وSVG) وPNG', 'نسخ ملونة وبالأبيض والأسود ومعكوسة', 'دليل الهوية: الألوان والخطوط وقواعد الاستعمال', 'تطبيقات: بطاقات الأعمال، مواقع التواصل، التغليف'],
      priceTitle: 'سعر الشعار',
      price: 'يتوقف السعر على عدد المقترحات والتعديلات والملفات المسلّمة، من الشعار وحده إلى الهوية الكاملة. صِف نشاطك وستتلقى سعرًا ثابتًا خلال 24 ساعة. الطباعة ابتداءً من 1 800 دج/م².',
      stepsTitle: 'كيف تسير الأمور',
      steps: [
        { title: 'الطلب', text: 'نشاطك وزبائنك والألوان والعلامات التي تعجبك.' },
        { title: 'المقترحات', text: 'يقدم لك مصممونا عدة اتجاهات للشعار.' },
        { title: 'التعديلات', text: 'نحسّن الاتجاه المختار حتى تصادق عليه.' },
        { title: 'التسليم', text: 'كل ملفات الشعار، ودليل الهوية وأولى المطبوعات عند الحاجة.' },
      ],
      faqTitle: 'أسئلة عن تصميم الشعار',
      faq: [
        { q: 'كم يكلف الشعار في الجزائر؟', a: 'يتوقف على المقترحات والتعديلات والملفات المسلّمة، وتتلقى سعرًا ثابتًا خلال 24 ساعة من طلبك.' },
        { q: 'كم يستغرق التصميم؟', a: 'بضعة أيام للمقترحات الأولى، والمدة الدقيقة مذكورة في عرض السعر.' },
        { q: 'هل يصبح الشعار ملكي؟', a: 'نعم، تستلم كل الملفات المصدرية ويمكنك استعمال الشعار بحرية.' },
        { q: 'هل تعملون مع عملاء خارج باتنة والعاصمة؟', a: 'نعم، كل شيء عبر الإنترنت في كل الجزائر، وتُوصل المطبوعات إليك.' },
      ],
      cta: 'ابدأ تصميم شعاري',
      parentLink: 'كل أعمالنا في التصميم الغرافيكي',
      alts: ['شعار من تصميم Pixel', 'هوية بصرية', 'تطبيقات الشعار'],
    },
  },
}

export const landings: Landing[] = [weddingLanding('batna'), weddingLanding('alger'), videographer, signBatna, logo]

export function getLanding(path: string) {
  return landings.find((l) => l.path === path)!
}
