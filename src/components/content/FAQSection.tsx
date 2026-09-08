/**
 * FAQSection — FAQ with accordion for article pages
 * 
 * From Stitch: "FREQUENTLY ASKED QUESTIONS" section at bottom of articles
 * Includes JSON-LD FAQPage schema for SEO
 */

import { Accordion } from '@/components/ui/Accordion'
import type { FAQItem } from '@/lib/content'

interface FAQSectionProps {
  title?: string
  items: FAQItem[]
  lang?: string
}

export function FAQSection({ title, items, lang = 'en' }: FAQSectionProps) {
  const isZh = lang === 'zh'

  if (!items.length) return null

  return (
    <section className="mt-16">
      <h2 className="font-display font-bold text-2xl md:text-3xl tracking-tight mb-8">
        {title || (isZh ? '常见问题' : 'Frequently Asked Questions')}
      </h2>

      <Accordion items={items} />

      {/* JSON-LD FAQPage Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: items.map(item => ({
              '@type': 'Question',
              name: item.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: item.answer,
              },
            })),
          }),
        }}
      />
    </section>
  )
}
