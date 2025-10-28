import { notFound } from 'next/navigation'
import { ContentLayout } from './content-layout'
import { getContentBySlug, getContentStructure, getSortedSidebarItems } from '@/lib/markdown'
import { config } from '../../../../config'

interface PageProps {
  params: Promise<{
    category: string
    slug: string
  }>
}

function generateHeadingIds(content: string): string {
  return content.replace(/<h([1-6])([^>]*)>([^<]+)<\/h[1-6]>/g, (match, level, attrs, text) => {
    const id = text
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, '')
      .replace(/\s+/g, '-')
    return `<h${level}${attrs} id="${id}">${text}</h${level}>`
  })
}

export default async function ContentPage({ params }: PageProps) {
  const { category, slug } = await params
  const content = await getContentBySlug(category, slug)
  
  if (!content) {
    notFound()
  }

  const contentStructure = getContentStructure()
  const sidebarItems = getSortedSidebarItems(contentStructure, config.menuOrder)

  const processedContent = generateHeadingIds(content.content)
  const rawContent = content.content.replace(/<[^>]*>/g, '')

  return (
    <ContentLayout
      title={content.metadata.title}
      description={content.metadata.description}
      content={processedContent}
      rawContent={rawContent}
      sidebarItems={sidebarItems}
    />
  )
}

export async function generateStaticParams() {
  const contentStructure = getContentStructure()
  const params: { category: string; slug: string }[] = []

  Object.entries(contentStructure).forEach(([category, items]) => {
    items.forEach(item => {
      params.push({
        category,
        slug: item.slug,
      })
    })
  })

  return params
}