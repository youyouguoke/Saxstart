/**
 * QuickAnswer — highlighted answer box at top of article
 * 
 * From Stitch: yellow/warm bg box with "QUICK ANSWER" label
 * - Used for SEO/GEO featured snippet optimization
 * - Appears near top of article content
 */

interface QuickAnswerProps {
  answer: string
  label?: string
}

export function QuickAnswer({ answer, label }: QuickAnswerProps) {
  return (
    <div className="bg-warning-yellow border-l-4 border-primary p-6 mb-8">
      <p className="label-md text-primary mb-2">
        {label || 'Quick Answer'}
      </p>
      <p className="text-text-primary leading-relaxed text-[15px]">
        {answer}
      </p>
    </div>
  )
}
