/**
 * Language layout — wraps all /[lang]/* pages
 * Provides Header and Footer with correct language prop
 */

import { Header, Footer } from '@/components'

interface LangLayoutProps {
  children: React.ReactNode
  params: Promise<{ lang: string }>
}

export default async function LangLayout({ children, params }: LangLayoutProps) {
  const { lang } = await params
  const langCode = lang === 'zh' ? 'zh' : 'en'

  return (
    <>
      <Header lang={langCode} />
      <main className="flex-1">
        {children}
      </main>
      <Footer lang={langCode} />
    </>
  )
}
