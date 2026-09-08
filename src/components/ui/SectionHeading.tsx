/**
 * SectionHeading — editorial section crown
 *
 * Warm Analog Studio: brass-deep label-caps overline above the Playfair
 * headline; right-side metadata in muted bark label-caps.
 */

import { type ReactNode } from 'react'

interface SectionHeadingProps {
  title: string
  label?: string
  rightMeta?: string
  children?: ReactNode
  className?: string
}

export function SectionHeading({ title, label, rightMeta, children, className = '' }: SectionHeadingProps) {
  return (
    <div className={`flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 ${className}`}>
      <div>
        {label && <p className="label-caps text-brass-deep mb-2">{label}</p>}
        <h2 className="tracking-tight">
          {title}
        </h2>
        {children && <div className="mt-3 text-text-secondary">{children}</div>}
      </div>
      {rightMeta && (
        <p className="label-caps text-text-tertiary shrink-0">{rightMeta}</p>
      )}
    </div>
  )
}
