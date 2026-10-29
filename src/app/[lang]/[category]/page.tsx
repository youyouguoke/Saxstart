/**
 * Category Page — lists all articles in a category
 * 
 * From Stitch "Saxophone Basics" category page:
 * 1. Hero section with category name + description
 * 2. Subcategory tab navigation
 * 3. Featured article highlight
 * 4. Article list with metadata
 * 5. "Explore Another Topic" grid at bottom
 */

import {
  Container,
  SectionHeading,
  ArticleCard,
  CategoryCard,
  Breadcrumb,
} from '@/components'
import { getContentByCategory } from '@/lib/content-pipeline'
import { CATEGORIES } from '@/lib/content'
import type { Language, Category } from '@/lib/content'

interface PageProps {
  params: Promise<{
    lang: Language
    category: Category
  }>
}

export async function generateStaticParams() {
  const languages: Language[] = ['en', 'zh']
  const categories = Object.keys(CATEGORIES) as Category[]
  
  return languages.flatMap(lang =>
    categories.map(category => ({ lang, category }))
  )
}

export async function generateMetadata({ params }: PageProps) {
  const { lang, category } = await params
  const info = CATEGORIES[category]
  if (!info) return { title: 'Not Found' }
  
  const title = lang === 'zh' ? `${info.zh} — SaxStart` : `${info.en} — SaxStart`
  return { title }
}

export default async function CategoryPage({ params }: PageProps) {
  const { lang, category } = await params
  const info = CATEGORIES[category]
  if (!info) return <div>Category not found</div>

  const isZh = lang === 'zh'
  const articles = getContentByCategory(category, lang)
  const label = isZh ? info.zh : info.en

  // Other categories for "Explore" section
  const otherCategories = (Object.keys(CATEGORIES) as Category[])
    .filter(c => c !== category && c !== 'start')

  return (
    <>
      {/* Hero — background photo under a warm ivory veil (Warm Analog palette) */}
      {/* Photo sources (Pexels License, free to use): start=8929194 Ksenia Chernaya, basics=28827066 Djenz Van Eysendeyk, playing=9418648 cottonbro, technique=5657267 cottonbro, jazz=9418649 cottonbro, gear=5657272 cottonbro, problems=16117639 */}
      <section className="relative overflow-hidden bg-surface border-b border-surface-container">
        <img
          src={`/images/heroes/${category}.jpg`}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-surface/85" aria-hidden="true" />
        <Container size="page" className="relative py-16 md:py-20">
          <Breadcrumb items={[
            { label: isZh ? '首页' : 'Home', href: `/${lang}/` },
            { label: label },
          ]} />

          <p className="label-md text-primary mb-3">
            {isZh ? '分类' : 'Category'}
          </p>
          <h1 className="font-display font-bold text-4xl md:text-5xl tracking-tight mb-4">
            {label}
          </h1>
          <p className="text-lg text-text-secondary max-w-2xl">
            {category === 'basics' && (isZh ? '建立你开始演奏萨克斯所需的基础。' : 'Build the foundation you need to start playing saxophone.')}
            {category === 'playing' && (isZh ? '从第一个音到音阶和简单旋律。' : 'From your first notes to scales and simple melodies.')}
            {category === 'technique' && (isZh ? '提升你的吐音、颤音和音色控制。' : 'Improve your articulation, vibrato, and tone control.')}
            {category === 'jazz' && (isZh ? '学习爵士节奏、布鲁斯和即兴入门。' : 'Learn jazz rhythm, blues, and improvisation basics.')}
            {category === 'gear' && (isZh ? '初学者萨克斯、笛头和哨片选购指南。' : 'Beginner saxophone, mouthpiece, and reed buying guides.')}
            {category === 'problems' && (isZh ? '找到常见初学者问题的清晰解答。' : 'Find clear answers to common beginner problems.')}
          </p>

          {/* Article count */}
          <p className="label-caps text-text-tertiary mt-6">
            {isZh ? `共 ${articles.length} 篇` : `Showing ${articles.length} guides`}
          </p>
        </Container>
      </section>

      {/* Article List */}
      <section className="py-16">
        <Container size="page">
          {articles.length === 0 ? (
            <p className="text-text-secondary text-center py-12">
              {isZh ? '暂无内容' : 'No content yet'}
            </p>
          ) : (
            <div className="grid md:grid-cols-2 gap-4">
              {articles.map((article, i) => (
                <div key={article.urlPath} className="flex items-start gap-4">
                  {/* Number */}
                  <span className="font-display font-bold text-4xl text-surface-container-high leading-none mt-2 shrink-0 select-none">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div className="flex-1">
                    <ArticleCard item={article} lang={lang} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </Container>
      </section>

      {/* Explore Other Categories */}
      <section className="py-16 bg-surface-white border-t border-surface-container">
        <Container size="page">
          <SectionHeading
            title={isZh ? '探索其他主题' : 'Explore Another Topic'}
            rightMeta={isZh ? '系统目录' : 'System Directory'}
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {otherCategories.slice(0, 6).map((key) => (
              <CategoryCard
                key={key}
                title={isZh ? CATEGORIES[key].zh : CATEGORIES[key].en}
                description=""
                href={`/${lang}/${key}/`}
                lang={lang}
              />
            ))}
          </div>
        </Container>
      </section>
    </>
  )
}
