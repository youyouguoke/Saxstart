/**
 * SaxStart Content Pipeline
 * 
 * Reads MDX files from /content/{lang}/{category}/ directories,
 * parses frontmatter, and provides query functions for the app.
 */

import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import readingTime from 'reading-time'
import type {
  Language,
  ContentType,
  Category,
  ContentFrontmatter,
  ContentItem,
  LessonFrontmatter,
  SEOArticleFrontmatter,
} from './content'

// ──────────────────────────────────────────────
// Constants
// ──────────────────────────────────────────────

const CONTENT_ROOT = path.join(process.cwd(), 'content')

/** Maps category to content type */
const CATEGORY_TYPE_MAP: Record<string, ContentType> = {
  start: 'guide',
  basics: 'lesson',
  playing: 'lesson',
  technique: 'lesson',
  jazz: 'lesson',
  gear: 'gear',
  problems: 'problem',
}

// ──────────────────────────────────────────────
// File Discovery
// ──────────────────────────────────────────────

/**
 * Recursively find all .mdx files under a directory
 */
function findMDXFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) return []
  
  const files: string[] = []
  const entries = fs.readdirSync(dir, { withFileTypes: true })
  
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      files.push(...findMDXFiles(fullPath))
    } else if (entry.name.endsWith('.mdx')) {
      files.push(fullPath)
    }
  }
  
  return files
}

// ──────────────────────────────────────────────
// Content Parsing
// ──────────────────────────────────────────────

/**
 * Parse a single MDX file into a ContentItem
 */
function parseContentFile(filePath: string): ContentItem | null {
  try {
    const raw = fs.readFileSync(filePath, 'utf-8')
    const { data, content } = matter(raw)
    const frontmatter = data as ContentFrontmatter

    // Validate required fields
    if (!frontmatter.slug || !frontmatter.language || !frontmatter.type) {
      console.warn(`Skipping ${filePath}: missing required frontmatter (slug, language, type)`)
      return null
    }

    // Build URL path: /{lang}/{category}/{slug}
    const urlPath = `/${frontmatter.language}/${frontmatter.category}/${frontmatter.slug}`

    // Calculate reading time
    const stats = readingTime(content)
    const readTime = frontmatter.readingTime || Math.ceil(stats.minutes)

    return {
      filePath: path.relative(CONTENT_ROOT, filePath),
      language: frontmatter.language,
      type: frontmatter.type,
      urlPath,
      frontmatter,
      content,
      readingTime: readTime,
    }
  } catch (err) {
    console.error(`Error parsing ${filePath}:`, err)
    return null
  }
}

// ──────────────────────────────────────────────
// Content Cache (for build-time performance)
// ──────────────────────────────────────────────

let contentCache: ContentItem[] | null = null

/**
 * Get all content items (cached after first call)
 */
export function getAllContent(): ContentItem[] {
  if (contentCache) return contentCache

  const allFiles = findMDXFiles(CONTENT_ROOT)
  const items: ContentItem[] = []

  for (const file of allFiles) {
    const item = parseContentFile(file)
    if (item) items.push(item)
  }

  // Sort by lesson order (for lessons) or published date (for SEO)
  items.sort((a, b) => {
    if (a.type === 'lesson' && b.type === 'lesson') {
      return (a.frontmatter as LessonFrontmatter).lessonOrder - (b.frontmatter as LessonFrontmatter).lessonOrder
    }
    if (a.type === 'lesson') return -1
    if (b.type === 'lesson') return 1
    return String(b.frontmatter.publishedAt ?? '').localeCompare(String(a.frontmatter.publishedAt ?? ''))
  })

  contentCache = items
  return items
}

// ──────────────────────────────────────────────
// Public Query Functions
// ──────────────────────────────────────────────

/**
 * Get all content for a specific language
 */
export function getContentByLanguage(lang: Language): ContentItem[] {
  return getAllContent().filter(item => item.language === lang)
}

/**
 * Get all content of a specific type
 */
export function getContentByType(type: ContentType, lang?: Language): ContentItem[] {
  return getAllContent().filter(item => 
    item.type === type && (lang ? item.language === lang : true)
  )
}

/**
 * Get all content in a category
 */
export function getContentByCategory(category: Category, lang: Language): ContentItem[] {
  return getAllContent().filter(
    item => item.frontmatter.category === category && item.language === lang
  )
}

/**
 * Get a single content item by slug and language
 */
export function getContentBySlug(slug: string, lang: Language): ContentItem | undefined {
  return getAllContent().find(
    item => item.frontmatter.slug === slug && item.language === lang
  )
}

/**
 * Get a content item by URL path
 */
export function getContentByUrlPath(urlPath: string): ContentItem | undefined {
  return getAllContent().find(item => item.urlPath === urlPath)
}

/**
 * Get all lessons ordered by lesson number
 */
export function getLessons(lang: Language): ContentItem[] {
  return getAllContent().filter(
    item => item.type === 'lesson' && item.language === lang
  )
}

/**
 * Get all SEO articles (guide + problem + gear)
 */
export function getSEOArticles(lang: Language): ContentItem[] {
  return getAllContent().filter(
    item => ['guide', 'problem', 'gear'].includes(item.type) && item.language === lang
  )
}

/**
 * Get featured content for homepage
 */
export function getFeaturedContent(lang: Language, limit = 6): ContentItem[] {
  return getAllContent()
    .filter(item => item.language === lang && item.frontmatter.featured)
    .slice(0, limit)
}

/**
 * Get related articles for a content item
 */
export function getRelatedArticles(item: ContentItem, limit = 4): ContentItem[] {
  if (!item.frontmatter.relatedArticles?.length) return []
  
  return item.frontmatter.relatedArticles
    .map(slug => getContentBySlug(slug, item.language))
    .filter((item): item is ContentItem => item !== undefined)
    .slice(0, limit)
}

/**
 * Get all unique slugs for static path generation
 */
export function getAllSlugs(): { slug: string; lang: Language }[] {
  return getAllContent().map(item => ({
    slug: item.frontmatter.slug,
    lang: item.language,
  }))
}

/**
 * Get content stats
 */
export function getContentStats() {
  const all = getAllContent()
  return {
    total: all.length,
    zh: all.filter(i => i.language === 'zh').length,
    en: all.filter(i => i.language === 'en').length,
    lessons: all.filter(i => i.type === 'lesson').length,
    guides: all.filter(i => i.type === 'guide').length,
    problems: all.filter(i => i.type === 'problem').length,
    gear: all.filter(i => i.type === 'gear').length,
  }
}

/**
 * Search content by title/description
 */
export function searchContent(query: string, lang: Language): ContentItem[] {
  const q = query.toLowerCase()
  return getAllContent().filter(item => {
    if (item.language !== lang) return false
    const { title, description, seo } = item.frontmatter
    return (
      title.toLowerCase().includes(q) ||
      description.toLowerCase().includes(q) ||
      seo.keywords?.some((k: string) => k.toLowerCase().includes(q))
    )
  })
}
