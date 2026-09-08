/**
 * Container — max-width wrapper with consistent page margins
 * 
 * From Stitch: max-width 1200px for content, 760px for article body
 */

import { type ReactNode } from 'react'

interface ContainerProps {
  children: ReactNode
  size?: 'page' | 'article' | 'narrow'
  className?: string
  as?: 'div' | 'section' | 'main'
}

const widthClasses = {
  page: 'max-w-[1200px]',
  article: 'max-w-[760px]',
  narrow: 'max-w-[640px]',
}

export function Container({
  children,
  size = 'page',
  className = '',
  as: Tag = 'div',
}: ContainerProps) {
  return (
    <Tag className={`mx-auto w-full px-6 md:px-[3.5rem] ${widthClasses[size]} ${className}`}>
      {children}
    </Tag>
  )
}
