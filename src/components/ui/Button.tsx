/**
 * SaxStart Button Components — Warm Analog Studio
 *
 * - Primary (Brass Studio Action): burnt-orange lacquer bg, off-white text,
 *   strict 4px radius, hover to deeper lacquer.
 * - Secondary (Archival Plate): off-white bg, 1px espresso border,
 *   hover fills warm sand.
 * - Ghost: transparent, brass-gold bottom hairline, uppercase label.
 */

import { type ButtonHTMLAttributes, type ReactNode } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'ghost' | 'dark'
  size?: 'sm' | 'md' | 'lg'
  icon?: ReactNode
  iconPosition?: 'left' | 'right'
  fullWidth?: boolean
  as?: 'button' | 'a'
  href?: string
}

const sizeClasses = {
  sm: 'px-4 py-2 text-xs',
  md: 'px-6 py-3 text-sm',
  lg: 'px-8 py-4 text-base',
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  iconPosition = 'right',
  fullWidth = false,
  as = 'button',
  href,
  className = '',
  ...props
}: ButtonProps) {
  const base = `
    inline-flex items-center justify-center gap-2
    font-label font-semibold uppercase tracking-[0.08em]
    rounded transition-colors duration-150 ease-in-out
    cursor-pointer select-none
    ${fullWidth ? 'w-full' : ''}
    ${sizeClasses[size]}
  `

  const variantClasses = {
    primary: `
      bg-primary text-surface-white
      hover:bg-primary-dark
      active:bg-primary-dark
    `,
    secondary: `
      bg-surface-white text-text-primary
      border border-text-primary
      hover:bg-sand hover:border-brass-deep
    `,
    ghost: `
      bg-transparent text-text-primary
      border-b border-brass pb-0.5
      hover:text-primary hover:border-primary
    `,
    dark: `
      bg-surface-dark text-surface-white
      hover:bg-primary
    `,
  }

  const classes = `${base} ${variantClasses[variant]} ${className}`

  if (as === 'a' && href) {
    return (
      <a href={href} className={classes}>
        {icon && iconPosition === 'left' && <span className="shrink-0">{icon}</span>}
        <span>{children}</span>
        {icon && iconPosition === 'right' && <span className="shrink-0">{icon}</span>}
      </a>
    )
  }

  return (
    <button className={classes} {...props}>
      {icon && iconPosition === 'left' && <span className="shrink-0">{icon}</span>}
      <span>{children}</span>
      {icon && iconPosition === 'right' && <span className="shrink-0">{icon}</span>}
    </button>
  )
}

/** Arrow icon for CTA buttons */
export function ArrowRight({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
    </svg>
  )
}
