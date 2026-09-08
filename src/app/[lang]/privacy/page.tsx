import { Container } from '@/components'
import type { Metadata } from 'next'

type PageProps = { params: Promise<{ lang: string }> }

export async function generateStaticParams() {
  return [{ lang: 'en' }, { lang: 'zh' }]
}

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'SaxStart privacy policy.',
}

export default function PrivacyPage() {
  return (
    <Container size="article" className="py-16">
      <p className="label-md text-primary mb-4">Legal</p>
      <h1 className="font-display font-bold text-4xl tracking-tight mb-8">Privacy Policy</h1>

      <div className="space-y-6 text-text-secondary leading-relaxed">
        <p><em>Last updated: September 2026</em></p>

        <h2 className="font-display font-semibold text-xl text-text-primary pt-4">Information We Collect</h2>
        <p>SaxStart does not collect personal information. We do not require user accounts, and we do not store personal data on our servers.</p>

        <h2 className="font-display font-semibold text-xl text-text-primary pt-4">Analytics</h2>
        <p>We may use privacy-respecting analytics tools (such as Plausible Analytics) to understand how our content is used. These tools do not use cookies or collect personal data.</p>

        <h2 className="font-display font-semibold text-xl text-text-primary pt-4">Third-Party Services</h2>
        <p>Our website is hosted on Vercel. Their privacy policy applies to infrastructure-level data processing.</p>

        <h2 className="font-display font-semibold text-xl text-text-primary pt-4">Contact</h2>
        <p>For privacy-related questions, contact us at <a href="mailto:privacy@saxstart.com" className="text-primary">privacy@saxstart.com</a>.</p>
      </div>
    </Container>
  )
}
