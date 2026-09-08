import { Container } from '@/components'
import type { Metadata } from 'next'

type PageProps = { params: Promise<{ lang: string }> }

export async function generateStaticParams() {
  return [{ lang: 'en' }, { lang: 'zh' }]
}

export const metadata: Metadata = {
  title: 'Terms of Use',
  description: 'SaxStart terms of use.',
}

export default function TermsPage() {
  return (
    <Container size="article" className="py-16">
      <p className="label-md text-primary mb-4">Legal</p>
      <h1 className="font-display font-bold text-4xl tracking-tight mb-8">Terms of Use</h1>

      <div className="space-y-6 text-text-secondary leading-relaxed">
        <p><em>Last updated: September 2026</em></p>

        <h2 className="font-display font-semibold text-xl text-text-primary pt-4">Content</h2>
        <p>All content on SaxStart is provided for educational purposes. While we strive for accuracy, SaxStart is not a substitute for professional music instruction.</p>

        <h2 className="font-display font-semibold text-xl text-text-primary pt-4">Intellectual Property</h2>
        <p>The SaxStart name, logo, and original content are copyright of SaxStart. Content may not be reproduced without permission.</p>

        <h2 className="font-display font-semibold text-xl text-text-primary pt-4">Disclaimer</h2>
        <p>SaxStart is provided "as is" without warranties. We are not liable for any damages resulting from use of our content.</p>
      </div>
    </Container>
  )
}
