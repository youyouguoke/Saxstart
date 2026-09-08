/**
 * Accordion — stave-progression FAQ
 *
 * Warm Analog Studio: hairline-separated rows (no cards, no shadows),
 * Playfair question ink, brass +/- toggle.
 */

'use client'

import { useState, type ReactNode } from 'react'

interface AccordionItem {
  question: string
  answer: string | ReactNode
}

interface AccordionProps {
  items: AccordionItem[]
  defaultOpen?: number
}

export function Accordion({ items, defaultOpen }: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpen ?? null)

  return (
    <div className="divide-y divide-linen border-y border-linen">
      {items.map((item, i) => {
        const isOpen = openIndex === i
        return (
          <div key={i}>
            <button
              onClick={() => setOpenIndex(isOpen ? null : i)}
              className="w-full flex items-start justify-between py-5 text-left cursor-pointer group gap-4"
              aria-expanded={isOpen}
            >
              <span className="text-lg text-text-primary pr-8 group-hover:text-primary transition-colors">
                {item.question}
              </span>
              <span className="shrink-0 mt-0.5 text-brass font-label text-xl leading-none w-5">
                {isOpen ? '−' : '+'}
              </span>
            </button>
            {isOpen && (
              <div className="pb-5 text-text-secondary leading-relaxed">
                {typeof item.answer === 'string' ? (
                  <p>{item.answer}</p>
                ) : (
                  item.answer
                )}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
