/**
 * Breadcrumb — page navigation trail
 * 
 * From Stitch: "Home > Category > Article" at top of content pages
 */

interface BreadcrumbItem {
  label: string
  href?: string
}

interface BreadcrumbProps {
  items: BreadcrumbItem[]
}

export function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className="mb-8">
      <ol className="flex items-center gap-2 text-sm">
        {items.map((item, i) => (
          <li key={i} className="flex items-center gap-2">
            {i > 0 && <span className="text-text-tertiary">›</span>}
            {item.href ? (
              <a href={item.href} className="text-text-secondary hover:text-primary transition-colors">
                {item.label}
              </a>
            ) : (
              <span className="text-text-primary">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
