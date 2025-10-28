import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { remark } from 'remark'
import remarkGfm from 'remark-gfm'
import remarkHtml from 'remark-html'
import rehypeHighlight from 'rehype-highlight'
import rehypeRaw from 'rehype-raw'
import { config } from '../../config'
import { remarkCustomBlocks } from './markdown-plugins/custom-blocks'

const contentDirectory = path.join(process.cwd(), 'content')

export interface ContentMetadata {
  title: string
  description?: string
  order?: number
  [key: string]: any
}

export interface ContentFile {
  slug: string
  metadata: ContentMetadata
  content: string
  category: string
}

export async function getContentBySlug(category: string, slug: string): Promise<ContentFile | null> {
  try {
    const filePath = path.join(contentDirectory, category, `${slug}.md`)
    const fileContent = fs.readFileSync(filePath, 'utf-8')
    const { data, content } = matter(fileContent)
    
    const processedContent = await remark()
      .use(remarkGfm)
      .use(remarkCustomBlocks)
      .use(remarkHtml, { sanitize: false })
      .process(content)

    return {
      slug,
      metadata: data as ContentMetadata,
      content: processedContent.toString(),
      category,
    }
  } catch (error) {
    console.error(`Error reading content file: ${category}/${slug}.md`, error)
    return null
  }
}

export function getAllContent(): ContentFile[] {
  const categories = fs.readdirSync(contentDirectory)
  const allContent: ContentFile[] = []

  categories.forEach(category => {
    // Skip hidden directories from config
    if (config.hiddenDirectories.includes(category)) return

    const categoryPath = path.join(contentDirectory, category)
    if (!fs.statSync(categoryPath).isDirectory()) return

    const files = fs.readdirSync(categoryPath).filter(file => file.endsWith('.md'))
    
    files.forEach(file => {
      try {
        const filePath = path.join(categoryPath, file)
        const fileContent = fs.readFileSync(filePath, 'utf-8')
        const { data } = matter(fileContent)
        const slug = file.replace(/\.md$/, '')

        allContent.push({
          slug,
          metadata: data as ContentMetadata,
          content: '',
          category,
        })
      } catch (error) {
        console.error(`Error reading file: ${file}`, error)
      }
    })
  })

  return allContent.sort((a, b) => (a.metadata.order || 0) - (b.metadata.order || 0))
}

export function getContentStructure() {
  const allContent = getAllContent()
  const structure: Record<string, ContentFile[]> = {}

  allContent.forEach(content => {
    if (!structure[content.category]) {
      structure[content.category] = []
    }
    structure[content.category].push(content)
  })

  return structure
}

export function getSortedSidebarItems(contentStructure: Record<string, ContentFile[]>, menuOrder: Array<{displayName: string, directory: string}>) {
  // 설정된 순서대로 카테고리 정렬
  const sortedCategories = Object.keys(contentStructure).sort((a, b) => {
    const indexA = menuOrder.findIndex(item => item.directory === a)
    const indexB = menuOrder.findIndex(item => item.directory === b)

    // 둘 다 설정에 있는 경우
    if (indexA !== -1 && indexB !== -1) {
      return indexA - indexB
    }
    // A만 설정에 있는 경우
    if (indexA !== -1) return -1
    // B만 설정에 있는 경우
    if (indexB !== -1) return 1
    // 둘 다 설정에 없는 경우 알파벳 순
    return a.localeCompare(b)
  })

  return sortedCategories.map(category => {
    // menuOrder에서 displayName을 찾기, 없으면 기본 변환 사용
    const menuItem = menuOrder.find(item => item.directory === category)
    const displayName = menuItem?.displayName || category.charAt(0).toUpperCase() + category.slice(1).replace('-', ' ')

    return {
      title: displayName,
      items: contentStructure[category].map(item => ({
        title: item.metadata.title,
        href: `/${category}/${item.slug}`,
      })),
    }
  })
}