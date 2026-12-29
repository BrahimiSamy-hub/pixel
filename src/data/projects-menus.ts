// Case studies of the digital menus: the same four photos and the same chapters for each client,
// with the words of its Instagram post.
import type { StaticImageData } from 'next/image'
import { l } from './project-text'
import type { Project, Text } from './projects'
import fiftyFiftyCover from '@/assets/projects/menus/fifty-fifty/cover.webp'
import fiftyFiftyHand from '@/assets/projects/menus/fifty-fifty/hand.webp'
import fiftyFiftyPhones from '@/assets/projects/menus/fifty-fifty/phones.webp'
import fiftyFiftyTable from '@/assets/projects/menus/fifty-fifty/table.webp'
import kinderFamilyCover from '@/assets/projects/menus/kinder-family/cover.webp'
import kinderFamilyHand from '@/assets/projects/menus/kinder-family/hand.webp'
import kinderFamilyPhones from '@/assets/projects/menus/kinder-family/phones.webp'
import kinderFamilyTable from '@/assets/projects/menus/kinder-family/table.webp'
import laJeunesseCover from '@/assets/projects/menus/la-jeunesse/cover.webp'
import laJeunesseHand from '@/assets/projects/menus/la-jeunesse/hand.webp'
import laJeunessePhones from '@/assets/projects/menus/la-jeunesse/phones.webp'
import laJeunesseTable from '@/assets/projects/menus/la-jeunesse/table.webp'
import laSceneCover from '@/assets/projects/menus/la-scene/cover.webp'
import laSceneHand from '@/assets/projects/menus/la-scene/hand.webp'
import laScenePhones from '@/assets/projects/menus/la-scene/phones.webp'
import laSceneTable from '@/assets/projects/menus/la-scene/table.webp'
import leMandalaCover from '@/assets/projects/menus/le-mandala/cover.webp'
import leMandalaHand from '@/assets/projects/menus/le-mandala/hand.webp'
import leMandalaPhones from '@/assets/projects/menus/le-mandala/phones.webp'
import leMandalaTable from '@/assets/projects/menus/le-mandala/table.webp'
import moonChocolateCover from '@/assets/projects/menus/moon-chocolate/cover.webp'
import moonChocolateHand from '@/assets/projects/menus/moon-chocolate/hand.webp'
import moonChocolatePhones from '@/assets/projects/menus/moon-chocolate/phones.webp'
import moonChocolateTable from '@/assets/projects/menus/moon-chocolate/table.webp'
import patisseriePlazaCover from '@/assets/projects/menus/patisserie-plaza/cover.webp'
import patisseriePlazaHand from '@/assets/projects/menus/patisserie-plaza/hand.webp'
import patisseriePlazaPhones from '@/assets/projects/menus/patisserie-plaza/phones.webp'
import patisseriePlazaTable from '@/assets/projects/menus/patisserie-plaza/table.webp'
import rizaFoodCover from '@/assets/projects/menus/riza-food/cover.webp'
import rizaFoodHand from '@/assets/projects/menus/riza-food/hand.webp'
import rizaFoodPhones from '@/assets/projects/menus/riza-food/phones.webp'
import rizaFoodTable from '@/assets/projects/menus/riza-food/table.webp'
import soulEspressoCover from '@/assets/projects/menus/soul-espresso/cover.webp'
import soulEspressoHand from '@/assets/projects/menus/soul-espresso/hand.webp'
import soulEspressoPhones from '@/assets/projects/menus/soul-espresso/phones.webp'
import soulEspressoTable from '@/assets/projects/menus/soul-espresso/table.webp'
import speedyFoodCover from '@/assets/projects/menus/speedy-food/cover.webp'
import speedyFoodHand from '@/assets/projects/menus/speedy-food/hand.webp'
import speedyFoodPhones from '@/assets/projects/menus/speedy-food/phones.webp'
import speedyFoodTable from '@/assets/projects/menus/speedy-food/table.webp'
import wonderFoodsCover from '@/assets/projects/menus/wonder-foods/cover.webp'
import wonderFoodsHand from '@/assets/projects/menus/wonder-foods/hand.webp'
import wonderFoodsPhones from '@/assets/projects/menus/wonder-foods/phones.webp'
import wonderFoodsTable from '@/assets/projects/menus/wonder-foods/table.webp'

type Photos = { cover: StaticImageData; hand: StaticImageData; phones: StaticImageData; table: StaticImageData }
type Menu = {
  slug: string
  number: string
  name: string
  photos: Photos
  lead: Text
  /** The menu in the hand. */
  look: { title: Text; text: Text }
  /** Three phones side by side. */
  range: { title: Text; text: Text }
}

const menus: Menu[] = [
  {
    slug: 'la-scene',
    number: '003',
    name: 'La Scène',
    photos: { cover: laSceneCover, hand: laSceneHand, phones: laScenePhones, table: laSceneTable },
    lead: l('Un rideau rouge qui s’ouvre sur un menu : le décor du café, jusque dans le téléphone.', 'A red curtain that opens onto a menu: the café’s setting, right on the phone.', 'ستار أحمر ينفتح على قائمة الطعام: أجواء المقهى حتى داخل الهاتف.'),
    look: {
      title: l('La carte tient dans la main.', 'The menu fits in your hand.', 'القائمة بين يديك.'),
      text: l('Les dessins et les couleurs sont ceux de la maison : son rouge, sa crème, ses gravures.', 'The drawings and colours are the café’s own: its red, its cream, its engravings.', 'الرسومات والألوان هي ألوان المكان: أحمره ولونه الكريمي ونقوشه.'),
    },
    range: {
      title: l('Le rideau s’ouvre.', 'The curtain opens.', 'ينفتح الستار.'),
      text: l('Un rideau dans le logo, un rideau dans le menu. Il s’ouvre à chaque visite.', 'A curtain in the logo, a curtain in the menu. It opens on every visit.', 'ستار في الشعار وستار في القائمة، ينفتح عند كل زيارة.'),
    },
  },
  {
    slug: 'kinder-family',
    number: '007',
    name: 'Kinder Family',
    photos: { cover: kinderFamilyCover, hand: kinderFamilyHand, phones: kinderFamilyPhones, table: kinderFamilyTable },
    lead: l('Du rouge, du chocolat et des desserts en photo : on choisit avec les yeux.', 'Red, chocolate and photos of every dessert: you choose with your eyes.', 'أحمر وشوكولاتة وصور للحلويات: تختار بعينيك.'),
    look: {
      title: l('Le dessert commence ici.', 'Dessert starts here.', 'الحلوى تبدأ من هنا.'),
      text: l('Le chocolat coule en haut du menu, comme sur les pancakes. Les desserts ont leur photo et leur prix.', 'Chocolate drips from the top of the menu, just like on the pancakes. Desserts come with their photo and price.', 'تسيل الشوكولاتة أعلى القائمة كما تسيل على البان كيك. وللحلويات صورها وأسعارها.'),
    },
    range: {
      title: l('Cakes, tiramisus, glaces.', 'Cakes, tiramisu, ice cream.', 'كيك وتيراميسو ومثلجات.'),
      text: l('Chaque catégorie s’ouvre en un geste. Un nouveau gâteau ? Il s’ajoute en ligne.', 'Each category opens with one tap. A new cake? It’s added online.', 'كل فئة تُفتح بلمسة واحدة. كعكة جديدة؟ تُضاف عبر الإنترنت.'),
    },
  },
  {
    slug: 'speedy-food',
    number: '008',
    name: 'Speedy Food',
    photos: { cover: speedyFoodCover, hand: speedyFoodHand, phones: speedyFoodPhones, table: speedyFoodTable },
    lead: l('Une ardoise de restaurant, mais dans la poche : fond noir, titres jaunes, burgers en photo.', 'A restaurant chalkboard, but in your pocket: black background, yellow titles, burgers in photos.', 'سبورة مطعم لكن في جيبك: خلفية سوداء وعناوين صفراء وصور البرغر.'),
    look: {
      title: l('Une ardoise, sans la craie.', 'A chalkboard, without the chalk.', 'سبورة بلا طباشير.'),
      text: l('Fond noir, titres jaunes : on lit vite, même le soir.', 'Black background, yellow titles: quick to read, even at night.', 'خلفية سوداء وعناوين صفراء: قراءة سريعة حتى في المساء.'),
    },
    range: {
      title: l('Du premier regard au premier burger.', 'From first look to first burger.', 'من النظرة الأولى إلى أول برغر.'),
      text: l('Burgers, tacos, snack box : chaque catégorie s’ouvre en un geste.', 'Burgers, tacos, snack boxes: each category opens with one tap.', 'برغر وتاكوس وسناك بوكس: كل فئة تُفتح بلمسة واحدة.'),
    },
  },
  {
    slug: 'riza-food',
    number: '009',
    name: 'Riza Food',
    photos: { cover: rizaFoodCover, hand: rizaFoodHand, phones: rizaFoodPhones, table: rizaFoodTable },
    lead: l('Du vert, de l’orange et un burger casqué : un menu qu’on n’oublie pas.', 'Green, orange and a burger in a helmet: a menu you remember.', 'أخضر وبرتقالي وبرغر بخوذة: قائمة لا تُنسى.'),
    look: {
      title: l('Prêt avant la commande.', 'Ready before you order.', 'جاهز قبل الطلب.'),
      text: l('Le Pack Student est tout en haut, et le burger casqué accueille les clients.', 'The Pack Student sits right at the top, and the helmeted burger greets customers.', 'عرض Pack Student في الأعلى، والبرغر ذو الخوذة يستقبل الزبائن.'),
    },
    range: {
      title: l('Tout le menu en quelques gestes.', 'The whole menu in a few taps.', 'القائمة كلها ببضع لمسات.'),
      text: l('Packs, burgers, pizzas : les prix et les tailles se lisent d’un coup d’œil.', 'Packs, burgers, pizzas: prices and sizes are clear at a glance.', 'عروض وبرغر وبيتزا: الأسعار والأحجام واضحة من نظرة.'),
    },
  },
  {
    slug: 'le-mandala',
    number: '010',
    name: 'Le Mandala',
    photos: { cover: leMandalaCover, hand: leMandalaHand, phones: leMandalaPhones, table: leMandalaTable },
    lead: l('Un vert profond, une touche d’or : l’élégance du bistro, jusque dans la carte.', 'Deep green with a touch of gold: the bistro’s elegance, right down to the menu.', 'أخضر عميق ولمسة ذهبية: أناقة المكان حتى في القائمة.'),
    look: {
      title: l('L’élégance se lit aussi.', 'Elegance you can read.', 'أناقة تُقرأ أيضًا.'),
      text: l('Des mandalas dorés sur un vert profond, et une carte classique avec ses lignes de points.', 'Golden mandalas on deep green, and a classic menu with its dotted lines.', 'زخارف ماندالا ذهبية على أخضر عميق، وقائمة كلاسيكية بخطوطها المنقّطة.'),
    },
    range: {
      title: l('Vert et or.', 'Green and gold.', 'أخضر وذهبي.'),
      text: l('Entrées, plats, desserts : du petit déjeuner à la dernière infusion.', 'Starters, mains, desserts: from breakfast to the last herbal tea.', 'مقبلات وأطباق وحلويات: من الفطور إلى آخر كوب أعشاب.'),
    },
  },
  {
    slug: 'moon-chocolate',
    number: '011',
    name: 'Moon Chocolate',
    photos: { cover: moonChocolateCover, hand: moonChocolateHand, phones: moonChocolatePhones, table: moonChocolateTable },
    lead: l('Une lune, du chocolat, et tout un menu dans la même ambiance.', 'A moon, chocolate, and a whole menu in the same mood.', 'قمر وشوكولاتة، وقائمة كاملة في الأجواء نفسها.'),
    look: {
      title: l('Une envie de douceur ?', 'Craving something sweet?', 'هل تشتهي شيئًا حلوًا؟'),
      text: l('Des rayures chocolat, des cartes couleur crème et un titre écrit à la main pour chaque catégorie.', 'Chocolate stripes, cream-coloured cards and a handwritten title for each category.', 'خطوط بلون الشوكولاتة وبطاقات كريمية وعنوان بخط اليد لكل فئة.'),
    },
    range: {
      title: l('À toute heure, surtout le soir.', 'At any hour, especially at night.', 'في كل وقت، وخاصة في المساء.'),
      text: l('Mini pancakes, glaces, milk-shakes. Une nouvelle recette ? Elle s’ajoute en ligne.', 'Mini pancakes, ice cream, milkshakes. A new recipe? It’s added online.', 'ميني بان كيك ومثلجات وميلك شيك. وصفة جديدة؟ تُضاف عبر الإنترنت.'),
    },
  },
  {
    slug: 'soul-espresso',
    number: '012',
    name: 'Soul Espresso',
    photos: { cover: soulEspressoCover, hand: soulEspressoHand, phones: soulEspressoPhones, table: soulEspressoTable },
    lead: l('Moins de bruit, plus de café : du beige, du noir, et rien de trop.', 'Less noise, more coffee: beige, black and nothing extra.', 'ضجيج أقل وقهوة أكثر: بيج وأسود ولا شيء زائد.'),
    look: {
      title: l('Simple, et bien fait.', 'Simple, and well made.', 'بسيط ومتقن.'),
      text: l('Du beige, du noir et une vapeur de café dessinée au trait. Rien ne gêne la lecture.', 'Beige, black and a line-drawn wisp of coffee steam. Nothing gets in the way of reading.', 'بيج وأسود وبخار قهوة مرسوم بالخطوط. لا شيء يعيق القراءة.'),
    },
    range: {
      title: l('Du brunch au dernier café.', 'From brunch to the last coffee.', 'من البرانش إلى آخر قهوة.'),
      text: l('Toasts salés, sushi, jus : une carte longue qui reste facile à parcourir.', 'Savoury toasts, sushi, juices: a long menu that stays easy to browse.', 'توست مالح وسوشي وعصائر: قائمة طويلة يسهل تصفحها.'),
    },
  },
  {
    slug: 'patisserie-plaza',
    number: '013',
    name: 'Pâtisserie Plaza',
    photos: { cover: patisseriePlazaCover, hand: patisseriePlazaHand, phones: patisseriePlazaPhones, table: patisseriePlazaTable },
    lead: l('Du bois, du rouge, et beaucoup de gourmandise.', 'Wood, red, and plenty of treats.', 'خشب وأحمر والكثير من اللذة.'),
    look: {
      title: l('Un comptoir en bois.', 'A wooden counter.', 'طاولة من خشب.'),
      text: l('Le bois du fond rappelle une vraie table. Des titres rouges, et des photos qui donnent faim.', 'The wood in the background feels like a real table. Red titles, and photos that make you hungry.', 'خشب الخلفية يذكّر بطاولة حقيقية. عناوين حمراء وصور تفتح الشهية.'),
    },
    range: {
      title: l('Salé, sucré, et tout ce qui se boit.', 'Savoury, sweet and everything to drink.', 'مالح وحلو وكل ما يُشرب.'),
      text: l('Tacos, donuts, mocktails. Une nouveauté ? Elle s’ajoute en ligne.', 'Tacos, donuts, mocktails. Something new? It’s added online.', 'تاكوس ودونات وموكتيل. جديد؟ يُضاف عبر الإنترنت.'),
    },
  },
  {
    slug: 'wonder-foods',
    number: '014',
    name: 'Wonder Food’s',
    photos: { cover: wonderFoodsCover, hand: wonderFoodsHand, phones: wonderFoodsPhones, table: wonderFoodsTable },
    lead: l('Rouge, orange, jaune : ce menu ne passe pas inaperçu.', 'Red, orange, yellow: this menu does not go unnoticed.', 'أحمر وبرتقالي وأصفر: قائمة تلفت الانتباه.'),
    look: {
      title: l('Grand menu, grand goût.', 'Big menu, big taste.', 'قائمة كبيرة ومذاق كبير.'),
      text: l('Des couleurs franches, et des plats nommés en français et en arabe.', 'Bold colours, and dishes named in French and Arabic.', 'ألوان قوية وأطباق بأسمائها بالفرنسية والعربية.'),
    },
    range: {
      title: l('De la pizza au dessert, sans se perdre.', 'From pizza to dessert without getting lost.', 'من البيتزا إلى التحلية دون أن تضيع.'),
      text: l('Pizzas, crêpes, gaufres : la barre du haut mène droit à la bonne catégorie.', 'Pizzas, crêpes, waffles: the top bar leads straight to the right category.', 'بيتزا وكريب ووافل: الشريط العلوي يأخذك مباشرة إلى الفئة المطلوبة.'),
    },
  },
  {
    slug: 'la-jeunesse',
    number: '015',
    name: 'La Jeunesse',
    photos: { cover: laJeunesseCover, hand: laJeunesseHand, phones: laJeunessePhones, table: laJeunesseTable },
    lead: l('Du noir, de l’or, et des grillades.', 'Black, gold and grilled meat.', 'أسود وذهبي ومشاوٍ.'),
    look: {
      title: l('Le noir et l’or.', 'Black and gold.', 'الأسود والذهبي.'),
      text: l('Les plats ont leur bandeau, leur photo et leur prix en or. Les noms sont en français et en arabe.', 'Dishes have their own banner, photo and price in gold. Names are in French and Arabic.', 'للأطباق شريطها وصورتها وسعرها بالذهبي، والأسماء بالفرنسية والعربية.'),
    },
    range: {
      title: l('Un menu habillé pour le soir.', 'A menu dressed for the evening.', 'قائمة بحلّة المساء.'),
      text: l('Viande rouge, poutine, boxes. Un plat change ? La carte suit, en ligne.', 'Red meat, poutine, boxes. A dish changes? The menu follows, online.', 'لحوم حمراء وبوتين وبوكسات. تغيّر طبق؟ القائمة تتبعه عبر الإنترنت.'),
    },
  },
  {
    slug: 'fifty-fifty',
    number: '016',
    name: 'Fifty Fifty',
    photos: { cover: fiftyFiftyCover, hand: fiftyFiftyHand, phones: fiftyFiftyPhones, table: fiftyFiftyTable },
    lead: l('Moitié pizza, moitié plaisir : du rouge, du basilic et des pizzas qui débordent.', 'Half pizza, half fun: red, basil and overflowing pizzas.', 'نصف بيتزا ونصف متعة: أحمر وريحان وبيتزا سخية.'),
    look: {
      title: l('Les tailles, d’un coup d’œil.', 'Sizes at a glance.', 'الأحجام من نظرة واحدة.'),
      text: l('L, XL et XXL se comparent sur une seule ligne, avec leurs prix.', 'L, XL and XXL are compared on one line, with their prices.', 'أحجام L وXL وXXL تُقارن في سطر واحد مع أسعارها.'),
    },
    range: {
      title: l('Choisir est la seule difficulté.', 'Choosing is the only hard part.', 'الصعوبة الوحيدة هي الاختيار.'),
      text: l('Pizza XXL, burgers, fries : chaque catégorie s’ouvre en un geste.', 'XXL pizza, burgers, fries: each category opens with one tap.', 'بيتزا XXL وبرغر وبطاطا: كل فئة تُفتح بلمسة واحدة.'),
    },
  },
]

export const menuProjects: Project[] = menus.map(({ slug, number, name, photos, lead, look, range }) => ({
  slug: `menu-digital-${slug}`,
  category: 'dev',
  group: 'menu',
  number,
  client: name,
  year: '2026',
  kind: l('Menu digital', 'Digital menu', 'قائمة رقمية'),
  title: l(name, name, name),
  accent: l('en un scan.', 'in one scan.', 'بمسحة واحدة.'),
  lead,
  meta: {
    title: l(`Menu digital ${name} : QR code et trois langues`, `${name} digital menu: QR code, three languages`, `قائمة ${name} الرقمية: رمز QR وثلاث لغات`),
    description: l(
      `Le menu digital que Pixel a créé pour ${name} : un scan, trois langues, des prix modifiables en ligne et une carte QR pour chaque table.`,
      `The digital menu Pixel built for ${name}: one scan, three languages, prices updated online and a QR card for every table.`,
      `القائمة الرقمية التي أنجزتها Pixel لـ ${name}: مسحة واحدة وثلاث لغات وأسعار تُعدّل عبر الإنترنت وبطاقة QR لكل طاولة.`,
    ),
  },
  shareTitle: `${name} digital menu`,
  cover: { src: photos.cover, alt: l(`Le menu digital ${name} sur un iPhone`, `The ${name} digital menu on an iPhone`, `قائمة ${name} الرقمية على iPhone`) },
  link: { href: `/m/${slug}`, plain: true, label: l('Voir le menu', 'See the menu', 'شاهد القائمة') },
  facts: [
    { label: l('Client', 'Client', 'العميل'), value: l(name, name, name) },
    { label: l('Mission', 'Work', 'المهمة'), value: l('Menu digital et cartes QR', 'Digital menu and QR cards', 'قائمة رقمية وبطاقات QR') },
    { label: l('Langues', 'Languages', 'اللغات'), value: l('Français, anglais, arabe', 'French, English, Arabic', 'الفرنسية والإنجليزية والعربية') },
    { label: l('Année', 'Year', 'السنة'), value: l('2026', '2026', '2026') },
  ],
  chapters: [
    { src: photos.hand, alt: l(`Le menu ${name} dans une main`, `The ${name} menu held in a hand`, `قائمة ${name} في اليد`), ...look },
    { src: photos.phones, alt: l(`Trois écrans du menu ${name}`, `Three screens of the ${name} menu`, `ثلاث شاشات من قائمة ${name}`), ...range },
    {
      src: photos.table,
      alt: l(`La carte QR ${name} sur une table`, `The ${name} QR card on a table`, `بطاقة QR الخاصة بـ ${name} على الطاولة`),
      title: l('Une carte pour chaque table.', 'A card for every table.', 'بطاقة لكل طاولة.'),
      text: l('Le client scanne, le menu s’ouvre. La carte reprend le style du lieu.', 'The customer scans, the menu opens. The card follows the style of the place.', 'يمسح الزبون الرمز فتُفتح القائمة. والبطاقة بأسلوب المكان نفسه.'),
      points: [
        l('Rien à installer', 'Nothing to install', 'لا شيء للتثبيت'),
        l('Français, anglais et arabe', 'French, English and Arabic', 'الفرنسية والإنجليزية والعربية'),
        l('Un prix change ? On le modifie en ligne, sans rien réimprimer', 'A price changes? Update it online, with nothing to reprint', 'تغيّر سعر؟ يُعدّل عبر الإنترنت دون إعادة طباعة'),
      ],
    },
  ],
  quoteHref: '/menu-digital',
}))
