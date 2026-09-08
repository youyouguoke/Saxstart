/**
 * KeyPoints — summary box with bullet points
 * 
 * From Stitch: "Key Points" or "Common Mistakes" section in articles
 */

interface KeyPointsProps {
  title?: string
  points: string[]
  variant?: 'default' | 'warning' | 'error'
}

const variantStyles = {
  default: 'bg-surface-container-low border-surface-container',
  warning: 'bg-warning-yellow/50 border-primary/30',
  error: 'bg-red-50 border-error/30',
}

export function KeyPoints({ title, points, variant = 'default' }: KeyPointsProps) {
  return (
    <div className={`p-6 border-l-4 ${variantStyles[variant]} mb-8`}>
      {title && (
        <h3 className="font-display font-semibold text-lg mb-3">{title}</h3>
      )}
      <ul className="space-y-2">
        {points.map((point, i) => (
          <li key={i} className="flex items-start gap-2 text-text-primary text-[15px]">
            <span className="text-primary mt-1 shrink-0">•</span>
            <span>{point}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
