import { findProject } from '@/data/projects'
import { brandOgImage, ogSize } from '@/lib/og'

export const size = ogSize
export const contentType = 'image/png'
export const alt = 'Pixel Creative Agency — portfolio'

export default async function Image({ params }: { params: Promise<{ category: string; project: string }> }) {
  const { category, project: slug } = await params
  const project = findProject(category, slug)
  return brandOgImage({ title: project?.shareTitle ?? 'Portfolio', kicker: `Portfolio ${project?.number ?? ''}`.trim(), service: project?.category })
}
