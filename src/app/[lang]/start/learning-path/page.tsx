import { Container, StepCard, SectionHeading, DarkBand } from '@/components'
import { LEARNING_PATH_STEPS } from '@/lib/content'
import type { Language } from '@/lib/content'

interface PageProps {
  params: Promise<{ lang: Language }>
}

export async function generateStaticParams() {
  return [{ lang: 'en' }, { lang: 'zh' }]
}

export async function generateMetadata({ params }: PageProps) {
  const { lang } = await params
  return {
    title: lang === 'zh' ? '零基础学习路线' : 'Beginner Saxophone Learning Path',
    description: lang === 'zh'
      ? '从零开始的萨克斯学习路线：10个步骤，从认识乐器到建立练习习惯。'
      : 'A step-by-step learning path from complete beginner to confident player: 10 steps from first contact to daily practice.',
  }
}

export default async function LearningPathPage({ params }: PageProps) {
  const { lang } = await params
  const isZh = lang === 'zh'

  return (
    <>
      <section className="bg-surface-white border-b border-surface-container">
        <Container size="page" className="py-16 md:py-20">
          <p className="label-md text-primary mb-3">
            {isZh ? '学习路线' : 'Learning Path'}
          </p>
          <h1 className="font-display font-bold text-4xl md:text-5xl tracking-tight mb-4">
            {isZh ? '零基础学习路线' : 'Beginner Saxophone Learning Path'}
          </h1>
          <p className="text-lg text-text-secondary max-w-2xl">
            {isZh
              ? '如果你是第一次学习萨克斯，这条路线会告诉你下一步该学什么。10个步骤，从认识乐器到建立练习习惯。'
              : "If you're learning saxophone for the first time, this path tells you what to learn next. 10 steps from understanding your instrument to building a practice routine."}
          </p>
        </Container>
      </section>

      <section className="py-16 md:py-20">
        <Container size="page">
          {LEARNING_PATH_STEPS.map((step, i) => (
            <StepCard
              key={step.step}
              step={step.step}
              title={isZh ? (step as any).titleZh || step.title : step.title}
              description={isZh ? (step as any).descriptionZh || step.description : step.description}
              lessonCount={step.lessonCount}
              href={`/${lang}/${step.category}/`}
              lang={lang}
              isEven={i % 2 === 1}
              imageSlug={step.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}
            />
          ))}
        </Container>
      </section>

      <DarkBand
        label={isZh ? '准备好了吗？' : 'Ready?'}
        headline={isZh ? '从第一步开始' : 'Start with Step One'}
        body={isZh
          ? '认识你的乐器——了解萨克斯的历史、种类和发声原理。'
          : 'Know your instrument — understand the saxophone history, types, and how it produces sound.'}
        ctaLabel={isZh ? '开始学习' : 'Start Learning'}
        ctaHref={`/${lang}/basics/what-is-a-saxophone/`}
      />
    </>
  )
}
