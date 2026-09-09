/**
 * Header — sticky navigation bar with mobile hamburger menu
 *
 * Warm Analog Studio: warm ivory bar with 1px raw-linen hairline,
 * brass-gold active anchors, segmented bilingual toggle with
 * burnt-orange bottom anchor on the active language.
 */

'use client'

import { useState } from 'react'
import { Container } from '@/components/ui/Container'
import { SITE_CONFIG } from '@/lib/content'
import type { Language } from '@/lib/content'

interface HeaderProps {
  lang?: Language
  activeCategory?: string
}

export function Header({ lang = 'en', activeCategory }: HeaderProps) {
  const isZh = lang === 'zh'
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-surface/95 backdrop-blur-sm border-b border-linen">
      <Container size="page">
        <nav className="flex items-center justify-between h-[72px]">
          {/* Logo */}
          <a href={`/${lang}/`} className="flex items-center">
            <img src="/images/logo.svg" alt="SaxStart" className="h-9 w-auto" />
          </a>

          {/* Navigation — desktop */}
          <div className="hidden lg:flex items-center gap-8">
            {SITE_CONFIG.navigation.map((item) => {
              const label = isZh ? item.labelZh : item.label
              const isActive = activeCategory === item.href.replace(/\//g, '')
              return (
                <a
                  key={item.href}
                  href={`/${lang}${item.href}`}
                  className={`
                    font-label text-[11px] uppercase tracking-[0.12em] text-text-secondary
                    hover:text-text-primary transition-colors pb-0.5
                    ${isActive ? 'text-primary border-b-2 border-primary font-bold' : ''}
                  `}
                >
                  {label}
                </a>
              )
            })}
          </div>

          {/* Right: search + language + mobile hamburger */}
          <div className="flex items-center gap-5">
            {/* Search — links to real search page */}
            <a
              href={`/${lang}/search/`}
              className="text-text-secondary hover:text-text-primary transition-colors"
              aria-label={isZh ? '搜索' : 'Search'}
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </a>

            {/* Language toggle — segmented badge with hairline divider */}
            <div className="flex items-center border border-linen rounded font-label text-[11px] uppercase tracking-[0.08em] bg-surface-white">
              <a
                href={`/zh/`}
                onClick={() => localStorage.setItem('saxstart-lang', 'zh')}
                className={`px-2.5 py-1.5 transition-colors ${
                  lang === 'zh'
                    ? 'text-text-primary font-bold border-b-2 border-primary -mb-px'
                    : 'text-text-tertiary hover:text-text-primary'
                }`}
              >
                中文
              </a>
              <span className="w-px h-4 bg-linen" aria-hidden="true" />
              <a
                href={`/en/`}
                onClick={() => localStorage.setItem('saxstart-lang', 'en')}
                className={`px-2.5 py-1.5 transition-colors ${
                  lang === 'en'
                    ? 'text-text-primary font-bold border-b-2 border-primary -mb-px'
                    : 'text-text-tertiary hover:text-text-primary'
                }`}
              >
                EN
              </a>
            </div>

            {/* Mobile hamburger button */}
            <button
              className="lg:hidden text-text-primary p-1"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            >
              {mobileOpen ? (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </nav>
      </Container>

      {/* Mobile menu dropdown */}
      {mobileOpen && (
        <div className="lg:hidden bg-surface border-t border-linen">
          <Container size="page">
            <div className="py-4 space-y-1">
              <a
                href={`/${lang}/search/`}
                className="block py-3 px-2 font-label text-[12px] uppercase tracking-[0.08em] rounded text-text-secondary hover:text-text-primary hover:bg-surface-container-low transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                {isZh ? '🔍 搜索' : '🔍 Search'}
              </a>
              {SITE_CONFIG.navigation.map((item) => {
                const label = isZh ? item.labelZh : item.label
                const isActive = activeCategory === item.href.replace(/\//g, '')
                return (
                  <a
                    key={item.href}
                    href={`/${lang}${item.href}`}
                    className={`
                      block py-3 px-2 font-label text-[12px] uppercase tracking-[0.08em]
                      transition-colors rounded
                      ${isActive
                        ? 'text-primary bg-primary-light font-bold'
                        : 'text-text-secondary hover:text-text-primary hover:bg-surface-container-low'
                      }
                    `}
                    onClick={() => setMobileOpen(false)}
                  >
                    {label}
                  </a>
                )
              })}
            </div>
          </Container>
        </div>
      )}
    </header>
  )
}
