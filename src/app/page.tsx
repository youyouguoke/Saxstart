/**
 * Root page — auto-detect browser language and redirect
 * 
 * Checks navigator.language (client-side) and redirects to /zh/ or /en/
 * Falls back to /en/ if detection fails or language not supported.
 */

'use client'

import { useEffect } from 'react'

export default function RootPage() {
  useEffect(() => {
    // Check if user has a saved preference
    const saved = localStorage.getItem('saxstart-lang')
    if (saved === 'zh' || saved === 'en') {
      window.location.replace(`/${saved}/`)
      return
    }

    // Detect browser language
    const browserLang = navigator.language || (navigator as any).userLanguage || 'en'
    const isZh = browserLang.toLowerCase().startsWith('zh')
    
    // Save preference for future visits
    localStorage.setItem('saxstart-lang', isZh ? 'zh' : 'en')
    
    // Redirect
    window.location.replace(isZh ? '/zh/' : '/en/')
  }, [])

  // Show loading state while detecting
  return (
    <div className="min-h-screen flex items-center justify-center bg-surface">
      <div className="text-center">
        <div className="animate-pulse">
          <img src="/images/logo.svg" alt="SaxStart" className="h-12 w-auto mx-auto mb-4 opacity-50" />
        </div>
        <p className="text-text-secondary text-sm">Loading...</p>
      </div>
    </div>
  )
}
