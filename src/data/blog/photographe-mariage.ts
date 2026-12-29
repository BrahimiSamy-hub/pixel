import cortege from '@/assets/portfolio/wedding/wedding.jpg'
import groom from '@/assets/portfolio/wedding/wedding3.jpg'
import details from '@/assets/portfolio/wedding/wedding9.jpg'
import type { Post } from './types'

// Packs, extras and photobooks: src/shared/catalog/events.ts.
export const photographeMariage: Post = {
  slug: 'choisir-photographe-mariage-algerie',
  category: 'wedding',
  service: 'events',
  date: '2026-12-10',
  updated: '2026-12-29',
  author: 'Ahmed Cheribet',
  image: groom,
  imagePosition: '50% 20%',
  href: '/mariage',
  copy: {
    fr: {
      title: 'Photographe de mariage en Algérie : prix, équipe et questions à poser',
      seoTitle: 'Photographe de mariage en Algérie : prix et conseils',
      excerpt: 'Six packs comparés ligne par ligne, le calcul des options et les questions à poser avant de verser une avance.',
      answer:
        'Chez Pixel, un pack mariage photo et vidéo coûte de 29 000 DA (2 photographes) à 130 000 DA (6 photographes, film 6K, drone). Pour choisir, regardez d’abord la taille de l’équipe, puis si les préparatifs, le photobook et le drone sont compris.',
      sections: [
        {
          h: 'Nos six packs comparés',
          p: ['Tous les packs comprennent la photo et la vidéo. Voici ce qui change vraiment de l’un à l’autre.'],
          table: {
            head: ['Pack', 'Équipe', 'Film', 'Prix'],
            rows: [
              ['Rose', '2', 'Full HD', '29 000 DA'],
              ['Jasmin', '4', 'Full HD', '39 000 DA'],
              ['Iris', '4', 'Full HD', '48 000 DA'],
              ['Lilas', '4', '4K', '68 000 DA'],
              ['Tulip', '6', '4K', '99 000 DA'],
              ['Orchidée', '6', '6K + court métrage', '130 000 DA'],
            ],
            note: 'Prix de décembre 2026. La colonne « Équipe » indique le nombre de photographes. Déplacement hors wilaya en plus, sur devis.',
          },
          after: ['Le photobook et la retouche commencent au pack Jasmin, les préparatifs d’un des mariés au pack Iris, le drone au pack Lilas. Tulip et Orchidée couvrent les deux préparatifs et ajoutent une séance en studio.'],
        },
        {
          h: 'Faut-il prendre des options ou le pack au-dessus ?',
          p: ['C’est le calcul que peu de couples font. Deux exemples avec nos prix :'],
          list: [
            'Rose + préparatifs (3 000 DA) + photobook A4 (7 000 DA) = 39 000 DA. C’est le prix du pack Jasmin, qui comprend le photobook, la retouche et deux photographes de plus, mais pas les préparatifs.',
            'Iris + drone (14 000 DA) = 62 000 DA. Pour 6 000 DA de plus, le pack Lilas donne le drone et un film en 4K.',
          ],
          after: ['Dès que vous ajoutez deux options, comparez donc avec le pack suivant.'],
        },
        {
          h: 'De combien de photographes avez-vous besoin ?',
          p: [
            'Un mariage algérien se passe souvent à plusieurs endroits en même temps. Pendant que la mariée se prépare, le marié est ailleurs, puis tout le monde se retrouve pour le cortège.',
            'Écrivez l’heure et l’adresse de chaque moment. Si deux moments se croisent, il faut deux équipes. Et si les invitées sont dans une salle séparée, demandez dès le départ qui y entrera pour filmer.',
          ],
          image: { src: cortege, alt: 'Cortège de mariage de nuit, avec des fumigènes rouges autour de la voiture', caption: 'Un cortège de nuit : peu de lumière, de la fumée et une seule chance.' },
        },
        {
          h: 'Demandez un mariage entier, pas dix belles photos',
          p: ['Un compte Instagram montre les meilleures images d’une année. Demandez plutôt une galerie complète et regardez :'],
          list: [
            'les photos dans une salle sombre : les visages sont-ils nets et de la bonne couleur ?',
            'les grands-parents et les invités, pas seulement les mariés',
            'le début et la fin de la soirée, quand l’équipe est fatiguée',
            'le son du film pendant les discours et la musique',
          ],
          image: { src: details, alt: 'Chaussures, parfum, bijoux et bouquet de la mariée', caption: 'Les détails se photographient pendant les préparatifs. Rassemblez-les la veille dans une boîte.' },
        },
        {
          h: 'Les questions à poser avant l’avance',
          p: ['Demandez des réponses écrites, même par message :'],
          steps: [
            'Qui sera présent le jour même, et qui remplace une personne malade ?',
            'À quelle heure l’équipe arrive-t-elle et repart-elle ?',
            'Combien de photos retouchées recevrons-nous, et quand ?',
            'Où sont gardées les copies, et pendant combien de temps ?',
            'Pouvons-nous refuser que nos photos soient publiées ?',
            'Que devient l’avance si la date change ?',
          ],
        },
        {
          h: 'Quand réserver ?',
          p: [
            'Dès que la salle est confirmée. En été, une équipe reçoit plusieurs demandes pour les mêmes week-ends. Vous pouvez réserver la date d’abord et choisir le pack ensuite.',
            'Nous travaillons depuis Alger et Batna. Voyez nos pages [photographe de mariage à Alger](/photographe-mariage-alger) et [à Batna](/photographe-mariage-batna).',
          ],
        },
      ],
      cta: 'Comparer nos 6 packs',
    },
    en: {
      title: 'Wedding photographers in Algeria: prices, team size and what to ask',
      seoTitle: 'Wedding Photographer in Algeria: Prices and Tips',
      excerpt: 'Six packs compared line by line, the maths on extras and the questions to ask before paying a deposit.',
      answer:
        'At Pixel, a photo and video wedding pack costs from 29,000 DA (2 photographers) to 130,000 DA (6 photographers, 6K film, drone). Look at team size first, then check whether the preparations, photobook and drone are included.',
      sections: [
        {
          h: 'Our six packs compared',
          p: ['Every pack includes photo and video. This is what really changes between them.'],
          table: {
            head: ['Pack', 'Team', 'Film', 'Price'],
            rows: [
              ['Rose', '2', 'Full HD', '29,000 DA'],
              ['Jasmin', '4', 'Full HD', '39,000 DA'],
              ['Iris', '4', 'Full HD', '48,000 DA'],
              ['Lilas', '4', '4K', '68,000 DA'],
              ['Tulip', '6', '4K', '99,000 DA'],
              ['Orchidée', '6', '6K + short film', '130,000 DA'],
            ],
            note: 'December 2026 prices. “Team” is the number of photographers. Travel outside the wilaya is extra, on quote.',
          },
          after: ['Retouching and a photobook start with Jasmin, one partner’s preparations with Iris and the drone with Lilas. Tulip and Orchidée cover both preparations and add a studio session.'],
        },
        {
          h: 'Add extras, or take the next pack up?',
          p: ['Few couples do this sum. Two examples with our prices:'],
          list: [
            'Rose + preparations (3,000 DA) + A4 photobook (7,000 DA) = 39,000 DA. That is the price of Jasmin, which has the photobook, retouching and two more photographers, but not the preparations.',
            'Iris + drone (14,000 DA) = 62,000 DA. For 6,000 DA more, Lilas gives you the drone and a 4K film.',
          ],
          after: ['As soon as you add two extras, compare with the next pack.'],
        },
        {
          h: 'How many photographers do you need?',
          p: [
            'An Algerian wedding often happens in several places at once. While the bride gets ready, the groom is somewhere else, and then everyone meets for the procession.',
            'Write down the time and address of each moment. If two overlap, you need two teams. If women celebrate in a separate room, ask early who will film there.',
          ],
          image: { src: cortege, alt: 'Night wedding procession with red flares around the car', caption: 'A procession at night: little light, smoke and only one chance.' },
        },
        {
          h: 'Ask for a whole wedding, not ten great photos',
          p: ['An Instagram account shows the best pictures of a year. Ask for one complete gallery and check:'],
          list: ['photos in a dark hall: are faces sharp and the right colour?', 'grandparents and guests, not only the couple', 'the start and the end of the evening, when the team is tired', 'the film’s sound during speeches and music'],
          image: { src: details, alt: 'The bride’s shoes, perfume, jewellery and bouquet', caption: 'Details are photographed during the preparations. Put them all in one box the night before.' },
        },
        {
          h: 'Questions to ask before the deposit',
          p: ['Get the answers in writing, even by message:'],
          steps: [
            'Who will be there on the day, and who replaces someone who is ill?',
            'What time does the team arrive and leave?',
            'How many retouched photos will we get, and when?',
            'Where are copies kept, and for how long?',
            'Can we refuse to have our photos published?',
            'What happens to the deposit if the date changes?',
          ],
        },
        {
          h: 'When should you book?',
          p: [
            'As soon as the venue is confirmed. In summer, a team gets several requests for the same weekends. You can hold the date first and choose the pack later.',
            'We work from Algiers and Batna: see [wedding photography in Algiers](/photographe-mariage-alger) and [in Batna](/photographe-mariage-batna).',
          ],
        },
      ],
      cta: 'Compare our 6 wedding packs',
    },
    ar: {
      title: 'مصوّر أعراس في الجزائر: الأسعار والفريق والأسئلة المهمة',
      seoTitle: 'مصوّر أعراس في الجزائر: الأسعار ونصائح الاختيار',
      excerpt: 'مقارنة ست باقات سطرًا بسطر، وحساب الإضافات، والأسئلة التي تطرحها قبل دفع العربون.',
      answer:
        'تكلّف باقة تصوير العرس بالصور والفيديو عند Pixel من 29 000 دج (مصوّران) إلى 130 000 دج (ستة مصورين وفيلم 6K ودرون). ابدأ بعدد أفراد الفريق، ثم تحقق إن كانت التحضيرات والألبوم والدرون مشمولة.',
      sections: [
        {
          h: 'مقارنة باقاتنا الست',
          p: ['كل الباقات تشمل الصور والفيديو. هذا ما يتغيّر فعلًا بينها.'],
          table: {
            head: ['الباقة', 'الفريق', 'الفيلم', 'السعر'],
            rows: [
              ['Rose', '2', 'Full HD', '29 000 دج'],
              ['Jasmin', '4', 'Full HD', '39 000 دج'],
              ['Iris', '4', 'Full HD', '48 000 دج'],
              ['Lilas', '4', '4K', '68 000 دج'],
              ['Tulip', '6', '4K', '99 000 دج'],
              ['Orchidée', '6', '6K + فيلم قصير', '130 000 دج'],
            ],
            note: 'أسعار ديسمبر 2026. «الفريق» هو عدد المصورين. التنقل خارج الولاية يُضاف حسب الطلب.',
          },
          after: ['يبدأ تعديل الصور والألبوم من باقة Jasmin، وتحضيرات أحد العروسين من Iris، والدرون من Lilas. أما Tulip وOrchidée فتغطيان تحضيرات العروسين معًا وتضيفان جلسة في الاستوديو.'],
        },
        {
          h: 'إضافات أم الباقة الأعلى؟',
          p: ['حساب لا يقوم به كثير من العرسان. مثالان بأسعارنا:'],
          list: [
            'باقة Rose + التحضيرات (3 000 دج) + ألبوم A4 (7 000 دج) = 39 000 دج. وهو سعر Jasmin التي تشمل الألبوم وتعديل الصور ومصوّرين إضافيين، لكن دون التحضيرات.',
            'باقة Iris + الدرون (14 000 دج) = 62 000 دج. بزيادة 6 000 دج تمنحك Lilas الدرون وفيلمًا بجودة 4K.',
          ],
          after: ['إذا أضفت خيارين فقارن دائمًا مع الباقة التالية.'],
        },
        {
          h: 'كم مصوّرًا تحتاج؟',
          p: [
            'كثيرًا ما يجري العرس الجزائري في أكثر من مكان في الوقت نفسه. تتحضّر العروس في مكان والعريس في مكان آخر، ثم يلتقي الجميع في الموكب.',
            'اكتب وقت كل لحظة وعنوانها. إذا تزامنت لحظتان فأنت بحاجة إلى فريقين. وإذا كانت قاعة النساء منفصلة فاسأل من البداية عمّن سيصوّر فيها.',
          ],
          image: { src: cortege, alt: 'موكب عرس ليلي بشماريخ حمراء حول السيارة', caption: 'موكب ليلي: ضوء قليل ودخان وفرصة واحدة.' },
        },
        {
          h: 'اطلب عرسًا كاملًا لا عشر صور جميلة',
          p: ['حساب إنستغرام يعرض أجمل صور السنة. اطلب ألبومًا كاملًا وانتبه إلى:'],
          list: ['الصور في قاعة مظلمة: هل الوجوه واضحة وألوانها طبيعية؟', 'الأجداد والمدعوين، لا العروسين فقط', 'بداية السهرة ونهايتها عندما يتعب الفريق', 'صوت الفيلم أثناء الكلمات والموسيقى'],
          image: { src: details, alt: 'حذاء العروس وعطرها ومجوهراتها وباقة الورد', caption: 'تُصوَّر التفاصيل أثناء التحضيرات. اجمعوها في علبة واحدة من الليلة السابقة.' },
        },
        {
          h: 'أسئلة قبل دفع العربون',
          p: ['اطلب إجابات مكتوبة ولو في رسالة:'],
          steps: ['من سيحضر يوم العرس، ومن يعوّض من يمرض؟', 'متى يصل الفريق ومتى يغادر؟', 'كم صورة معدّلة سنستلم ومتى؟', 'أين تُحفظ النسخ وإلى متى؟', 'هل يمكننا رفض نشر صورنا؟', 'ماذا يحدث للعربون إذا تغيّر التاريخ؟'],
        },
        {
          h: 'متى تحجز؟',
          p: [
            'فور تأكيد القاعة. في الصيف تصل الفريق عدة طلبات لنهايات الأسبوع نفسها. يمكنك حجز التاريخ أولًا ثم اختيار الباقة.',
            'نعمل من الجزائر العاصمة وباتنة: اطّلع على [تصوير الأعراس في العاصمة](/photographe-mariage-alger) و[في باتنة](/photographe-mariage-batna).',
          ],
        },
      ],
      cta: 'قارن باقاتنا الست',
    },
  },
}
