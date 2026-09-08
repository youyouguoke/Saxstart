/**
 * Badge / Tag Component
 * 
 * From Stitch: category tags on article cards — label-caps style,
 * accent border-left, neutral background
 */

import { type ReactNode } from 'react'

interface BadgeProps {
  children: ReactNode
  variant?: 'default' | 'accent' | 'dark' | 'outline'
  size?: 'sm' | 'md'
}

export function Badge({ children, variant = 'default', size = 'sm' }: BadgeProps) {
  const base = `
    inline-flex items-center
    font-label font-bold uppercase tracking-[0.08em]
    ${size === 'sm' ? 'text-[10px] px-2.5 py-1' : 'text-xs px-3 py-1.5'}
  `

  const variantClasses = {
    default: 'bg-surface-container-low text-text-secondary border border-surface-container',
    accent: 'bg-primary-light text-primary border-l-4 border-l-primary',
    dark: 'bg-surface-dark text-white',
    outline: 'bg-transparent text-text-secondary border border-surface-container',
  }

  return (
    <span className={`${base} ${variantClasses[variant]}`}>
      {children}
    </span>
  )
}
