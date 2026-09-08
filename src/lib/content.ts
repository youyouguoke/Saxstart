/**
 * SaxStart Content Schema
 * 
 * 4 content types: lesson, guide, problem, gear
 * 2 languages: zh, en
 * 
 * Lessons are system learning content (33 lessons from the saxophone course)
 * Guides/Problems/Gear are SEO-driven content (44 topics × 2 languages)
 */

// ──────────────────────────────────────────────
// Core Enums
// ──────────────────────────────────────────────

export type Language = 'zh' | 'en'

export type ContentType = 'lesson' | 'guide' | 'problem' | 'gear'

export type Difficulty = 'beginner' | 'intermediate' | 'advanced'

/**
 * Content categories — maps to top-level navigation
 * PRD §5 defines: Start Here, Basics, Playing, Technique, Jazz, Gear, Problems
 */
export type Category =
  | 'start'
  | 'basics'
  | 'playing'
  | 'technique'
  | 'jazz'
  | 'gear'
  | 'problems'

/**
 * Subcategories within each category
 */
export type Subcategory =
  // basics
  | 'saxophone-basics'
  | 'setup-and-care'
  | 'posture'
  | 'embouchure'
  | 'breathing'
  // playing
  | 'first-notes'
  | 'fingering'
  | 'music-theory'
  | 'tonguing'
  | 'scales'
  | 'tone'
  // technique
  | 'legato'
  | 'vibrato'
  | 'slides-and-ornaments'
  | 'overtones'
  | 'altissimo'
  | 'circular-breathing'
  // jazz
  | 'swing'
  | 'blues'
  | 'improvisation'
  | 'scales-and-chords'
  // gear
  | 'beginner-saxophone'
  | 'alto-vs-tenor'
  | 'mouthpiece'
  | 'reed'
  | 'maintenance'
  // problems
  | 'sound'
  | 'squeaking'
  | 'low-notes'
  | 'embouchure-problems'
  | 'tonguing-problems'
  // start
  | 'learning-path'

export type ArticleStatus = 'complete' | 'updated' | 'inProgress' | 'stub'

// ──────────────────────────────────────────────
// SEO Metadata
// ──────────────────────────────────────────────

export interface FAQItem {
  question: string
  answer: string
}

export interface SEOMetadata {
  /** Page title for <title> and og:title */
  title: string
  /** Meta description (150-160 chars) */
  description: string
  /** URL slug (always English, even for zh pages) */
  slug: string
  /** Canonical path e.g. /en/problems/saxophone-wont-make-sound */
  canonical: string
  /** Open Graph image path */
  ogImage?: string
  /** Target keywords for this page */
  keywords?: string[]
}

// ──────────────────────────────────────────────
// Content Frontmatter
// ──────────────────────────────────────────────

/**
 * Base frontmatter shared by all content types
 */
export interface BaseFrontmatter {
  // ── Identity ──
  /** Content type determines template */
  type: ContentType
  /** Language of this specific file */
  language: Language
  /** URL slug (English, shared across languages) */
  slug: string
  /** Article status */
  status: ArticleStatus

  // ── Display ──
  /** Display title in the content's language */
  title: string
  /** Short description / subtitle */
  description: string
  /** Difficulty level */
  difficulty: Difficulty
  /** Reading time estimate (auto-calculated if not provided) */
  readingTime?: number
  /** Featured / pinned on category pages */
  featured?: boolean
  /** Hero image path */
  heroImage?: string

  // ── Taxonomy ──
  /** Top-level category */
  category: Category
  /** Subcategory within the category */
  subcategory?: Subcategory

  // ── Dates ──
  publishedAt?: string  // ISO date YYYY-MM-DD
  updatedAt?: string

  // ── SEO ──
  seo: SEOMetadata

  // ── Relationships ──
  /** Slugs of related articles */
  relatedArticles?: string[]
  /** For lessons: the learning path order (1-33) */
  lessonOrder?: number
  /** For lessons: the unit/stage number */
  unit?: number
  /** For lessons: unit name */
  unitName?: string

  // ── Content Extensions ──
  /** FAQ items for FAQ Schema (GEO/SEO) */
  faq?: FAQItem[]
  /** Quick Answer box (appears near top for SEO/GEO) */
  quickAnswer?: string
  /** Key Points summary box */
  keyPoints?: string[]
}

/**
 * Lesson-specific frontmatter
 */
export interface LessonFrontmatter extends BaseFrontmatter {
  type: 'lesson'
  /** Lesson number (1-33) — required for lessons */
  lessonOrder: number
  /** Unit number (1-6) */
  unit: number
  /** Unit name (e.g. "Know Your Saxophone") */
  unitName: string
  /** Linked SEO article slugs that reference this lesson */
  linkedSEOArticles?: string[]
}

/**
 * SEO Article frontmatter (guide, problem, gear)
 */
export interface SEOArticleFrontmatter extends BaseFrontmatter {
  type: 'guide' | 'problem' | 'gear'
  /** Which lessons this article links to */
  linkedLessons?: string[]
  /** Search intent type */
  searchIntent?: 'informational' | 'commercial' | 'navigational' | 'transactional'
  /** Priority for content production */
  priority?: 'P0' | 'P1' | 'P2'
}

export type ContentFrontmatter = LessonFrontmatter | SEOArticleFrontmatter

// ──────────────────────────────────────────────
// Content Item (parsed + metadata)
// ──────────────────────────────────────────────

export interface ContentItem {
  /** Full file path relative to content dir */
  filePath: string
  /** Language */
  language: Language
  /** Content type */
  type: ContentType
  /** URL path e.g. /en/problems/saxophone-wont-make-sound */
  urlPath: string
  /** Parsed frontmatter */
  frontmatter: ContentFrontmatter
  /** Raw MDX content (body) */
  content: string
  /** Calculated reading time in minutes */
  readingTime: number
}

// ──────────────────────────────────────────────
// Learning Path
// ──────────────────────────────────────────────

export interface LearningPathStep {
  /** Step number (1-10 as per PRD §8) */
  step: number
  /** Step title */
  title: string
  /** Description */
  description: string
  /** Category */
  category: Category
  /** Lesson slugs in this step */
  lessons: string[]
  /** Number of lessons */
  lessonCount: number
}

// ──────────────────────────────────────────────
// Navigation & Site Structure
// ──────────────────────────────────────────────

export interface NavItem {
  label: string
  labelZh: string
  href: string
  children?: NavItem[]
}

export interface SiteConfig {
  name: string
  nameZh: string
  description: string
  descriptionZh: string
  url: string  // https://saxstart.com
  languages: Language[]
  defaultLanguage: Language
  navigation: NavItem[]
}

// ──────────────────────────────────────────────
// Constants
// ──────────────────────────────────────────────

export const SITE_CONFIG: SiteConfig = {
  name: 'SaxStart',
  nameZh: 'SaxStart 萨克斯入门',
  description: 'Learn Saxophone from Scratch',
  descriptionZh: '从零开始学萨克斯',
  url: 'https://saxstart.com',
  languages: ['en', 'zh'],
  defaultLanguage: 'en',
  navigation: [
    { label: 'Start Here', labelZh: '从这里开始', href: '/start/' },
    { label: 'Basics', labelZh: '基础', href: '/basics/' },
    { label: 'Playing', labelZh: '演奏', href: '/playing/' },
    { label: 'Technique', labelZh: '技巧', href: '/technique/' },
    { label: 'Jazz', labelZh: '爵士', href: '/jazz/' },
    { label: 'Gear', labelZh: '装备', href: '/gear/' },
    { label: 'Problems', labelZh: '问题', href: '/problems/' },
  ],
}

/** All valid categories with display names */
export const CATEGORIES: Record<Category, { en: string; zh: string }> = {
  start: { en: 'Start Here', zh: '从这里开始' },
  basics: { en: 'Basics', zh: '基础' },
  playing: { en: 'Playing', zh: '演奏' },
  technique: { en: 'Technique', zh: '技巧' },
  jazz: { en: 'Jazz', zh: '爵士' },
  gear: { en: 'Gear', zh: '装备' },
  problems: { en: 'Problems', zh: '问题' },
}

/** Content type display names */
export const CONTENT_TYPE_LABELS: Record<ContentType, { en: string; zh: string }> = {
  lesson: { en: 'Lesson', zh: '课程' },
  guide: { en: 'Guide', zh: '指南' },
  problem: { en: 'Problem', zh: '问题' },
  gear: { en: 'Gear', zh: '装备' },
}

/** Learning Path steps per PRD §8 */
export const LEARNING_PATH_STEPS: LearningPathStep[] = [
  { step: 1, title: 'Know Your Saxophone', titleZh: '认识萨克斯', description: 'Understand the instrument, its history, and how it works.', descriptionZh: '了解乐器的历史、种类和发声原理。', category: 'basics', lessons: ['what-is-a-saxophone', 'how-saxophone-works', 'saxophone-parts'], lessonCount: 3 },
  { step: 2, title: 'Choose & Set Up', titleZh: '准备乐器', description: 'Pick your first saxophone and learn to set it up.', descriptionZh: '选购第一支萨克斯并学会组装。', category: 'gear', lessons: ['beginner-saxophone', 'mouthpiece', 'reed', 'assembly'], lessonCount: 4 },
  { step: 3, title: 'Posture & Hand Position', titleZh: '姿势与手型', description: 'Learn how to hold the saxophone correctly.', descriptionZh: '学习正确的持琴姿势。', category: 'basics', lessons: ['posture', 'hand-position'], lessonCount: 2 },
  { step: 4, title: 'Embouchure', titleZh: '口型', description: 'Build a proper beginner embouchure.', descriptionZh: '建立正确的初学者口型。', category: 'technique', lessons: ['embouchure', 'embouchure-mistakes', 'mouthpiece-depth'], lessonCount: 3 },
  { step: 5, title: 'Breathing', titleZh: '呼吸', description: 'Master diaphragmatic breathing for saxophone.', descriptionZh: '掌握胸腹式呼吸法。', category: 'technique', lessons: ['breathing-basics', 'breathing-exercises', 'breath-between-phrases'], lessonCount: 3 },
  { step: 6, title: 'Long Tones', titleZh: '长音', description: 'Build tone and breath control with long tone practice.', descriptionZh: '通过长音练习建立音色和气息控制。', category: 'technique', lessons: ['long-tones'], lessonCount: 1 },
  { step: 7, title: 'Your First Notes', titleZh: '第一个音', description: 'Play B, A, G and your first melodies.', descriptionZh: '吹出 B、A、G 和第一首旋律。', category: 'playing', lessons: ['first-notes', 'basic-fingering', 'connecting-notes'], lessonCount: 3 },
  { step: 8, title: 'Fingering', titleZh: '指法', description: 'Learn basic fingerings and the octave key.', descriptionZh: '学习基础指法和八度键。', category: 'playing', lessons: ['fingering-chart', 'octave-key'], lessonCount: 2 },
  { step: 9, title: 'Simple Melodies', titleZh: '简单旋律', description: 'Put it all together with easy songs.', descriptionZh: '综合运用，吹奏简单曲目。', category: 'playing', lessons: ['tonguing', 'scales-intro'], lessonCount: 2 },
  { step: 10, title: 'Practice Routine', titleZh: '练习习惯', description: 'Build a sustainable daily practice habit.', descriptionZh: '建立可持续的每日练习习惯。', category: 'playing', lessons: ['practice-routine'], lessonCount: 1 },
]

// Add titleZh to LearningPathStep interface
declare module './content' {
  interface LearningPathStep {
    titleZh: string
    descriptionZh: string
  }
}
