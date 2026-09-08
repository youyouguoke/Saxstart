/**
 * Footer — espresso studio inversion with brass-gold column crowns
 *
 * Warm Analog Studio: deep espresso (#352f2b) band with 1px raw-linen
 * top rule, ivory body ink, brass label-caps column headers.
 */

import { Container } from '@/components/ui/Container'
import type { Language } from '@/lib/content'

interface FooterProps {
  lang?: Language
}

export function Footer({ lang = 'en' }: FooterProps) {
  const isZh = lang === 'zh'

  const columns = [
    {
      title: isZh ? '学习' : 'Learn',
      links: [
        { label: isZh ? '学习路线' : 'Beginner Path', href: `/${lang}/start/` },
        { label: isZh ? '基础' : 'Basics', href: `/${lang}/basics/` },
        { label: isZh ? '演奏' : 'Playing', href: `/${lang}/playing/` },
        { label: isZh ? '技巧' : 'Technique', href: `/${lang}/technique/` },
      ],
    },
    {
      title: isZh ? '帮助' : 'Help',
      links: [
        { label: isZh ? '常见问题' : 'Problems', href: `/${lang}/problems/` },
        { label: isZh ? '装备指南' : 'Gear Guides', href: `/${lang}/gear/` },
        { label: isZh ? '爵士' : 'Jazz', href: `/${lang}/jazz/` },
      ],
    },
    {
      title: isZh ? '网站' : 'Site',
      links: [
        { label: isZh ? '关于我们' : 'About', href: `/${lang}/about/` },
        { label: isZh ? '联系我们' : 'Contact', href: `/${lang}/contact/` },
        { label: isZh ? '隐私政策' : 'Privacy', href: `/${lang}/privacy/` },
      ],
    },
  ]

  return (
    <footer className="bg-surface-dark border-t border-linen mt-0">
      <Container size="page">
        <div className="py-16 grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <a href={`/${lang}/`} className="flex items-center">
              <img src="/images/logo-white.svg" alt="SaxStart" className="h-8 w-auto" />
            </a>
            <p className="mt-3 text-sm text-text-inverse/60 leading-relaxed">
              {isZh
                ? '面向萨克斯初学者的免费学习资源。'
                : 'Free saxophone learning resource for beginners.'}
            </p>
          </div>

          {/* Nav columns */}
          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="label-caps text-brass! mb-4">
                {col.title}
              </h4>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-sm text-text-inverse/70 hover:text-text-inverse transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Copyright */}
        <div className="border-t border-text-inverse/15 py-5 flex flex-col md:flex-row items-center justify-between gap-2">
          <p className="text-xs text-text-inverse/40">
            © {new Date().getFullYear()} SaxStart. {isZh ? '保留所有权利。' : 'All rights reserved.'}
          </p>
        </div>
      </Container>
    </footer>
  )
}
