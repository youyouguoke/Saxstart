import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="text-center px-6">
        <p className="label-md text-primary mb-4">404</p>
        <h1 className="font-display font-bold text-4xl md:text-5xl tracking-tight mb-4">
          Page Not Found
        </h1>
        <p className="text-text-secondary mb-8 max-w-md mx-auto">
          The page you are looking for does not exist or has been moved.
        </p>
        <div className="flex gap-4 justify-center">
          <Link href="/en/" className="bg-[#1A1A1A] text-white px-6 py-3 font-label font-bold uppercase tracking-wider text-sm hover:bg-[#333] transition-colors">
            Go Home
          </Link>
          <Link href="/en/problems/" className="border border-text-primary px-6 py-3 font-label font-bold uppercase tracking-wider text-sm hover:bg-surface-dark hover:text-white transition-colors">
            Problems
          </Link>
        </div>
      </div>
    </div>
  )
}
