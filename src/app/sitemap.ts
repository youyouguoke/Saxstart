export const dynamic = "force-static"
import { MetadataRoute } from 'next'
import { getAllContent } from '@/lib/content-pipeline'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://saxstart.com'
  const allContent = getAllContent()
  
  const contentUrls = allContent.map(item => ({
    url: `${baseUrl}${item.urlPath}`,
    lastModified: item.frontmatter.updatedAt || item.frontmatter.publishedAt || new Date().toISOString(),
    changeFrequency: 'weekly' as const,
    priority: item.type === 'lesson' ? 0.8 : 0.7,
  }))

  // Static pages
  const staticPages = [
    { url: `${baseUrl}/en/`, lastModified: '2026-09-03', changeFrequency: 'daily' as const, priority: 1.0 },
    { url: `${baseUrl}/zh/`, lastModified: '2026-09-03', changeFrequency: 'daily' as const, priority: 1.0 },
    { url: `${baseUrl}/en/start/learning-path/`, lastModified: '2026-09-03', changeFrequency: 'weekly' as const, priority: 0.9 },
    { url: `${baseUrl}/zh/start/learning-path/`, lastModified: '2026-09-03', changeFrequency: 'weekly' as const, priority: 0.9 },
    { url: `${baseUrl}/en/about/`, lastModified: '2026-09-03', changeFrequency: 'monthly' as const, priority: 0.5 },
    { url: `${baseUrl}/zh/about/`, lastModified: '2026-09-03', changeFrequency: 'monthly' as const, priority: 0.5 },
  ]

  return [...staticPages, ...contentUrls]
}
