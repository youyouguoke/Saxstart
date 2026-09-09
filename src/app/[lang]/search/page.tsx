/**
 * Search Page — /[lang]/search/
 *
 * Static-export friendly client search: fetches /search-index.json
 * (generated at build time by scripts/generate-search-index.mjs) and
 * filters it in the browser. Query comes from ?q= via URLSearchParams.
 * noindex — search pages must not enter the sitemap.
 */

import type { Metadata } from 'next'
import { Container } from '@/components'
import { SearchUI } from './SearchUI'
import type { Language } from '@/lib/content'

interface PageProps {
  params: Promise<{ lang: Language }>
}

export async function generateStaticParams() {
  return [{ lang: 'en' }, { lang: 'zh' }]
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params
  return {
    title: lang === 'zh' ? '搜索' : 'Search',
    robots: { index: false, follow: false },
  }
}

export default async function SearchPage({ params }: PageProps) {
  const { lang } = await params

  return (
    <section className="w-full bg-surface py-16 md:py-20 min-h-[60vh]">
      <Container size="page">
        <SearchUI lang={lang} />
      </Container>
    </section>
  )
}
