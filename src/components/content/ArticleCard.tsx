/**
 * ArticleCard — archival plate card
 *
 * Warm Analog Studio: off-white plate with 1px raw-linen hairline,
 * strict 4px radius, zero shadow. Hover: surface shift + brass border step.
 */

import type { ContentItem } from '@/lib/content'

interface ArticleCardProps {
  item: ContentItem
  lang?: string
  showMeta?: boolean
}

export function ArticleCard({ item, lang = 'en', showMeta = true }: ArticleCardProps) {
  const { frontmatter, readingTime, urlPath } = item
  const isZh = lang === 'zh'

  return (
    <a
      href={urlPath}
      className="group block bg-surface-white border border-linen rounded p-6 hover:border-brass hover:bg-surface transition-colors duration-150"
    >
      {/* Top: category + reading time */}
      {showMeta && (
        <div className="flex items-center gap-3 mb-3">
          <span className="label-caps text-primary">{frontmatter.category}</span>
          <span className="text-text-tertiary text-xs">·</span>
          <span className="label-caps text-text-tertiary">
            {readingTime} {isZh ? '分钟' : 'min read'}
          </span>
        </div>
      )}

      {/* Title */}
      <h3 className="text-lg text-text-primary group-hover:text-primary transition-colors mb-2">
        {frontmatter.title}
      </h3>

      {/* Description */}
      <p className="text-sm text-text-secondary leading-relaxed mb-4 line-clamp-2">
        {frontmatter.description}
      </p>

      {/* CTA */}
      <span className="label-md text-text-secondary group-hover:text-primary transition-colors">
        {isZh ? '阅读全文' : 'Read Guide'} <span className="ml-1">→</span>
      </span>
    </a>
  )
}
