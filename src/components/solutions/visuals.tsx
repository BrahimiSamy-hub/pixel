import Image, { type StaticImageData } from 'next/image'
import card from '@/assets/solutions/card.webp'
import fifty from '@/assets/solutions/fifty-fifty.webp'
import kinder from '@/assets/solutions/kinder-family.webp'
import mandala from '@/assets/solutions/le-mandala.webp'
import moon from '@/assets/solutions/moon-chocolate.webp'
import scene from '@/assets/solutions/la-scene.webp'
import speedy from '@/assets/solutions/speedy-food.webp'
import { QrWithLogo } from '@/components/menu/print/qr'
import { solutionLabels } from '@/data/solutions'
import type { Locale } from '@/i18n/routing'
import { getMenuList } from '@/lib/menu-seo'
import { MenuDemo } from './menu-demo'
import { Phone } from './phone'
import { QrTool, type QrToolLabels } from './qr-tool'

const screens: [slug: string, image: StaticImageData][] = [
  ['la-scene', scene],
  ['speedy-food', speedy],
  ['kinder-family', kinder],
  ['le-mandala', mandala],
  ['moon-chocolate', moon],
  ['fifty-fifty', fifty],
]

/** Only menus that are online today: a client who leaves disappears from here by itself. */
export async function MenuVisual({ locale }: { locale: Locale }) {
  const list = await getMenuList()
  const menus = screens.flatMap(([slug, image]) => {
    const menu = list.find(({ username }) => username === slug)
    return menu ? [{ slug, image, name: menu.name, qr: <QrWithLogo url={menu.url} logo={null} name={menu.name} tile="#fff" /> }] : []
  })
  if (menus.length === 0) {
    return (
      <Phone className="mx-auto w-[min(19.5rem,82vw)]">
        <Image src={scene} alt="" preload sizes="312px" className="size-full object-cover object-top" />
      </Phone>
    )
  }
  return <MenuDemo menus={menus} locale={locale} labels={solutionLabels[locale]} />
}

export function CardVisual({ locale }: { locale: Locale }) {
  return (
    <figure className="flex flex-col items-center gap-5">
      <Phone className="w-[min(19.5rem,82vw)]">
        <Image src={card} alt="Café El Bahia" preload sizes="312px" className="size-full object-cover object-top" />
      </Phone>
      <figcaption className="text-label text-mist">{solutionLabels[locale].example}</figcaption>
    </figure>
  )
}

const toolLabels: Record<Locale, QrToolLabels> = {
  fr: {
    kind: 'Type de QR code', link: 'Lien', whatsapp: 'WhatsApp', wifi: 'Wi-Fi', url: 'Votre lien', phone: 'Numéro WhatsApp', message: 'Message prêt à envoyer (facultatif)', network: 'Nom du réseau', password: 'Mot de passe (vide si le réseau est ouvert)',
    logo: 'Ajouter votre logo', logoHint: 'Facultatif. Il reste sur votre appareil.', removeLogo: 'Retirer le logo', badLogo: 'Cette image ne s’ouvre pas. Essayez un PNG ou un JPG.', empty: 'Votre QR code apparaît ici.', tooLong: 'Ce texte est trop long pour un QR code. Raccourcissez-le.', preview: 'Votre QR code', png: 'Télécharger en PNG', svg: 'Télécharger en SVG',
  },
  en: {
    kind: 'QR code type', link: 'Link', whatsapp: 'WhatsApp', wifi: 'Wi-Fi', url: 'Your link', phone: 'WhatsApp number', message: 'Ready-made message (optional)', network: 'Network name', password: 'Password (empty for an open network)',
    logo: 'Add your logo', logoHint: 'Optional. It stays on your device.', removeLogo: 'Remove the logo', badLogo: 'This picture won’t open. Try a PNG or JPG.', empty: 'Your QR code appears here.', tooLong: 'This text is too long for a QR code. Shorten it.', preview: 'Your QR code', png: 'Download as PNG', svg: 'Download as SVG',
  },
  ar: {
    kind: 'نوع رمز QR', link: 'رابط', whatsapp: 'واتساب', wifi: 'واي فاي', url: 'رابطك', phone: 'رقم واتساب', message: 'رسالة جاهزة (اختياري)', network: 'اسم الشبكة', password: 'كلمة السر (اتركها فارغة لشبكة مفتوحة)',
    logo: 'أضف شعارك', logoHint: 'اختياري. يبقى على جهازك.', removeLogo: 'إزالة الشعار', badLogo: 'تعذّر فتح هذه الصورة. جرّب PNG أو JPG.', empty: 'يظهر رمز QR هنا.', tooLong: 'النص طويل جدًا لرمز QR. اختصره.', preview: 'رمز QR الخاص بك', png: 'تحميل بصيغة PNG', svg: 'تحميل بصيغة SVG',
  },
}

export function QrVisual({ locale }: { locale: Locale }) {
  return <QrTool labels={toolLabels[locale]} />
}
