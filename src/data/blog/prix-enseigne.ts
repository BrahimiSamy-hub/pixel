import lightbox from '@/assets/signs/lightbox.jpg'
import cuistot from '@/assets/signs/cuistot.jpg'
import lavilla from '@/assets/signs/lavilla.jpg'
import type { Post } from './types'

// Prices: src/shared/catalog/enseigne.ts. Examples are area × price per m², material only.
export const prixEnseigne: Post = {
  slug: 'prix-enseigne-lumineuse-algerie',
  category: 'design',
  service: 'enseigne',
  date: '2026-12-20',
  updated: '2026-12-29',
  author: 'Mohamed Salah Bouzidi',
  image: lavilla,
  href: '/publicite',
  copy: {
    fr: {
      title: 'Prix d’une enseigne lumineuse en Algérie : nos tarifs au m²',
      seoTitle: 'Prix d’une enseigne lumineuse en Algérie au m²',
      excerpt: 'Forex, Alucobond, PMMA et LED : nos vrais prix en dinars, trois tailles déjà calculées et ce qui s’ajoute à la matière.',
      answer:
        'Chez Pixel, la matière d’une enseigne coûte de 2 500 DA/m² (Forex 5 mm) à 7 000 DA/m² (PMMA). Pour un panneau de 3 × 1 m en Alucobond, comptez 15 000 DA de matière. L’éclairage LED, la découpe, la structure et la pose s’ajoutent et se chiffrent sur devis.',
      sections: [
        {
          h: 'Combien coûte chaque matière ?',
          p: ['On multiplie la largeur par la hauteur, puis par le prix au m² de la matière. Voici nos prix de décembre 2026.'],
          table: {
            head: ['Matière', 'Prix au m²', 'Plaque'],
            rows: [
              ['Forex blanc 5 mm', '2 500 DA', '122 × 244 cm'],
              ['Forex blanc 8 mm', '3 500 DA', '122 × 244 cm'],
              ['Forex blanc 10 mm', '4 000 DA', '122 × 244 cm'],
              ['Forex noir 10 mm', '4 500 DA', '122 × 244 cm'],
              ['Alucobond 5 mm', '5 000 DA', '122 × 244 cm'],
              ['Alucobond 5 mm grand format', '5 500 DA', '150 × 300 cm'],
              ['PMMA 2,8 mm', '7 000 DA', '122 × 244 cm'],
              ['Autocollant de découpe', '2 400 DA', 'au m²'],
            ],
            note: 'Prix de la matière seule. L’Alucobond standard existe en 31 coloris, le PMMA en 15.',
          },
          after: ['Vous hésitez entre deux matières ? Notre guide [Forex, Alucobond, PMMA ou néon LED](/blog/enseigne-lumineuse-quel-materiau) explique laquelle va dehors, dedans ou en vitrine.'],
        },
        {
          h: 'Trois tailles d’enseigne déjà calculées',
          p: ['Pour vous situer avant de nous appeler, voici le prix de la matière pour trois largeurs de façade.'],
          table: {
            head: ['Matière', '2 × 0,8 m', '3 × 1 m', '4 × 1,2 m'],
            rows: [
              ['Forex blanc 5 mm', '4 000 DA', '7 500 DA', '12 000 DA'],
              ['Forex blanc 10 mm', '6 400 DA', '12 000 DA', '19 200 DA'],
              ['Alucobond 5 mm', '8 000 DA', '15 000 DA', '24 000 DA'],
              ['PMMA 2,8 mm', '11 200 DA', '21 000 DA', '33 600 DA'],
            ],
            note: 'Largeur × hauteur × prix au m², sans éclairage, découpe, structure ni pose.',
          },
        },
        {
          h: 'Le détail qui change une façade de 3 mètres',
          p: [
            'Une plaque d’Alucobond standard mesure 244 cm de long. Un panneau de 3 m a donc besoin de deux morceaux, avec un raccord visible de près.',
            'Le grand format de 300 cm évite ce raccord. Pour 3 × 1 m, il coûte 16 500 DA au lieu de 15 000 DA : 1 500 DA de plus pour une façade d’un seul tenant. Il n’existe qu’en noir, blanc et gris. Si vous voulez une autre couleur, il faut prévoir le raccord dès la maquette et le placer entre deux lettres.',
          ],
        },
        {
          h: 'Combien ajoute l’éclairage LED ?',
          p: [
            'La lumière vient de petits modules de 7,5 × 2 cm. Un module blanc coûte 50 DA ; un module rouge, rose, bleu, vert ou jaune, 60 DA.',
            'Soixante modules blancs reviennent ainsi à 3 000 DA. Le bon nombre dépend de la taille des lettres et de l’intensité voulue : trop peu, et des taches sombres apparaissent entre les points de lumière.',
          ],
          image: { src: cuistot, alt: 'Maquette de l’enseigne ronde du restaurant Le Cuistot, éteinte puis allumée', caption: 'Le Cuistot, éteinte puis allumée. Nous validons toujours les deux versions sur maquette.' },
        },
        {
          h: 'Ce qui n’est pas dans le prix de la matière',
          p: ['Deux enseignes de même taille peuvent avoir des prix très différents. Le devis tient compte de :'],
          list: [
            'la découpe : des lettres en relief demandent plus de travail qu’un panneau plat',
            'le type de lumière : devant, derrière ou à l’intérieur d’un boîtier',
            'la structure métallique, selon l’état et la forme du mur',
            'la hauteur de pose et le matériel pour y accéder',
            'le déplacement, si la façade est loin de Batna ou d’Alger',
          ],
          image: { src: lightbox, alt: 'Maquette d’un boîtier lumineux vertical pour Speedy, éteint puis allumé', caption: 'Un boîtier lumineux pour Speedy : la forme et la profondeur comptent autant que la surface.' },
        },
        {
          h: 'Comment comparer deux devis d’enseigne',
          p: ['Un prix global ne dit rien. Demandez que ces cinq lignes soient écrites sur chaque devis :'],
          steps: [
            'La matière et son épaisseur, par exemple « Alucobond 5 mm » et pas seulement « aluminium ».',
            'Les dimensions exactes, et la présence ou non d’un raccord.',
            'Le nombre de modules LED et leur couleur.',
            'La pose : comprise ou non, à quelle hauteur, avec quel branchement.',
            'Ce qui est prévu si une partie de l’éclairage tombe en panne.',
          ],
        },
        {
          h: 'Ce qu’il faut nous envoyer pour un prix exact',
          p: [
            'Une photo de la façade prise de face, la largeur et la hauteur disponibles, et votre logo si vous en avez un. Vous recevez un devis sous 24 h et une maquette de l’enseigne sur votre façade.',
            'Pas encore de logo ? Commencez par là : une enseigne se fabrique à partir d’un fichier vectoriel. Nous expliquons les étapes dans [créer le logo de son entreprise](/blog/creer-logo-entreprise-algerie).',
          ],
        },
      ],
      cta: 'Voir nos enseignes',
    },
    en: {
      title: 'What an illuminated sign costs in Algeria: our prices per m²',
      seoTitle: 'Illuminated Sign Prices in Algeria, per m²',
      excerpt: 'Forex, Alucobond, PMMA and LED: our real prices in dinars, three sizes already worked out, and what comes on top of the material.',
      answer:
        'At Pixel, sign material costs from 2,500 DA per m² (5 mm Forex) to 7,000 DA per m² (PMMA). A 3 × 1 m Alucobond panel comes to 15,000 DA of material. LED lighting, cutting, the frame and fitting are added on a quote.',
      sections: [
        {
          h: 'What does each material cost?',
          p: ['Multiply width by height, then by the price per m². These are our prices in December 2026.'],
          table: {
            head: ['Material', 'Price per m²', 'Sheet'],
            rows: [
              ['White Forex 5 mm', '2,500 DA', '122 × 244 cm'],
              ['White Forex 8 mm', '3,500 DA', '122 × 244 cm'],
              ['White Forex 10 mm', '4,000 DA', '122 × 244 cm'],
              ['Black Forex 10 mm', '4,500 DA', '122 × 244 cm'],
              ['Alucobond 5 mm', '5,000 DA', '122 × 244 cm'],
              ['Alucobond 5 mm, large sheet', '5,500 DA', '150 × 300 cm'],
              ['PMMA 2.8 mm', '7,000 DA', '122 × 244 cm'],
              ['Cut vinyl', '2,400 DA', 'per m²'],
            ],
            note: 'Material only. Standard Alucobond comes in 31 colours, PMMA in 15. Forex is a light PVC board; Alucobond is an aluminium composite panel.',
          },
          after: ['Not sure which one you need? Our guide to [Forex, Alucobond, PMMA and LED neon](/blog/enseigne-lumineuse-quel-materiau) says which works outdoors, indoors or in a window.'],
        },
        {
          h: 'Three sign sizes, already worked out',
          p: ['A starting point before you call: the material cost for three shopfront widths.'],
          table: {
            head: ['Material', '2 × 0.8 m', '3 × 1 m', '4 × 1.2 m'],
            rows: [
              ['White Forex 5 mm', '4,000 DA', '7,500 DA', '12,000 DA'],
              ['White Forex 10 mm', '6,400 DA', '12,000 DA', '19,200 DA'],
              ['Alucobond 5 mm', '8,000 DA', '15,000 DA', '24,000 DA'],
              ['PMMA 2.8 mm', '11,200 DA', '21,000 DA', '33,600 DA'],
            ],
            note: 'Width × height × price per m², without lighting, cutting, frame or fitting.',
          },
        },
        {
          h: 'The detail that matters on a 3-metre shopfront',
          p: [
            'A standard Alucobond sheet is 244 cm long, so a 3 m panel needs two pieces and has a joint you can see up close.',
            'The 300 cm sheet avoids it. For 3 × 1 m it costs 16,500 DA instead of 15,000 DA: 1,500 DA more for a front in one piece. It only comes in black, white and grey. For any other colour, plan the joint on the mock-up and place it between two letters.',
          ],
        },
        {
          h: 'How much does LED lighting add?',
          p: [
            'The light comes from small modules measuring 7.5 × 2 cm. A white one costs 50 DA; red, pink, blue, green and yellow cost 60 DA.',
            'Sixty white modules therefore cost 3,000 DA. The right number depends on the size of the letters and how bright you want them: too few, and dark patches show between the points of light.',
          ],
          image: { src: cuistot, alt: 'Mock-up of the round sign for the restaurant Le Cuistot, off and then lit', caption: 'Le Cuistot, off and then lit. We always approve both versions on a mock-up.' },
        },
        {
          h: 'What the material price leaves out',
          p: ['Two signs of the same size can have very different prices. The quote depends on:'],
          list: [
            'cutting: raised letters take more work than a flat panel',
            'the lighting: in front, behind, or inside a light box',
            'the metal frame, depending on the wall',
            'how high it is fitted, and the equipment needed to reach it',
            'travel, if the shopfront is far from Batna or Algiers',
          ],
          image: { src: lightbox, alt: 'Mock-up of a tall light box for Speedy, off and then lit', caption: 'A light box for Speedy: shape and depth count as much as area.' },
        },
        {
          h: 'How to compare two sign quotes',
          p: ['A single total tells you nothing. Ask for these five lines on every quote:'],
          steps: [
            'The material and its thickness: “5 mm Alucobond”, not just “aluminium”.',
            'The exact dimensions, and whether there is a joint.',
            'The number of LED modules and their colour.',
            'Fitting: included or not, at what height, with what wiring.',
            'What happens if part of the lighting fails.',
          ],
        },
        {
          h: 'What to send us for an exact price',
          p: [
            'A photo of the shopfront taken straight on, the width and height available, and your logo if you have one. You get a quote within 24 hours and a mock-up of the sign on your own shopfront.',
            'No logo yet? Start there, because a sign is made from a vector file. We explain the steps in [creating your company logo](/blog/creer-logo-entreprise-algerie).',
          ],
        },
      ],
      cta: 'See our signs',
    },
    ar: {
      title: 'سعر اللافتة المضيئة في الجزائر: أسعارنا للمتر المربع',
      seoTitle: 'سعر اللافتة المضيئة في الجزائر للمتر المربع',
      excerpt: 'فوركس وألوكوبوند وPMMA وإضاءة LED: أسعارنا الحقيقية بالدينار، وثلاثة مقاسات محسوبة، وما يُضاف إلى سعر المادة.',
      answer:
        'عند Pixel، يتراوح سعر مادة اللافتة بين 2 500 دج للمتر المربع (فوركس 5 مم) و7 000 دج (PMMA). لوحة ألوكوبوند بمقاس 3 × 1 م تكلّف 15 000 دج من المادة. أما إضاءة LED والقص والهيكل والتركيب فتُضاف حسب عرض السعر.',
      sections: [
        {
          h: 'كم يكلّف كل نوع من المواد؟',
          p: ['اضرب العرض في الارتفاع، ثم في سعر المتر المربع. هذه أسعارنا في ديسمبر 2026.'],
          table: {
            head: ['المادة', 'سعر المتر المربع', 'اللوح'],
            rows: [
              ['فوركس أبيض 5 مم', '2 500 دج', '122 × 244 سم'],
              ['فوركس أبيض 8 مم', '3 500 دج', '122 × 244 سم'],
              ['فوركس أبيض 10 مم', '4 000 دج', '122 × 244 سم'],
              ['فوركس أسود 10 مم', '4 500 دج', '122 × 244 سم'],
              ['ألوكوبوند 5 مم', '5 000 دج', '122 × 244 سم'],
              ['ألوكوبوند 5 مم حجم كبير', '5 500 دج', '150 × 300 سم'],
              ['PMMA 2.8 مم', '7 000 دج', '122 × 244 سم'],
              ['ملصق مقصوص', '2 400 دج', 'للمتر المربع'],
            ],
            note: 'سعر المادة فقط. الألوكوبوند العادي متوفر بـ31 لونًا، وPMMA (بليكسي) بـ15 لونًا.',
          },
          after: ['محتار بين مادتين؟ يشرح دليلنا [فوركس أم ألوكوبوند أم PMMA أم نيون LED](/blog/enseigne-lumineuse-quel-materiau) ما يصلح للخارج وللداخل وللواجهة الزجاجية.'],
        },
        {
          h: 'ثلاثة مقاسات محسوبة مسبقًا',
          p: ['لتأخذ فكرة قبل أن تتصل بنا، هذا سعر المادة لثلاثة أحجام من الواجهات.'],
          table: {
            head: ['المادة', '2 × 0.8 م', '3 × 1 م', '4 × 1.2 م'],
            rows: [
              ['فوركس أبيض 5 مم', '4 000 دج', '7 500 دج', '12 000 دج'],
              ['فوركس أبيض 10 مم', '6 400 دج', '12 000 دج', '19 200 دج'],
              ['ألوكوبوند 5 مم', '8 000 دج', '15 000 دج', '24 000 دج'],
              ['PMMA 2.8 مم', '11 200 دج', '21 000 دج', '33 600 دج'],
            ],
            note: 'العرض × الارتفاع × سعر المتر المربع، دون الإضاءة والقص والهيكل والتركيب.',
          },
        },
        {
          h: 'تفصيل يهم كل واجهة بعرض 3 أمتار',
          p: [
            'طول لوح الألوكوبوند العادي 244 سم. لذلك تحتاج لافتة بعرض 3 أمتار إلى قطعتين، ويظهر الفاصل بينهما من قريب.',
            'اللوح الكبير بطول 300 سم يغنيك عن هذا الفاصل. لمقاس 3 × 1 م يكلّف 16 500 دج بدل 15 000 دج، أي 1 500 دج إضافية مقابل واجهة من قطعة واحدة. لكنه متوفر بالأسود والأبيض والرمادي فقط. إن أردت لونًا آخر، فحدّد مكان الفاصل في التصميم وضعه بين حرفين.',
          ],
        },
        {
          h: 'كم تضيف إضاءة LED؟',
          p: [
            'يأتي الضوء من وحدات صغيرة بمقاس 7.5 × 2 سم. سعر الوحدة البيضاء 50 دج، والحمراء أو الوردية أو الزرقاء أو الخضراء أو الصفراء 60 دج.',
            'ستون وحدة بيضاء تكلّف إذن 3 000 دج. العدد المناسب يتوقف على حجم الحروف وقوة الإضاءة التي تريدها: إن كان قليلًا ظهرت بقع مظلمة بين نقاط الضوء.',
          ],
          image: { src: cuistot, alt: 'تصميم اللافتة الدائرية لمطعم Le Cuistot مطفأة ثم مضاءة', caption: 'لافتة Le Cuistot مطفأة ثم مضاءة. نعتمد النسختين دائمًا على التصميم قبل التصنيع.' },
        },
        {
          h: 'ما لا يشمله سعر المادة',
          p: ['قد يختلف سعر لافتتين بالمقاس نفسه كثيرًا. يأخذ عرض السعر في الحسبان:'],
          list: [
            'القص: الحروف البارزة تتطلب عملًا أكثر من لوحة مسطحة',
            'نوع الإضاءة: من الأمام أو من الخلف أو داخل علبة ضوئية',
            'الهيكل المعدني حسب حالة الجدار وشكله',
            'ارتفاع التركيب والمعدات اللازمة للوصول إليه',
            'التنقل إذا كانت الواجهة بعيدة عن باتنة أو الجزائر العاصمة',
          ],
          image: { src: lightbox, alt: 'تصميم علبة ضوئية عمودية لمطعم Speedy مطفأة ثم مضاءة', caption: 'علبة ضوئية لمطعم Speedy: الشكل والعمق يؤثران في السعر بقدر المساحة.' },
        },
        {
          h: 'كيف تقارن بين عرضي سعر',
          p: ['السعر الإجمالي وحده لا يكفي. اطلب كتابة هذه البنود الخمسة في كل عرض:'],
          steps: [
            'المادة وسُمكها، مثل «ألوكوبوند 5 مم» وليس «ألمنيوم» فقط.',
            'المقاسات الدقيقة، وهل يوجد فاصل أم لا.',
            'عدد وحدات LED ولونها.',
            'التركيب: هل هو مشمول، وعلى أي ارتفاع، ومع أي توصيل كهربائي.',
            'ما الذي يحدث إذا تعطّل جزء من الإضاءة.',
          ],
        },
        {
          h: 'ماذا ترسل لنا للحصول على سعر دقيق',
          p: [
            'صورة للواجهة من الأمام، والعرض والارتفاع المتاحان، وشعارك إن كان لديك. يصلك عرض السعر خلال 24 ساعة مع تصميم للافتة على واجهتك.',
            'ليس لديك شعار بعد؟ ابدأ به، فاللافتة تُصنع انطلاقًا من ملف متجهي (vectoriel). نشرح الخطوات في مقال [تصميم شعار مؤسستك](/blog/creer-logo-entreprise-algerie).',
          ],
        },
      ],
      cta: 'شاهد لافتاتنا',
    },
  },
}
