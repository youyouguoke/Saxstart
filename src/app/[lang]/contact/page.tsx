import { Container } from '@/components'
import type { Metadata } from 'next'

type PageProps = { params: Promise<{ lang: string }> }

export async function generateStaticParams() {
  return [{ lang: 'en' }, { lang: 'zh' }]
}

export const metadata: Metadata = {
  title: 'Contact SaxStart',
  description: 'Get in touch with the SaxStart team.',
}

export default function ContactPage() {
  return (
    <Container size="article" className="py-16">
      <p className="label-md text-primary mb-4">Contact</p>
      <h1 className="font-display font-bold text-4xl md:text-5xl tracking-tight mb-8">
        Contact Us
      </h1>

      <div className="space-y-6 text-text-secondary leading-relaxed">
        <p className="text-lg">
          Have questions, suggestions, or feedback? We would love to hear from you.
        </p>

        <div className="bg-surface-white border border-surface-container p-8 mt-8">
          <h2 className="font-display font-semibold text-xl mb-4">Email</h2>
          <p>
            <a href="mailto:hello@saxstart.com" className="text-primary hover:underline">
              hello@saxstart.com
            </a>
          </p>
        </div>

        <div className="bg-surface-white border border-surface-container p-8">
          <h2 className="font-display font-semibold text-xl mb-4">Content Corrections</h2>
          <p>
            Found an error in our lessons? Please email us with the page URL and a description of the issue. We review all corrections promptly.
          </p>
        </div>
      </div>
    </Container>
  )
}
