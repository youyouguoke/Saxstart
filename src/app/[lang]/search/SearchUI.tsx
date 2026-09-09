/**
 * SearchUI — client-side search over /search-index.json
 *
 * Warm Analog Studio: ivory input with linen hairline, burnt-orange focus,
 * notebook-style result rows with serif numerals and brass metadata.
 */

'use client'

import { useEffect, useMemo, useRef, useState } from 'react'

interface IndexItem {
  title: string
  description: string
  category: string
  type: string
  lang: string
  url: string
  keywords: string[]
  readMin: number
}

interface SearchUIProps {
  lang: 'en' | 'zh'
}

export function SearchUI({ lang }: SearchUIProps) {
  const isZh = lang === 'zh'
  const [index, setIndex] = useState<IndexItem[]>([])
  const [query, setQuery] = useState('')
  const [submitted, setSubmitted] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  // Load index + initial ?q= on mount
  useEffect(() => {
    fetch('/search-index.json')
      .then(r => r.json())
      .then((data: IndexItem[]) => setIndex(data))
      .catch(() => setIndex([]))

    const q = new URLSearchParams(window.location.search).get('q')
    if (q) {
      setQuery(q)
      setSubmitted(q)
    }
    inputRef.current?.focus()
  }, [])

  const results = useMemo(() => {
    const term = submitted.trim().toLowerCase()
    if (!term) return []
    return index
      .filter(item => item.lang === lang)
      .filter(item =>
        item.title.toLowerCase().includes(term) ||
        item.description.toLowerCase().includes(term) ||
        item.keywords.some(k => k.toLowerCase().includes(term))
      )
      .slice(0, 30)
  }, [submitted, index, lang])

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(query)
    const url = new URL(window.location.href)
    if (query) url.searchParams.set('q', query)
    else url.searchParams.delete('q')
    window.history.replaceState(null, '', url.toString())
  }

  return (
    <>
      <p className="label-caps text-brass-deep mb-2">
        {isZh ? '琴房索引' : 'Studio Index'}
      </p>
      <h1 className="mb-8">{isZh ? '搜索' : 'Search'}</h1>

      <form onSubmit={onSubmit} className="flex gap-3 mb-10 max-w-2xl">
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder={isZh ? '输入关键词，如：口型、长音、哨片…' : 'Type a keyword, e.g. embouchure, long tones, reed…'}
          className="flex-1 bg-surface border border-linen rounded px-4 py-3 text-text-primary placeholder:text-text-tertiary focus:border-primary focus:outline-none transition-colors"
          aria-label={isZh ? '搜索' : 'Search'}
        />
        <button
          type="submit"
          className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-surface-white label-md px-6 py-3 rounded transition-colors shrink-0"
        >
          {isZh ? '搜索' : 'Search'}
        </button>
      </form>

      {submitted && (
        <p className="label-caps text-text-tertiary mb-5">
          {isZh
            ? `${results.length} 条结果 · "${submitted}"`
            : `${results.length} result${results.length === 1 ? '' : 's'} · "${submitted}"`}
        </p>
      )}

      <div className="space-y-2.5 max-w-3xl">
        {results.map((item, i) => (
          <a
            key={item.url}
            href={item.url}
            className="group flex flex-col md:flex-row md:items-center justify-between gap-2 p-5 bg-surface-white border border-linen rounded hover:bg-surface-container-low transition-colors"
          >
            <div className="flex items-center gap-4 min-w-0">
              <span className="serif-num text-2xl text-brass w-8 shrink-0">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="min-w-0">
                <h2 className="text-lg text-text-primary group-hover:text-primary transition-colors">
                  {item.title}
                </h2>
                <p className="text-sm text-text-secondary line-clamp-1 mt-0.5">
                  {item.description}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4 md:pl-4 shrink-0 label-caps text-text-tertiary">
              <span>
                [{item.category} · {item.readMin} {isZh ? '分钟' : 'min'}]
              </span>
              <span className="text-primary text-2xl leading-none transform group-hover:translate-x-1 transition-transform">
                →
              </span>
            </div>
          </a>
        ))}

        {submitted && results.length === 0 && (
          <div className="p-10 border border-linen rounded text-center">
            <p className="serif-num text-brass-deep text-lg mb-2">
              {isZh ? '没有找到相关内容' : 'Nothing found in the archive'}
            </p>
            <p className="text-text-secondary text-sm">
              {isZh
                ? '换个关键词试试，例如「第一个音」「啸叫」或「练习」。'
                : 'Try another term, e.g. "first note", "squeak", or "practice".'}
            </p>
          </div>
        )}

        {!submitted && (
          <div className="p-10 border border-linen rounded text-center">
            <p className="serif-num text-brass-deep text-lg mb-2">
              {isZh ? '输入关键词开始检索' : 'Enter a term to search the archive'}
            </p>
            <p className="text-text-secondary text-sm">
              {isZh
                ? '支持标题、描述和关键词匹配，覆盖全部课程与文章。'
                : 'Matches titles, descriptions and keywords across all lessons and articles.'}
            </p>
          </div>
        )}
      </div>
    </>
  )
}
