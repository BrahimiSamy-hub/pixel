import hand from '@/assets/projects/pixel-card/hand.webp'
import phones from '@/assets/projects/pixel-card/phones.webp'
import table from '@/assets/projects/pixel-card/table.webp'
import type { Post } from './types'

// Prices: src/shared/catalog/tapini.ts (TP-01, TP-02, TP-10).
export const carteDigitale: Post = {
  slug: 'carte-de-visite-digitale-nfc-algerie',
  category: 'design',
  service: 'tapini',
  date: '2026-12-29',
  author: 'Abdelali Bougherara',
  image: table,
  href: '/carte-visite-digitale',
  copy: {
    fr: {
      title: 'Carte de visite digitale en Algérie : NFC ou QR code, et à quel prix ?',
      seoTitle: 'Carte de visite digitale NFC en Algérie : prix',
      excerpt: 'Ce que fait vraiment une carte NFC, les téléphones qui la lisent, nos prix en dinars et les cas où le papier reste meilleur.',
      answer:
        'Une carte de visite digitale est une page web avec vos coordonnées, ouverte par une puce NFC ou un QR code, sans application. Chez Pixel, une carte PVC avec puce coûte 3 500 DA, ou 4 000 DA avec votre design. Si votre numéro change, vous gardez la même carte.',
      sections: [
        {
          h: 'Nos prix',
          p: ['Une seule carte suffit par personne, puisqu’elle ne se donne pas : elle se montre.'],
          table: {
            head: ['Support', 'Pour qui', 'Prix'],
            rows: [
              ['Carte PVC avec puce', 'Une personne', '3 500 DA'],
              ['Carte PVC à votre design', 'Une marque, une équipe', '4 000 DA'],
              ['Sticker NFC', 'Comptoir, vitrine', '2 000 DA'],
            ],
            note: 'Prix à la pièce, décembre 2026.',
          },
          after: ['Pour une équipe de cinq commerciaux avec des cartes à votre design, comptez donc 20 000 DA.'],
        },
        {
          h: 'NFC ou QR code ?',
          p: ['Les deux ouvrent la même page. La puce est plus agréable ; le QR code marche presque partout. Prenez les deux.'],
          table: {
            head: ['', 'Puce NFC', 'QR code'],
            rows: [
              ['Geste', 'Approcher la carte', 'Ouvrir l’appareil photo'],
              ['Distance', 'Quelques centimètres', 'Selon la taille du code'],
              ['Téléphone', 'Avec NFC activé', 'Avec appareil photo'],
              ['Peut s’imprimer', 'Non', 'Oui, partout'],
            ],
            note: 'Les iPhone lisent une puce sans application à partir des modèles XS et XR. Sur Android, le NFC doit exister et être activé.',
          },
          image: { src: hand, alt: 'Carte NFC approchée d’un iPhone qui affiche la carte digitale de Pixel', caption: 'La page s’ouvre dans le navigateur. Rien à installer.' },
        },
        {
          h: 'Que mettre sur la page ?',
          p: ['Pensez à ce que la personne veut faire juste après vous avoir rencontré :'],
          list: [
            'enregistrer votre numéro : c’est le premier bouton, bien visible',
            'vous écrire sur WhatsApp',
            'trouver votre adresse sur une carte',
            'voir votre travail : portfolio, menu ou catalogue',
            'vous suivre sur un ou deux réseaux, pas sur sept',
          ],
          after: ['Vous pouvez ouvrir [la nôtre](https://pixelcreativeagency.net/c/pixel) pour juger. C’est celle que l’on voit sur les photos de cet article.'],
        },
        {
          h: 'Une page, trois langues',
          p: ['Un partenaire étranger, un client de Batna et un fournisseur d’Alger ne lisent pas forcément la même langue. Notre page existe en français, en arabe et en anglais, avec la même carte.'],
          image: { src: phones, alt: 'La carte digitale de Pixel en français, anglais et arabe sur trois iPhone', caption: 'La même carte en trois langues.' },
        },
        {
          h: 'Quand le papier reste meilleur',
          p: [
            'Dans un salon, vous ne pouvez pas laisser votre carte PVC sur chaque stand. Une administration demande parfois encore une carte à agrafer au dossier. Et certaines personnes n’aiment pas sortir leur téléphone.',
            'Notre conseil : une carte NFC pour vous, et un petit tirage papier avec le même QR code au dos. Une fois la page modifiée, les deux restent justes.',
          ],
        },
        {
          h: 'Trois vérifications avant de commander',
          p: [],
          steps: [
            'Demandez qui possède l’adresse de la page, et ce qui se passe si vous changez de prestataire.',
            'Vérifiez que vous pouvez modifier vos informations. Chez nous, cela se fait depuis l’application Pixel.',
            'Testez la carte avec un iPhone et un Android, sans coque épaisse ni métal entre les deux.',
          ],
          after: ['Vous tenez un restaurant ? Le même principe existe pour [le menu QR code](/blog/menu-qr-code-restaurant-algerie). Et si vous n’avez pas encore de logo, commencez par [le créer](/blog/creer-logo-entreprise-algerie).'],
        },
      ],
      sources: [{ label: 'Apple : lecture des étiquettes NFC en arrière-plan (en anglais)', href: 'https://developer.apple.com/documentation/corenfc/adding-support-for-background-tag-reading' }],
      cta: 'Voir la carte digitale',
    },
    en: {
      title: 'Digital business cards in Algeria: NFC or QR code, and at what price?',
      seoTitle: 'Digital NFC Business Cards in Algeria: Prices',
      excerpt: 'What an NFC card really does, which phones read it, our prices in dinars and when paper is still better.',
      answer:
        'A digital business card is a web page with your details, opened by an NFC chip or a QR code, with no app. At Pixel, a PVC card with a chip costs 3,500 DA, or 4,000 DA with your own design. If your number changes, you keep the same card.',
      sections: [
        {
          h: 'Our prices',
          p: ['One card per person is enough: you show it, you don’t give it away.'],
          table: {
            head: ['Item', 'For', 'Price'],
            rows: [
              ['PVC card with chip', 'One person', '3,500 DA'],
              ['PVC card in your design', 'A brand or team', '4,000 DA'],
              ['NFC sticker', 'Counter, window', '2,000 DA'],
            ],
            note: 'Price each, December 2026.',
          },
          after: ['A sales team of five with cards in your design would cost 20,000 DA.'],
        },
        {
          h: 'NFC or QR code?',
          p: ['Both open the same page. The chip feels nicer; the QR code works almost everywhere. Have both.'],
          table: {
            head: ['', 'NFC chip', 'QR code'],
            rows: [
              ['Gesture', 'Hold the card close', 'Open the camera'],
              ['Distance', 'A few centimetres', 'Depends on the code’s size'],
              ['Phone', 'With NFC switched on', 'With a camera'],
              ['Can be printed', 'No', 'Yes, anywhere'],
            ],
            note: 'iPhones read a chip without an app from the XS and XR onwards. On Android, the phone needs NFC and it must be on.',
          },
          image: { src: hand, alt: 'NFC card held near an iPhone showing Pixel’s digital card', caption: 'The page opens in the browser. Nothing to install.' },
        },
        {
          h: 'What should the page show?',
          p: ['Think of what someone wants to do just after meeting you:'],
          list: ['save your number: that is the first, most visible button', 'message you on WhatsApp', 'find your address on a map', 'see your work: portfolio, menu or catalogue', 'follow you on one or two networks, not seven'],
          after: ['Open [ours](https://pixelcreativeagency.net/c/pixel) and judge for yourself. It is the one in this article’s photos.'],
        },
        {
          h: 'One page, three languages',
          p: ['A foreign partner, a customer in Batna and a supplier in Algiers may not read the same language. Our page comes in French, Arabic and English, with the same card.'],
          image: { src: phones, alt: 'Pixel’s digital card in French, English and Arabic on three iPhones', caption: 'The same card in three languages.' },
        },
        {
          h: 'When paper is still better',
          p: [
            'At a trade fair, you can’t leave your PVC card on every stand. Some offices still want a card to staple to a file. And some people don’t like taking out their phone.',
            'Our advice: one NFC card for you and a small paper run with the same QR code on the back. When the page is updated, both stay correct.',
          ],
        },
        {
          h: 'Three checks before you order',
          p: [],
          steps: ['Ask who owns the page’s address, and what happens if you change supplier.', 'Make sure you can edit your details. With ours, you do it in the Pixel app.', 'Test the card on an iPhone and an Android phone, with no thick case or metal in between.'],
          after: ['Running a restaurant? The same idea works for [QR code menus](/blog/menu-qr-code-restaurant-algerie). No logo yet? Start by [creating one](/blog/creer-logo-entreprise-algerie).'],
        },
      ],
      sources: [{ label: 'Apple: background NFC tag reading', href: 'https://developer.apple.com/documentation/corenfc/adding-support-for-background-tag-reading' }],
      cta: 'See the digital card',
    },
    ar: {
      title: 'بطاقة الزيارة الرقمية في الجزائر: NFC أم رمز QR وبأي سعر؟',
      seoTitle: 'بطاقة زيارة رقمية NFC في الجزائر: الأسعار',
      excerpt: 'ماذا تفعل بطاقة NFC فعلًا، والهواتف التي تقرؤها، وأسعارنا بالدينار، ومتى يبقى الورق أفضل.',
      answer:
        'بطاقة الزيارة الرقمية صفحة ويب فيها معلوماتك، تُفتح بشريحة NFC أو برمز QR دون تطبيق. عند Pixel تكلّف بطاقة PVC بشريحة 3 500 دج، أو 4 000 دج بتصميمك الخاص. وإذا تغيّر رقمك تبقى البطاقة نفسها.',
      sections: [
        {
          h: 'أسعارنا',
          p: ['تكفي بطاقة واحدة لكل شخص، فهي تُعرض ولا تُوزَّع.'],
          table: {
            head: ['الوسيلة', 'لمن؟', 'السعر'],
            rows: [
              ['بطاقة PVC بشريحة', 'شخص واحد', '3 500 دج'],
              ['بطاقة PVC بتصميمك', 'علامة أو فريق', '4 000 دج'],
              ['ملصق NFC', 'كونتوار أو واجهة', '2 000 دج'],
            ],
            note: 'السعر للقطعة، ديسمبر 2026.',
          },
          after: ['فريق من خمسة بائعين ببطاقات من تصميمك يكلّف إذن 20 000 دج.'],
        },
        {
          h: 'شريحة NFC أم رمز QR؟',
          p: ['كلاهما يفتح الصفحة نفسها. الشريحة أمتع في الاستعمال، والرمز يعمل في كل مكان تقريبًا. خذهما معًا.'],
          table: {
            head: ['', 'شريحة NFC', 'رمز QR'],
            rows: [
              ['الحركة', 'تقريب البطاقة', 'فتح الكاميرا'],
              ['المسافة', 'بضعة سنتيمترات', 'حسب حجم الرمز'],
              ['الهاتف', 'مع تفعيل NFC', 'بكاميرا'],
              ['قابل للطباعة', 'لا', 'نعم، في أي مكان'],
            ],
            note: 'تقرأ هواتف iPhone الشريحة دون تطبيق ابتداءً من XS وXR. وفي Android يجب أن تتوفر خاصية NFC وأن تكون مفعّلة.',
          },
          image: { src: hand, alt: 'بطاقة NFC قرب iPhone يعرض بطاقة Pixel الرقمية', caption: 'تُفتح الصفحة في المتصفح دون تثبيت أي شيء.' },
        },
        {
          h: 'ماذا تضع في الصفحة؟',
          p: ['فكّر فيما يريده الشخص بعد لقائك مباشرة:'],
          list: ['حفظ رقمك: هذا هو الزر الأول والأوضح', 'مراسلتك على واتساب', 'إيجاد عنوانك على الخريطة', 'رؤية عملك: أعمال سابقة أو قائمة أو كتالوج', 'متابعتك على شبكة أو شبكتين لا سبع'],
          after: ['افتح [بطاقتنا](https://pixelcreativeagency.net/c/pixel) واحكم بنفسك. هي التي تظهر في صور هذا المقال.'],
        },
        {
          h: 'صفحة واحدة بثلاث لغات',
          p: ['قد لا يقرأ شريك أجنبي وزبون من باتنة ومورّد من العاصمة اللغة نفسها. صفحتنا متوفرة بالعربية والفرنسية والإنجليزية بالبطاقة نفسها.'],
          image: { src: phones, alt: 'بطاقة Pixel الرقمية بالفرنسية والإنجليزية والعربية على ثلاثة هواتف', caption: 'البطاقة نفسها بثلاث لغات.' },
        },
        {
          h: 'متى يبقى الورق أفضل؟',
          p: [
            'في المعارض لا يمكنك ترك بطاقة PVC في كل جناح. وبعض الإدارات ما زالت تطلب بطاقة تُرفق بالملف. وهناك من لا يحب إخراج هاتفه.',
            'نصيحتنا: بطاقة NFC لك، وكمية ورقية صغيرة على ظهرها رمز QR نفسه. عند تعديل الصفحة تبقى الاثنتان صحيحتين.',
          ],
        },
        {
          h: 'ثلاثة أمور تتحقق منها قبل الطلب',
          p: [],
          steps: ['اسأل من يملك عنوان الصفحة وماذا يحدث إذا غيّرت المزوّد.', 'تأكد من إمكانية تعديل معلوماتك. عندنا يتم ذلك من تطبيق Pixel.', 'جرّب البطاقة على iPhone وAndroid دون غطاء سميك أو معدن بينهما.'],
          after: ['لديك مطعم؟ الفكرة نفسها موجودة في [القائمة برمز QR](/blog/menu-qr-code-restaurant-algerie). ليس لديك شعار بعد؟ ابدأ [بتصميمه](/blog/creer-logo-entreprise-algerie).'],
        },
      ],
      sources: [{ label: 'Apple: قراءة شرائح NFC في الخلفية (بالإنجليزية)', href: 'https://developer.apple.com/documentation/corenfc/adding-support-for-background-tag-reading' }],
      cta: 'شاهد البطاقة الرقمية',
    },
  },
}
