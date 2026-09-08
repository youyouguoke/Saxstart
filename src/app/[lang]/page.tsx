/**
 * Language Homepage — SaxStart main landing page
 *
 * Warm Analog Studio design truth: stitch_saxstart_analog_studio_homepage
 *  1. Hero — editorial instruction plate + framed still
 *  2. Your First Session — curriculum ledger cards
 *  3. The First 15 Minutes — daily atelier log (image + journal steps)
 *  4. Having Trouble? — espresso practice-room clinic (#troubleshooting)
 *  5. Your First Three Notes: B · A · G — fingering feature
 *  6. Saxophone Basics — shelf row
 *  7. Before You Buy — gear guides with brass badge labels
 *  8. When You're Ready for Jazz — compact warm-sand band
 *  9. From the Practice Notebook — latest notes ledger
 * 10. Take Your First Note — warm ivory studio banner
 */

import {
  Hero,
  Container,
  SectionHeading,
} from '@/components'
import { getContentBySlug, getSEOArticles } from '@/lib/content-pipeline'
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
    title: lang === 'zh' ? '从零开始学萨克斯' : 'Learn Saxophone from Scratch',
    description: lang === 'zh'
      ? '从第一次拿起萨克斯，到吹出你的第一个音。用清晰的图文内容，一步一步建立基础。'
      : 'Clear, practical guides to help you play your first notes and build strong fundamentals.',
  }
}

const PART_NUMERALS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X']

export default async function HomePage({ params }: PageProps) {
  const { lang } = await params
  const isZh = lang === 'zh'

  // ── Real content for clinic, gear, and notebook sections ──
  const problemSlugs = [
    'saxophone-wont-make-sound',
    'saxophone-squeaks',
    'low-notes-wont-play',
    'why-saxophone-sounds-bad',
    'embouchure-mistakes',
    'tonguing-problems',
  ]
  const problems = problemSlugs
    .map(slug => getContentBySlug(slug, lang))
    .filter((item): item is NonNullable<typeof item> => Boolean(item))

  const gearSlugs = ['beginner-saxophone', 'alto-vs-tenor', 'saxophone-reed-guide', 'saxophone-mouthpiece-guide']
  const gearArticles = gearSlugs
    .map(slug => getContentBySlug(slug, lang))
    .filter((item): item is NonNullable<typeof item> => Boolean(item))
  const gearBadges = isZh
    ? ['萨克斯', '选购', '哨片', '笛头']
    : ['Saxophone', 'Setup', 'Reeds', 'Mouthpiece']

  const notes = getSEOArticles(lang).slice(0, 4)

  // ── B · A · G quick steps ──
  const bagSteps = isZh
    ? [
        { note: 'B', fingers: '左手食指（1 号键）', staff: '第三线' },
        { note: 'A', fingers: '左手食指 + 中指（1、2 号键）', staff: '第二间' },
        { note: 'G', fingers: '左手食、中、无名指（1、2、3 号键）', staff: '第二线' },
      ]
    : [
        { note: 'B', fingers: 'Left hand index finger (Key 1)', staff: 'Middle Line' },
        { note: 'A', fingers: 'Left hand index + middle (Keys 1 & 2)', staff: 'Second Space' },
        { note: 'G', fingers: 'Left hand index + middle + ring (Keys 1, 2, 3)', staff: 'Second Line' },
      ]

  // ── First 15 minutes journal steps ──
  const routineSteps = isZh
    ? [
        { title: '呼吸与姿势校准', time: '3 分钟', desc: '安静站立，脊柱挺直，放松胸腔，三次平稳的深鼻呼吸。' },
        { title: '笛头与笛颈上的长音', time: '4 分钟', desc: '吹出持续的 A 音，音高不晃动，喉咙不紧张。' },
        { title: 'B–A–G 发音与手指放松', time: '5 分钟', desc: '从 B 到 A 到 G 平缓下行，指肚轻触音键珍珠。' },
        { title: '三音重复与安静收尾', time: '3 分钟', desc: '吹两组短句，擦拭管内水汽，记录口型疲劳程度。' },
      ]
    : [
        { title: 'Breathing & Posture Alignment', time: '3 MIN', desc: 'Quiet standing spine, relaxed chest, three measured deep nasal breaths.' },
        { title: 'Long Tones on Mouthpiece & Neck', time: '4 MIN', desc: 'Produce a continuous concert A without pitch wavering or throat tension.' },
        { title: 'B–A–G Tone Production & Finger Calm', time: '5 MIN', desc: 'Gentle descent from B to A to G. Keep finger pearls lightly contacted.' },
        { title: 'Simple 3-Note Repetition & Quiet Rest', time: '3 MIN', desc: 'Two short phrases, swab moisture, log embouchure fatigue notes.' },
      ]

  return (
    <>
      {/* 1. Hero */}
      <Hero lang={lang} />

      {/* 2. YOUR FIRST SESSION — curriculum ledger cards */}
      <section className="w-full bg-surface-container-low">
        <Container size="page" className="py-16 md:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <p className="label-caps text-brass-deep mb-2">
                {isZh ? '课程总览' : 'Curriculum Overview'}
              </p>
              <h2>{isZh ? '你的第一堂课' : 'Your First Session'}</h2>
              <p className="text-text-secondary mt-2">
                {isZh
                  ? '从每位新萨克斯手都需要了解的内容开始。'
                  : 'Start with the things every new saxophone player needs to know.'}
              </p>
            </div>
            <a
              href={`/${lang}/start/`}
              className="label-md text-primary hover:text-primary-dark shrink-0"
            >
              {isZh ? '查看完整学习路线 →' : 'View the Full Beginner Path →'}
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {LEARNING_PATH_STEPS.map((step, i) => (
              <a
                key={step.step}
                href={`/${lang}/${step.category}/`}
                className="group bg-surface-white border border-linen rounded p-5 flex flex-col justify-between hover:bg-surface hover:border-brass transition-colors"
              >
                <div>
                  <span className="serif-num text-2xl text-primary block mb-2">
                    {String(step.step).padStart(2, '0')}
                  </span>
                  <h3 className="text-[17px] leading-snug mb-1.5 group-hover:text-primary transition-colors">
                    {isZh ? step.titleZh || step.title : step.title}
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    {isZh ? step.descriptionZh || step.description : step.description}
                  </p>
                </div>
                <span className="label-caps text-brass-deep mt-4 block">
                  {isZh ? `第 ${PART_NUMERALS[i]} 部分` : `Part ${PART_NUMERALS[i]}`}
                </span>
              </a>
            ))}
          </div>
        </Container>
      </section>

      {/* 3. THE FIRST 15 MINUTES — daily atelier log */}
      <section className="w-full bg-surface">
        <Container size="page" className="py-16 md:py-24">
          <div className="bg-surface-white border border-linen rounded overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            {/* Practice still — server image */}
            <div className="lg:col-span-5 relative min-h-[280px] lg:min-h-full">
              <img
                src="/images/diagram-long-tone-setup.jpg"
                alt={isZh
                  ? '萨克斯长音练习setup：笛头、哨片与练习日志摆在木质琴桌上'
                  : 'Long tone practice setup — mouthpiece, reed and practice journal on a wooden studio desk'}
                className="absolute inset-0 w-full h-full object-cover"
                loading="lazy"
              />
            </div>

            {/* Journal notes */}
            <div className="lg:col-span-7 p-8 lg:p-12 flex flex-col justify-between bg-surface-container-low">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="label-caps text-brass-deep">
                    {isZh ? '每日琴房日志' : 'Daily Atelier Log'}
                  </span>
                  <span className="serif-num text-[15px] text-text-tertiary">
                    {isZh ? '„循序渐进”' : '„Poco a poco”'}
                  </span>
                </div>
                <h2 className="mb-2">{isZh ? '最初的 15 分钟' : 'The First 15 Minutes'}</h2>
                <p className="text-text-secondary mb-8">
                  {isZh
                    ? '一套适合初学头几天的简单练习流程。'
                    : 'A simple practice routine for your first days with the saxophone.'}
                </p>

                <div className="space-y-3 mb-8">
                  {routineSteps.map((item, i) => (
                    <div key={i} className="flex items-start gap-3 bg-surface-white border border-linen rounded p-3.5">
                      <span className="serif-num text-brass text-lg leading-none mt-0.5 shrink-0">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <div className="flex-1">
                        <div className="flex justify-between items-baseline gap-3">
                          <h4 className="text-[17px]">{item.title}</h4>
                          <span className="label-caps text-brass-deep shrink-0">{item.time}</span>
                        </div>
                        <p className="text-sm text-text-secondary mt-0.5">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <a
                  href={`/${lang}/playing/`}
                  className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-surface-white label-md px-6 py-3 rounded transition-colors"
                >
                  {isZh ? '阅读练习指南 →' : 'Read the Practice Guide →'}
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 4. HAVING TROUBLE? — espresso practice-room clinic */}
      <section id="troubleshooting" className="w-full bg-surface-dark py-16 md:py-24 scroll-mt-16">
        <Container size="page">
          <div className="max-w-2xl mb-10">
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2.5 h-2.5 rounded-full bg-primary" aria-hidden="true" />
              <span className="label-caps text-brass-fixed">
                {isZh ? '琴房诊室' : 'Practice Room Clinic'}
              </span>
            </div>
            <h2 className="text-surface-white">
              {isZh ? '声音不太对劲？' : 'Something Not Sounding Right?'}
            </h2>
            <p className="text-text-inverse/70 mt-2 leading-relaxed">
              {isZh
                ? '这很正常。我们为最常见的初学者问题准备了简单的解释。'
                : "That's normal. Find a simple explanation for the most common beginner saxophone problems."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {problems.map((item, i) => (
              <a
                key={item.frontmatter.slug}
                href={item.urlPath}
                className="group p-5 rounded bg-surface-dark-soft/60 hover:bg-surface-dark-soft flex items-center justify-between gap-4 transition-colors"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <span className="serif-num text-2xl text-brass shrink-0">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-surface-white text-[17px] leading-snug group-hover:text-brass-fixed transition-colors">
                      {item.frontmatter.title}
                    </h3>
                    <p className="text-sm text-text-inverse/60 mt-0.5 line-clamp-1">
                      {item.frontmatter.description}
                    </p>
                  </div>
                </div>
                <span className="text-primary text-2xl leading-none transform group-hover:translate-x-1 transition-transform shrink-0">
                  →
                </span>
              </a>
            ))}
          </div>
        </Container>
      </section>

      {/* 5. YOUR FIRST THREE NOTES: B · A · G */}
      <section className="w-full bg-surface py-16 md:py-24">
        <Container size="page">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6">
              <p className="label-caps text-brass-deep mb-2">
                {isZh ? '互动练习曲' : 'Interactive Etude'}
              </p>
              <h2 className="mb-4">
                {isZh ? '你的前三个音：B · A · G' : 'Your First Three Notes: B · A · G'}
              </h2>
              <p className="text-lg text-text-secondary mb-8 leading-relaxed">
                {isZh
                  ? '这三个音是简单的起点。先学会指法，再慢慢练习在它们之间移动。'
                  : 'These three notes are a simple place to begin. Learn the fingerings, then practice moving between them slowly.'}
              </p>

              <div className="space-y-3 mb-8">
                {bagSteps.map((s) => (
                  <div
                    key={s.note}
                    className="p-3.5 bg-surface-container-low border border-linen rounded flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span className="w-8 h-8 rounded-full bg-primary text-surface-white flex items-center justify-center text-lg shrink-0">
                        {s.note}
                      </span>
                      <span className="text-text-primary">{s.fingers}</span>
                    </div>
                    <span className="label-caps text-brass-deep shrink-0">{s.staff}</span>
                  </div>
                ))}
              </div>

              <a
                href={`/${lang}/playing/fingering-chart/`}
                className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-surface-white label-md px-6 py-3 rounded transition-colors"
              >
                {isZh ? '学习 B–A–G →' : 'Learn B–A–G →'}
              </a>
            </div>

            {/* Framed fingering diagram — server image */}
            <div className="lg:col-span-6">
              <div className="bg-surface-container-low p-2 rounded-md">
                <div className="overflow-hidden rounded-sm">
                  <img
                    src="/images/diagram-fingering-bag.png"
                    alt={isZh
                      ? '萨克斯音键珍珠与音孔教学示意图，展示 B、A、G 三个音的指法'
                      : 'Educational diagram of saxophone key pearls and tone holes showing fingerings for notes B, A, and G'}
                    className="w-full h-auto object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-2 flex justify-between items-center text-text-tertiary label-caps">
                  <span>{isZh ? '图 2.1 — 左手珍珠位置' : 'FIG 2.1 — Left Hand Pearl Placement'}</span>
                  <span className="text-brass-deep">{isZh ? '黄铜机械示意' : 'Brass Mechanism Schematic'}</span>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 6. SAXOPHONE BASICS — shelf row */}
      <section className="w-full bg-surface-container-low py-16 md:py-24">
        <Container size="page">
          <div className="mb-10">
            <p className="label-caps text-brass-deep mb-2">
              {isZh ? '乐器学基础' : 'Organology & Craft'}
            </p>
            <h2>{isZh ? '萨克斯基础' : 'Saxophone Basics'}</h2>
            <p className="text-text-secondary mt-2">
              {isZh
                ? '了解乐器的声学原理与日常保养。'
                : 'Understand the physical acoustics and maintenance of your horn.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                num: '01',
                title: isZh ? '认识萨克斯' : 'The Saxophone',
                desc: isZh
                  ? '圆锥形铜管与音孔如何塑造共鸣。'
                  : 'How the conical brass tube and tone holes shape resonance.',
                href: `/${lang}/basics/what-is-a-saxophone/`,
                cta: isZh ? '构造原理 →' : 'How it is built →',
              },
              {
                num: '02',
                title: isZh ? '发声方式' : 'How It Works',
                desc: isZh
                  ? '哨片振动与气流如何产生声音。'
                  : 'How reed vibration and airflow produce sound.',
                href: `/${lang}/basics/how-saxophone-works/`,
                cta: isZh ? '声学原理 →' : 'Acoustics →',
              },
              {
                num: '03',
                title: isZh ? '组装与调试' : 'Assembly',
                desc: isZh
                  ? '笛颈、笛头与哨片的正确安装。'
                  : 'Correct neck, mouthpiece and reed assembly.',
                href: `/${lang}/basics/how-to-assemble-saxophone/`,
                cta: isZh ? '组装步骤 →' : 'Assembly steps →',
              },
              {
                num: '04',
                title: isZh ? '清洁保养' : 'Cleaning',
                desc: isZh
                  ? '管身通条擦拭、皮垫保护与存放。'
                  : 'Swabbing the body tube, pad conservation, and safe case storage.',
                href: `/${lang}/basics/how-to-clean-saxophone/`,
                cta: isZh ? '保养流程 →' : 'Care routine →',
              },
            ].map((card) => (
              <a
                key={card.num}
                href={card.href}
                className="group bg-surface-white border border-linen rounded p-6 flex flex-col justify-between hover:bg-surface hover:border-brass transition-colors"
              >
                <div>
                  <span className="serif-num text-2xl text-brass block mb-3">{card.num}</span>
                  <h3 className="text-lg mb-2 group-hover:text-primary transition-colors">{card.title}</h3>
                  <p className="text-sm text-text-secondary leading-relaxed">{card.desc}</p>
                </div>
                <span className="label-md text-primary mt-6 block">{card.cta}</span>
              </a>
            ))}
          </div>
        </Container>
      </section>

      {/* 7. BEFORE YOU BUY — gear guides with brass badge labels */}
      <section className="w-full bg-surface py-16 md:py-24">
        <Container size="page">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <p className="label-caps text-brass-deep mb-2">
                {isZh ? '选购纪律' : 'Acquisition Discipline'}
              </p>
              <h2>{isZh ? '购买之前' : 'Before You Buy'}</h2>
              <p className="text-text-secondary mt-2">
                {isZh
                  ? '选购第一支萨克斯并不需要那么复杂。'
                  : "Choosing your first saxophone doesn't need to be complicated."}
              </p>
            </div>
            <span className="serif-num text-[15px] text-brass-deep shrink-0">
              {isZh ? '真诚建议 · 无赞助推广' : 'Honest advice · No sponsored gear'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {gearArticles.map((item, i) => (
              <a
                key={item.frontmatter.slug}
                href={item.urlPath}
                className="group bg-surface-white border border-linen rounded p-6 flex flex-col justify-between hover:bg-surface hover:border-brass transition-colors"
              >
                <div>
                  <span className="inline-block px-2 py-0.5 bg-brass-fixed text-brass-deep label-caps rounded-sm mb-4">
                    {gearBadges[i] ?? item.frontmatter.category}
                  </span>
                  <h3 className="text-lg mb-2 group-hover:text-primary transition-colors">
                    {item.frontmatter.title}
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    {item.frontmatter.description}
                  </p>
                </div>
                <span className="label-md text-primary mt-5 block">
                  {isZh ? '阅读指南 →' : 'Read Guide →'}
                </span>
              </a>
            ))}
          </div>
        </Container>
      </section>

      {/* 8. WHEN YOU'RE READY FOR A LITTLE JAZZ — compact warm-sand band */}
      <section className="w-full bg-surface-container-low py-12 md:py-16">
        <Container size="page">
          <div className="bg-surface-white border border-linen rounded p-8 lg:p-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="max-w-lg">
              <p className="label-caps text-brass-deep mb-2">
                {isZh ? '和声的地平线' : 'Harmonic Horizons'}
              </p>
              <h2 className="text-2xl md:text-[28px]">
                {isZh ? '准备好接触一点爵士了吗' : "When You're Ready for a Little Jazz"}
              </h2>
              <p className="text-text-secondary mt-2">
                {isZh
                  ? '探索摇摆、布鲁斯、即兴演奏，以及爵士萨克斯背后的音乐理念。'
                  : 'Explore swing, blues, improvisation, and the musical ideas behind jazz saxophone.'}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              {[
                { label: isZh ? '摇摆' : 'Swing', slug: 'jazz-basics' },
                { label: isZh ? '布鲁斯' : 'Blues', slug: '12-bar-blues' },
                { label: isZh ? '音阶' : 'Scales', slug: '15-major-scales' },
                { label: isZh ? '即兴' : 'Improvisation', slug: 'saxophone-improvisation' },
              ].map((link) => (
                <a
                  key={link.slug}
                  href={`/${lang}/jazz/${link.slug}/`}
                  className="px-4 py-2 bg-surface-container-low border border-linen label-md text-text-primary rounded hover:bg-brass-fixed hover:text-brass-deep hover:border-brass transition-colors"
                >
                  {link.label} →
                </a>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* 9. FROM THE PRACTICE NOTEBOOK — latest notes ledger */}
      <section className="w-full bg-surface py-16 md:py-24">
        <Container size="page">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="label-caps text-brass-deep mb-2">
                {isZh ? '琴房档案' : 'Studio Archive'}
              </p>
              <h2>{isZh ? '来自练习笔记' : 'From the Practice Notebook'}</h2>
            </div>
            <a
              href={`/${lang}/playing/`}
              className="hidden sm:inline-flex label-md text-primary hover:text-primary-dark shrink-0"
            >
              {isZh ? '全部笔记 →' : 'All Notes →'}
            </a>
          </div>

          <div className="space-y-2.5">
            {notes.map((item, i) => (
              <a
                key={item.urlPath}
                href={item.urlPath}
                className="group flex flex-col md:flex-row md:items-center justify-between gap-2 p-5 bg-surface-white border border-linen rounded hover:bg-surface-container-low transition-colors"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <span className="serif-num text-2xl text-brass w-8 shrink-0">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="text-lg text-text-primary group-hover:text-primary transition-colors truncate">
                    {item.frontmatter.title}
                  </h3>
                </div>
                <div className="flex items-center gap-4 md:pl-4 shrink-0 label-caps text-text-tertiary">
                  <span>
                    [{item.frontmatter.category} · {item.readingTime} {isZh ? '分钟' : 'min'}]
                  </span>
                  <span className="text-primary text-2xl leading-none transform group-hover:translate-x-1 transition-transform">
                    →
                  </span>
                </div>
              </a>
            ))}
          </div>
        </Container>
      </section>

      {/* 10. FINAL CTA — warm ivory studio banner */}
      <section className="w-full bg-surface pb-16 md:pb-24">
        <Container size="page">
          <div className="bg-surface-container-low border border-linen rounded p-10 md:p-16 text-center flex flex-col items-center justify-center">
            <span className="serif-num text-[15px] text-brass-deep mb-3">
              {isZh ? '你的专属琴房正在等你' : 'Your personal practice room awaits'}
            </span>
            <h2 className="max-w-2xl mb-4">
              {isZh ? '吹出你的第一个音。' : 'Take Your First Note.'}
            </h2>
            <p className="text-lg text-text-secondary max-w-xl mb-9 leading-relaxed">
              {isZh
                ? '不必先学会一切再开始。从一个音开始就好。'
                : "You don't need to know everything before you begin. Just start with one note."}
            </p>
            <a
              href={`/${lang}/start/`}
              className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-surface-white label-md px-8 py-4 rounded transition-colors"
            >
              {isZh ? '开始学习 →' : 'Start Learning →'}
            </a>
          </div>
        </Container>
      </section>
    </>
  )
}
