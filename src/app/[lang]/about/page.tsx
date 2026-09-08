import { Container } from '@/components'
import type { Metadata } from 'next'

type PageProps = { params: Promise<{ lang: string }> }

export async function generateStaticParams() {
  return [{ lang: 'en' }, { lang: 'zh' }]
}

export const metadata: Metadata = {
  title: 'About SaxStart',
  description: 'SaxStart is a free learning resource designed to help beginners understand the saxophone and build solid fundamentals step by step.',
}

export default function AboutPage() {
  return (
    <Container size="article" className="py-16">
      <p className="label-md text-primary mb-4">About</p>
      <h1 className="font-display font-bold text-4xl md:text-5xl tracking-tight mb-8">
        About SaxStart
      </h1>

      <div className="space-y-6 text-text-secondary leading-relaxed">
        <p className="text-lg">
          SaxStart is a free learning resource designed to help beginners understand the saxophone and build solid fundamentals step by step.
        </p>

        <h2 className="font-display font-bold text-2xl text-text-primary pt-8">What We Believe</h2>

        <ul className="space-y-3">
          <li className="flex items-start gap-3">
            <span className="text-primary mt-1">•</span>
            <span><strong className="text-text-primary">Learn step by step.</strong> Every lesson builds on the previous one. No gaps, no jumps.</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-primary mt-1">•</span>
            <span><strong className="text-text-primary">Understand before memorizing.</strong> Know why you are doing something, not just how.</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-primary mt-1">•</span>
            <span><strong className="text-text-primary">Practice the fundamentals.</strong> Long tones, scales, and basic technique are the foundation of everything.</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-primary mt-1">•</span>
            <span><strong className="text-text-primary">Find answers when you need them.</strong> Search for a problem, get a clear answer, then go deeper.</span>
          </li>
        </ul>

        <h2 className="font-display font-bold text-2xl text-text-primary pt-8">Content Sources</h2>

        <p>
          SaxStart content is based on systematic saxophone pedagogy, drawing from established teaching traditions and verified musical knowledge. Our goal is to present this information in a clear, searchable, beginner-friendly format.
        </p>

        <h2 className="font-display font-bold text-2xl text-text-primary pt-8">Bilingual by Design</h2>

        <p>
          SaxStart is built bilingual from Day One — Chinese and English content are created independently, not machine-translated. Each language version is tailored to the search habits and learning patterns of its audience.
        </p>
      </div>
    </Container>
  )
}
