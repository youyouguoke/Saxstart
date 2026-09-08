/**
 * CategoryCard — shelf card for category hubs and homepage
 *
 * Warm Analog Studio: off-white archival plate with hairline border,
 * italic brass numeral when provided, hover border step to brass.
 */

interface CategoryCardProps {
  title: string
  description: string
  fieldCount?: string
  index?: string
  href: string
  lang?: string
}

export function CategoryCard({ title, description, fieldCount, index, href, lang = 'en' }: CategoryCardProps) {
  const isZh = lang === 'zh'

  return (
    <a
      href={href}
      className="group block bg-surface-white border border-linen rounded p-6 hover:border-brass hover:bg-surface transition-colors duration-150 h-full"
    >
      {/* Index numeral / meta */}
      {index ? (
        <span className="serif-num text-2xl text-brass block mb-3">{index}</span>
      ) : fieldCount ? (
        <p className="label-caps text-text-tertiary mb-4">{fieldCount}</p>
      ) : null}

      {/* Title */}
      <h3 className="text-xl tracking-tight mb-2 group-hover:text-primary transition-colors">
        {title}
      </h3>

      {/* Description */}
      <p className="text-sm text-text-secondary leading-relaxed mb-5">
        {description}
      </p>

      {/* Link */}
      <span className="label-md text-primary">
        {isZh ? `进入${title}` : `Explore ${title}`} <span className="ml-1">→</span>
      </span>
    </a>
  )
}
