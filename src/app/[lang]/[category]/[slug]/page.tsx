/**
 * Content Detail Page — renders lessons, guides, problems, gear articles
 * 
 * Sections from Stitch lesson detail:
 * 1. Breadcrumb
 * 2. Article header (category label + H1 + subtitle)
 * 3. Quick Answer box
 * 4. MDX content body
 * 5. Key Points
 * 6. FAQ accordion
 * 7. Related articles grid
 * 8. Continue Learning CTA
 */

import { notFound } from 'next/navigation'
import { MDXRemote } from 'next-mdx-remote/rsc'
import remarkGfm from 'remark-gfm'
import {
  Container,
  Breadcrumb,
  QuickAnswer,
  KeyPoints,
  FAQSection,
  ArticleCard,
  DarkBand,
  SectionHeading,
} from '@/components'
import { getContentBySlug, getRelatedArticles, getContentByCategory } from '@/lib/content-pipeline'
import { CATEGORIES, CONTENT_TYPE_LABELS } from '@/lib/content'
import { useMDXComponents } from '@/mdx-components'
import type { Language, Category, ContentFrontmatter } from '@/lib/content'

interface PageProps {
  params: Promise<{
    lang: Language
    category: Category
    slug: string
  }>
}

export async function generateStaticParams() {
  const { getAllContent } = await import('@/lib/content-pipeline')
  const allContent = getAllContent()
  
  return allContent.map(item => {
    const parts = item.urlPath.split('/').filter(Boolean)
    return {
      lang: parts[0],
      category: parts[1],
      slug: parts[2],
    }
  })
}

export async function generateMetadata({ params }: PageProps) {
  const { lang, category, slug } = await params
  const content = getContentBySlug(slug, lang)
  
  if (!content) return { title: 'Not Found' }
  
  const { seo } = content.frontmatter
  const otherLang = lang === 'en' ? 'zh' : 'en'
  
  return {
    title: seo.title,
    description: seo.description,
    alternates: {
      canonical: `https://saxstart.com${seo.canonical}`,
      languages: {
        'en': `/en/${category}/${slug}/`,
        'zh': `/zh/${category}/${slug}/`,
        'x-default': `/en/${category}/${slug}/`,
      },
    },
    openGraph: {
      title: seo.title,
      description: seo.description,
      url: `https://saxstart.com${seo.canonical}`,
      siteName: 'SaxStart',
      type: 'article',
      locale: lang === 'zh' ? 'zh_CN' : 'en_US',
      alternateLocale: lang === 'zh' ? 'en_US' : 'zh_CN',
      images: [
        {
          url: '/images/og/og-default.png',
          width: 1200,
          height: 630,
          alt: 'SaxStart — Learn Saxophone from Scratch',
        },
      ],
    },
  }
}

export default async function ContentPage({ params }: PageProps) {
  const { lang, category, slug } = await params
  const content = getContentBySlug(slug, lang)
  
  if (!content) notFound()
  
  const { frontmatter } = content
  const isZh = lang === 'zh'
  const components = useMDXComponents()
  const related = getRelatedArticles(content, 4)
  
  // Breadcrumb
  const categoryLabel = isZh ? CATEGORIES[category]?.zh : CATEGORIES[category]?.en
  const typeLabel = isZh ? CONTENT_TYPE_LABELS[frontmatter.type].zh : CONTENT_TYPE_LABELS[frontmatter.type].en

  return (
    <>
      <Container size="article" className="py-10">
        {/* Breadcrumb */}
        <Breadcrumb items={[
          { label: isZh ? '首页' : 'Home', href: `/${lang}/` },
          { label: categoryLabel || category, href: `/${lang}/${category}/` },
          { label: frontmatter.title },
        ]} />

        {/* Article Header */}
        <header className="mb-10">
          <div className="flex items-center gap-3 mb-4">
            <span className="label-caps text-primary">{typeLabel}</span>
            <span className="text-text-tertiary text-xs">·</span>
            <span className="label-caps text-text-tertiary">
              {content.readingTime} {isZh ? '分钟阅读' : 'min read'}
            </span>
          </div>

          <h1 className="font-display font-bold text-4xl md:text-5xl tracking-tight mb-4">
            {frontmatter.title}
          </h1>

          <p className="text-lg text-text-secondary leading-relaxed">
            {frontmatter.description}
          </p>
        </header>

        {/* Quick Answer */}
        {frontmatter.quickAnswer && (
          <QuickAnswer
            answer={frontmatter.quickAnswer}
            label={isZh ? '快速回答' : 'Quick Answer'}
          />
        )}

        {/* MDX Content */}
        <div className="prose prose-lg max-w-none
                        prose-headings:font-display prose-headings:tracking-tight
                        prose-h2:text-2xl prose-h2:mt-12 prose-h2:mb-4
                        prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-3
                        prose-p:text-[15px] prose-p:leading-relaxed prose-p:mb-4
                        prose-a:text-primary prose-a:no-underline hover:prose-a:underline
                        prose-strong:text-text-primary prose-strong:font-semibold
                        prose-blockquote:border-l-4 prose-blockquote:border-primary
                        prose-blockquote:pl-4 prose-blockquote:py-2 prose-blockquote:bg-surface-container-low
                        prose-table:border-collapse
                        prose-th:text-left prose-th:px-4 prose-th:py-3 prose-th:bg-surface-container-low prose-th:font-semibold
                        prose-td:px-4 prose-td:py-3 prose-td:border-b prose-td:border-surface-container
                        prose-li:text-[15px] prose-li:leading-relaxed
        ">
          <MDXRemote
            source={content.content}
            components={components}
            options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
          />
        </div>

        {/* Key Points */}
        {frontmatter.keyPoints && frontmatter.keyPoints.length > 0 && (
          <KeyPoints
            title={isZh ? '要点总结' : 'Key Points'}
            points={frontmatter.keyPoints}
          />
        )}

        {/* FAQ */}
        {frontmatter.faq && frontmatter.faq.length > 0 && (
          <FAQSection items={frontmatter.faq} lang={lang} />
        )}
      </Container>

      {/* Related Articles */}
      {related.length > 0 && (
        <section className="py-16 bg-surface-white mt-16">
          <Container size="page">
            <SectionHeading
              title={isZh ? '相关文章' : 'Related Articles'}
              label={isZh ? '继续阅读' : 'Keep Reading'}
            />
            <div className="grid md:grid-cols-2 gap-4">
              {related.map(item => (
                <ArticleCard key={item.urlPath} item={item} lang={lang} />
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* Continue Learning CTA */}
      <DarkBand
        label={isZh ? '继续学习' : 'Continue Learning'}
        headline={isZh ? '准备好下一步了吗？' : 'Ready for the Next Step?'}
        body={isZh
          ? '跟随我们的零基础学习路线，系统地建立你的萨克斯基础。'
          : 'Follow our beginner learning path to build your saxophone fundamentals step by step.'}
        ctaLabel={isZh ? '学习路线' : 'Learning Path'}
        ctaHref={`/${lang}/start/`}
      />

      {/* Article JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: frontmatter.title,
            description: frontmatter.description,
            datePublished: frontmatter.publishedAt || '2026-01-01',
            dateModified: frontmatter.updatedAt || frontmatter.publishedAt || '2026-01-01',
            url: `https://saxstart.com${frontmatter.seo.canonical}`,
            author: { '@type': 'Organization', name: 'SaxStart' },
            publisher: { '@type': 'Organization', name: 'SaxStart' },
          }),
        }}
      />
    </>
  )
}
