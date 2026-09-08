/**
 * StepCard — learning path ledger row
 *
 * Warm Analog Studio: hairline-separated stave progression.
 * Italic Playfair numeral in brass, serif step title, muted description,
 * ghost action. Alternating plate image on even steps.
 */

import { Button, ArrowRight } from '@/components/ui/Button'

interface StepCardProps {
  step: number
  title: string
  description: string
  lessonCount: number
  href: string
  lang?: string
  isEven?: boolean
  imageSlug?: string
}

export function StepCard({ step, title, description, lessonCount, href, lang = 'en', isEven = false, imageSlug }: StepCardProps) {
  const isZh = lang === 'zh'
  const num = String(step).padStart(2, '0')
  const slug = imageSlug || title.toLowerCase().replace(/[^a-z0-9]+/g, '-')

  return (
    <div className="group relative border-b border-linen py-10 first:pt-0 last:border-b-0">
      <div className={`flex flex-col ${isEven ? 'md:flex-row-reverse' : 'md:flex-row'} gap-8 md:gap-12 items-start`}>
        {/* Number + content */}
        <div className="flex-1">
          <div className="flex items-start gap-5">
            {/* Italic serif numeral in brass */}
            <span className="serif-num text-5xl md:text-6xl text-brass leading-none select-none shrink-0 pt-1">
              {num}
            </span>

            <div>
              <h3 className="text-xl md:text-2xl tracking-tight mb-2">
                {title}
              </h3>
              <p className="text-text-secondary leading-relaxed mb-4">
                {description}
              </p>
              <div className="flex items-center gap-4">
                <span className="label-caps text-text-tertiary">
                  {lessonCount} {isZh ? '节课' : 'lessons'}
                </span>
                <Button
                  as="a"
                  href={href}
                  variant="ghost"
                  size="sm"
                  icon={<ArrowRight />}
                >
                  {isZh ? '开始' : 'Start'}
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Framed plate image */}
        <div className="hidden md:block w-[280px] shrink-0">
          <div className="bg-surface-container-low p-1.5 rounded-md">
            <div className="aspect-[4/3] overflow-hidden rounded-sm">
              <img
                src={`/images/steps/step-${num}-${slug}.jpg?v=2`}
                alt={title}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
