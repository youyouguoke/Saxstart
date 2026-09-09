/**
 * Generate search-index.json for client-side search.
 * Walks all content MDX files, parses frontmatter, emits a compact JSON
 * index to public/search-index.json (served statically, fetched by the
 * search page).
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import matter from 'gray-matter'
import readingTime from 'reading-time'

const CONTENT_ROOT = path.join(process.cwd(), 'content')
const OUT_FILE = path.join(process.cwd(), 'public', 'search-index.json')

function findMDXFiles(dir) {
  if (!fs.existsSync(dir)) return []
  const files = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) files.push(...findMDXFiles(full))
    else if (entry.name.endsWith('.mdx')) files.push(full)
  }
  return files
}

const items = []
for (const file of findMDXFiles(CONTENT_ROOT)) {
  try {
    const raw = fs.readFileSync(file, 'utf-8')
    const { data, content } = matter(raw)
    if (!data.slug || !data.language || !data.category || !data.type) continue
    items.push({
      title: data.title ?? '',
      description: data.description ?? '',
      category: data.category,
      type: data.type,
      lang: data.language,
      url: `/${data.language}/${data.category}/${data.slug}`,
      keywords: data.seo?.keywords ?? [],
      readMin: data.readingTime || Math.ceil(readingTime(content).minutes),
    })
  } catch (err) {
    console.warn(`skip ${file}: ${err.message}`)
  }
}

fs.writeFileSync(OUT_FILE, JSON.stringify(items))
console.log(`search-index.json: ${items.length} items`)
