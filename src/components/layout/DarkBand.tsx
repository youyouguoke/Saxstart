/**
 * DarkBand — espresso studio-inversion band
 *
 * Warm Analog Studio: deep espresso (#352f2b) fill with ivory ink,
 * brass-gold fixed label, optional CTA + child content.
 */

import { Button, ArrowRight } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { type ReactNode } from 'react'

interface DarkBandProps {
  label?: string
  headline: string
  body?: string
  ctaLabel?: string
  ctaHref?: string
  children?: ReactNode
}

export function DarkBand({ label, headline, body, ctaLabel, ctaHref, children }: DarkBandProps) {
  return (
    <section className="bg-surface-dark py-16 md:py-20">
      <Container size="page">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            {label && (
              <p className="label-caps text-brass-fixed mb-3">{label}</p>
            )}
            <h2 className="text-surface-white text-3xl md:text-4xl tracking-tight mb-4">
              {headline}
            </h2>
            {body && (
              <p className="text-text-inverse/70 leading-relaxed">{body}</p>
            )}
          </div>

          {ctaLabel && ctaHref && (
            <Button as="a" href={ctaHref} variant="primary" size="lg" icon={<ArrowRight />}>
              {ctaLabel}
            </Button>
          )}
        </div>

        {children && <div className="mt-10">{children}</div>}
      </Container>
    </section>
  )
}
