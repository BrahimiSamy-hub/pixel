import { getImageProps } from 'next/image'
import type { ComponentProps } from 'react'
import type { MenuImage } from '@/lib/menu-types'
import type { MenuView } from './model'

type ImgProps = Omit<ComponentProps<'img'>, 'src' | 'srcSet' | 'width' | 'height' | 'sizes' | 'loading'>
type Size = { width: number; height: number }

/** The page widths a picture is shown at, so a phone never downloads the desktop's file. */
export const sizes = {
  /** A thumbnail beside a line of text. */
  thumb: '(max-width: 700px) 96px, 150px',
  /** Two or three to a row. */
  card: '(max-width: 700px) 44vw, 260px',
  /** Beside a title or a list. */
  half: '(max-width: 700px) 56vw, 420px',
  /** The whole column. */
  wide: '(max-width: 700px) 94vw, 640px',
  logo: '(max-width: 700px) 62vw, 380px',
}

function source(src: string, { width, height }: Size, size: string) {
  const { props } = getImageProps({ src, width, height, sizes: size, alt: '' })
  return { src: props.src, srcSet: props.srcSet, sizes: props.sizes, width, height }
}

/** A dish or category photo, in the size and format this screen needs. Decorative: the name is next to it. */
export function Photo({ image, size, first, ...rest }: ImgProps & { image: MenuImage; size: keyof typeof sizes; /** On screen from the start. */ first?: boolean }) {
  // eslint-disable-next-line @next/next/no-img-element -- the plain tag, so the designs' styles and the motion keep hold of it
  return <img alt="" {...rest} {...source(image.url, image, sizes[size])} data-cutout={image.cutout || undefined} decoding="async" loading={first ? undefined : 'lazy'} fetchPriority={first ? 'high' : undefined} />
}

/** The restaurant's logo, or its second one (`cover`). */
export function Brand({ menu: { media, settings }, kind = 'logo', size = 'logo', lazy, ...rest }: ImgProps & { menu: Pick<MenuView, 'media' | 'settings'>; kind?: 'logo' | 'cover'; size?: keyof typeof sizes; lazy?: boolean }) {
  const src = kind === 'cover' ? media.cover : media.logo
  const box = (kind === 'cover' ? media.coverSize : media.logoSize) ?? { width: 720, height: 720 }
  if (!src) return null
  // eslint-disable-next-line @next/next/no-img-element -- as above
  return <img alt={settings.name} {...rest} {...source(src, box, sizes[size])} loading={lazy ? 'lazy' : undefined} fetchPriority={lazy ? undefined : 'high'} />
}

/** One picture for the dish's own page: as large as the sheet. */
export const sheetPhoto = (image: MenuImage) => source(image.url, image, '(max-width: 620px) 100vw, 560px')

/** A picture that belongs to a design (public/menu), resized like the photos. */
export function Decor({ src, width, height, size, first, ...rest }: ImgProps & Size & { src: string; size: keyof typeof sizes; first?: boolean }) {
  // eslint-disable-next-line @next/next/no-img-element -- as above
  return <img alt="" {...rest} {...source(src, { width, height }, sizes[size])} loading={first ? undefined : 'lazy'} />
}
