/**
 * Hero — Warm Analog Studio editorial instruction plate
 *
 * Design truth: stitch_saxstart_analog_studio_homepage section 1.
 * - Warm ivory ground (not dark) — the page opens like a folio
 * - Left: hairline rule + label-caps overline, Playfair display hero,
 *   burnt-orange brass-studio CTA + ghost hairline secondary action
 * - Right: tactile framed still (double plate border, vellum caption tag)
 * - Folio metadata row: tempo note + lesson counts with slash dividers
 */

import { Container } from '@/components/ui/Container'
import type { Language } from '@/lib/content'

interface HeroProps {
  lang?: Language
}

export function Hero({ lang = 'en' }: HeroProps) {
  const isZh = lang === 'zh'

  return (
    <section className="w-full bg-surface">
      <Container size="page">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center py-12 md:py-20 lg:py-24">
          {/* Left Column: Editorial Instruction Plate */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-5 h-[2px] bg-primary" aria-hidden="true" />
              <span className="label-caps text-primary">
                {isZh ? 'SAXSTART · 萨克斯零基础入门' : 'SaxStart · Beginner Saxophone Guide'}
              </span>
            </div>

            <h1 className="mb-5 tracking-tight">
              {isZh ? (
                <>从零开始<br />学萨克斯</>
              ) : (
                <>Learn Saxophone<br />from Scratch</>
              )}
            </h1>

            <p className="text-lg text-text-secondary leading-relaxed max-w-lg mb-9">
              {isZh
                ? '从第一次拿起萨克斯，到吹出你的第一个音。用清晰的图文内容，一步一步建立基础。'
                : 'A simple, practical place to start learning saxophone — from your first setup to your first clean notes.'}
            </p>

            <div className="flex flex-wrap items-center gap-6 mb-12">
              <a
                href={`/${lang}/start/`}
                className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-surface-white label-md px-7 py-3.5 rounded transition-colors"
              >
                {isZh ? '开始学习' : 'Start Learning'}
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a
                href="#troubleshooting"
                className="label-md text-text-primary border-b border-brass pb-1 hover:text-primary transition-colors"
              >
                {isZh ? '遇到问题？→' : "I'm having trouble →"}
              </a>
            </div>

            {/* Studio Folio Metadata */}
            <div className="pt-4 border-t border-linen flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span className="serif-num text-[15px] text-brass-deep flex items-center gap-1.5">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2z" />
                </svg>
                {isZh ? '琴房开放 · 安静每日练习' : 'Practice room open · Quiet daily routine'}
              </span>
              <div className="label-caps text-text-tertiary flex items-center gap-2">
                <span>30+ {isZh ? '课程' : 'Lessons'}</span>
                <span className="text-linen">/</span>
                <span>10 {isZh ? '步骤' : 'Steps'}</span>
                <span className="text-linen">/</span>
                <span>EN + 中文</span>
              </div>
            </div>
          </div>

          {/* Right Column: Tactile Framed Still */}
          <div className="lg:col-span-6">
            <div className="bg-surface-container-low p-2 rounded-md">
              <div className="relative overflow-hidden rounded-sm">
                <img
                  src="/images/hero-saxophone.png"
                  alt={isZh
                    ? '金色黄铜中音萨克斯管安放在木质琴桌上，旁边摊开着乐谱'
                    : 'Golden brass alto saxophone resting beside an open notebook and sheet music in warm afternoon sunlight'}
                  className="w-full h-auto object-cover"
                  loading="eager"
                />
                <div className="absolute bottom-3 right-3 bg-surface-white/90 px-2.5 py-1 rounded-sm">
                  <span className="label-caps text-text-secondary">
                    {isZh ? '图版 01 · 清晨琴房' : 'Plate No. 01 · Morning Studio'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
