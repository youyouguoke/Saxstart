#!/usr/bin/env node
/**
 * Verify the static export produced by `next build` (output: 'export', trailingSlash: true).
 *
 * Checks that out/ contains:
 *  - index.html (root page)
 *  - sitemap.xml and robots.txt (static metadata routes)
 *  - search-index.json that parses as JSON
 *  - an index.html inside every first-level directory (trailing-slash export)
 *
 * Exits non-zero with a list of missing artifacts when any check fails.
 * Pure Node, no dependencies.
 */
import fs from 'node:fs'
import path from 'node:path'

const OUT_DIR = path.join(process.cwd(), 'out')

const requiredFiles = ['index.html', 'sitemap.xml', 'robots.txt', 'search-index.json']

if (!fs.existsSync(OUT_DIR) || !fs.statSync(OUT_DIR).isDirectory()) {
  console.error(`verify-static-export: missing export directory ${OUT_DIR}. Run \`npm run build\` first.`)
  process.exit(1)
}

const problems = []

// 1. Required top-level files
for (const file of requiredFiles) {
  const full = path.join(OUT_DIR, file)
  if (!fs.existsSync(full) || !fs.statSync(full).isFile()) {
    problems.push(`missing file: out/${file}`)
  }
}

// 2. search-index.json parses as JSON
const searchIndexPath = path.join(OUT_DIR, 'search-index.json')
if (fs.existsSync(searchIndexPath) && fs.statSync(searchIndexPath).isFile()) {
  try {
    JSON.parse(fs.readFileSync(searchIndexPath, 'utf8'))
  } catch (err) {
    problems.push(`invalid JSON: out/search-index.json (${err.message})`)
  }
}

// 3. Every first-level directory must contain index.html (trailingSlash: true)
for (const entry of fs.readdirSync(OUT_DIR, { withFileTypes: true })) {
  if (!entry.isDirectory()) continue
  const pageIndex = path.join(OUT_DIR, entry.name, 'index.html')
  if (!fs.existsSync(pageIndex) || !fs.statSync(pageIndex).isFile()) {
    problems.push(`missing page: out/${entry.name}/index.html (trailing-slash directory export)`)
  }
}

if (problems.length > 0) {
  console.error('verify-static-export: static export is incomplete:')
  for (const problem of problems) console.error(`  - ${problem}`)
  process.exit(1)
}

console.log('verify-static-export: ok — out/ contains index.html, sitemap.xml, robots.txt, valid search-index.json, and index.html in every first-level directory')
