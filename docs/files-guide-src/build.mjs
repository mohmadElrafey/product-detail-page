/**
 * Builds docs/files-guide.html — a searchable guide that explains every project file
 * and then walks through its code part by part.
 *
 * Usage (from the project root):   node docs/files-guide-src/build.mjs
 *
 * The code shown in the page is read from the real files every time this runs, so
 * re-run it after changing the code. Explanations live in the data-*.mjs files next
 * to this script: each part starts at the first line (after the previous part) that
 * contains its marker text. A marker that no longer matches stops the build with a
 * clear error, so explanations can never silently drift away from the code.
 */
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

import root from './data-root.mjs'
import core from './data-core.mjs'
import components from './data-components.mjs'
import product from './data-product.mjs'
import features from './data-features.mjs'

const HERE = dirname(fileURLToPath(import.meta.url))
const PROJECT = resolve(HERE, '../..')
const OUT = join(PROJECT, 'docs', 'files-guide.html')

const ORDER = [
  'product-detail-page/',
  'src/',
  'src/config/',
  'src/lib/',
  'src/hooks/',
  'src/components/layout/',
  'src/components/ui/',
  'src/pages/',
  'src/features/product/',
  'src/features/cart/',
  'src/features/reviews/',
  'src/features/recommendations/',
  'src/test/',
  'e2e/',
  'public/',
  'docs/',
  'dist/',
  'test-results/',
  '.vercel/',
  'فولدرات مش متشرحة فايل فايل',
]

const byTitle = new Map([...root, ...core, ...components, ...product, ...features].map((g) => [g.title, g]))
const GROUPS = ORDER.map((title) => {
  const group = byTitle.get(title)
  if (!group) throw new Error(`Missing group "${title}" in the data files`)
  return group
})

/* ------------------------------------------------------------------ */
/* Secrets: values from .env never appear in the page.                 */
/* ------------------------------------------------------------------ */
const envValues = []
for (const file of ['.env', '.env.local']) {
  const path = join(PROJECT, file)
  if (!existsSync(path)) continue
  for (const line of readFileSync(path, 'utf8').split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.+?)\s*$/)
    if (!match) continue
    const value = match[2].replace(/^["']|["']$/g, '')
    // Short values and local addresses (e.g. http://localhost) are not secrets and appear in docs/comments.
    if (value.length < 6 || /localhost|127\.0\.0\.1/.test(value)) continue
    envValues.push([value, `<${match[1]}>`])
    try {
      envValues.push([new URL(value).origin, `<${match[1]} origin>`])
    } catch {
      /* not a URL */
    }
  }
}
envValues.sort((a, b) => b[0].length - a[0].length)

function maskSecrets(text, mode) {
  if (mode === 'env') return text.replace(/^(\s*[A-Z0-9_]+\s*=).*$/gm, '$1••••••••')
  let out = text
  for (const [value, label] of envValues) out = out.split(value).join(label)
  return out
}

/* ------------------------------------------------------------------ */
/* Tiny syntax highlighter (VS Code Dark+ colours).                    */
/* ------------------------------------------------------------------ */
const CONTROL = new Set(
  'import export from default return if else for while do switch case break continue try catch finally throw await yield'.split(' '),
)
const KEYWORDS = new Set(
  'function const let var new class extends interface type enum implements as satisfies typeof keyof in of instanceof void delete async readonly private public protected static declare namespace null undefined true false this super with get set'.split(
    ' ',
  ),
)

const escapeHtml = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])

function langOf(path) {
  const name = path.split('/').pop()
  if (/\.(tsx?|jsx?|mjs)$/.test(name)) return 'ts'
  if (/\.json$/.test(name)) return 'json'
  if (/\.css$/.test(name)) return 'css'
  if (/\.html$/.test(name)) return 'html'
  if (/\.md$/.test(name)) return 'md'
  return 'hash' // .gitignore, .env, yarn.lock, README.txt …
}

function tokenize(text, lang) {
  const tokens = []
  const push = (cls, value) => tokens.push([cls, value])
  let re
  if (lang === 'ts') {
    re = /(\/\*[\s\S]*?\*\/|\/\/[^\n]*)|(`(?:\\[\s\S]|[^\\`])*`|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|(\b\d[\d_]*(?:\.\d+)?\b)|(<\/?[A-Za-z][\w.-]*)|([A-Za-z_$][\w$]*)|(\s+)|([\s\S])/g
  } else if (lang === 'json') {
    re = /(\/\*[\s\S]*?\*\/|\/\/[^\n]*)|("(?:\\.|[^"\\\n])*")|(-?\b\d+(?:\.\d+)?\b)|()(\b(?:true|false|null)\b)|(\s+)|([\s\S])/g
  } else if (lang === 'css') {
    re = /(\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|(#[0-9a-fA-F]{3,8}\b|\b\d[\d.]*(?:px|rem|em|ms|s|%|dppx|fr|deg)?\b)|(@[\w-]+)|(--[\w-]+|[A-Za-z_][\w-]*)|(\s+)|([\s\S])/g
  } else if (lang === 'html') {
    re = /(<!--[\s\S]*?-->)|("(?:[^"\n])*")|()(<\/?[A-Za-z!][\w-]*|\/?>)|([A-Za-z_][\w:-]*)|(\s+)|([\s\S])/g
  } else if (lang === 'md') {
    re = /(^#{1,6} [^\n]*)|(`[^`\n]+`)|()(^\s*(?:[-*>]|\d+\.)\s|\|)|()(\s+)|([\s\S])/gm
  } else {
    re = /(#[^\n]*)|("(?:\\.|[^"\\\n])*")|(\b\d+\b)|()()(\s+)|([\s\S])/g
  }

  let m
  while ((m = re.exec(text))) {
    const [all, comment, string, number, tag, word, space] = m
    if (comment) push(lang === 'md' ? 'kw' : 'com', all)
    else if (string) {
      const isKey = lang === 'json' && /^\s*:/.test(text.slice(re.lastIndex))
      push(isKey ? 'v' : 'str', all)
    } else if (number) push('num', all)
    else if (tag) push(lang === 'md' ? 'p' : 'tag', all)
    else if (word) {
      if (lang === 'ts') {
        const rest = text.slice(re.lastIndex)
        if (CONTROL.has(word)) push('ctl', word)
        else if (KEYWORDS.has(word)) push('kw', word)
        else if (/^\s*\(/.test(rest) || /^\s*=\s*(async\s*)?\(/.test(rest)) push('fn', word)
        else if (/^[A-Z]/.test(word)) push('type', word)
        else push('v', word)
      } else if (lang === 'json') push('kw', word)
      else if (lang === 'css') push(/^\s*:/.test(text.slice(re.lastIndex)) || word.startsWith('--') ? 'v' : 'p', word)
      else if (lang === 'html') push(/^=/.test(text.slice(re.lastIndex)) ? 'v' : 'p', word)
      else push('p', word)
    } else if (space) push('', all)
    else push(lang === 'css' && all === '@' ? 'kw' : 'p', all)
  }
  return tokens
}

/** Highlighted HTML, one string per source line (spans are closed/reopened at line breaks). */
function highlightLines(text, lang) {
  const lines = ['']
  for (const [cls, value] of tokenize(text, lang)) {
    value.split('\n').forEach((piece, index) => {
      if (index > 0) lines.push('')
      if (!piece) return
      const html = escapeHtml(piece)
      lines[lines.length - 1] += cls ? `<span class="${cls}">${html}</span>` : html
    })
  }
  return lines
}

/* ------------------------------------------------------------------ */
/* Parts: split a file at its markers.                                  */
/* ------------------------------------------------------------------ */
const isCommentLine = (line) => /^\s*(\/\/|\/\*|\*)/.test(line)

function splitParts(file, rawLines) {
  const lang = langOf(file.p)
  let previous = -1
  let previousStart = -1
  const starts = file.parts.map(([marker], index) => {
    if (marker === null) {
      if (index !== 0) throw new Error(`${file.p}: only the first part may use a null marker`)
      previous = previousStart = 0
      return 0
    }
    // A marker is text the line must contain, or a RegExp the line must match.
    const matches = (line) => (typeof marker === 'string' ? line.includes(marker) : marker.test(line))
    const found = rawLines.findIndex((line, i) => i > previous && matches(line))
    if (found === -1) {
      throw new Error(`${file.p}: marker not found after line ${previous + 1}: ${String(marker)}`)
    }
    // A comment right above the code belongs to the same part as the code it describes.
    let start = found
    if (lang === 'ts' || lang === 'css') {
      while (start - 1 > previousStart && isCommentLine(rawLines[start - 1])) start--
    }
    previous = found
    previousStart = start
    return start
  })
  if (starts[0] !== 0) starts[0] = 0 // anything above the first marker belongs to the first part

  return file.parts.map(([, title, html, opts = {}], index) => {
    let from = starts[index]
    let to = (index + 1 < starts.length ? starts[index + 1] : rawLines.length) - 1
    while (from < to && rawLines[from].trim() === '') from++
    while (to > from && rawLines[to].trim() === '') to--
    return { from, to, title, html, max: opts.max }
  })
}

/* ------------------------------------------------------------------ */
/* Rendering.                                                           */
/* ------------------------------------------------------------------ */
const TAGS = {
  entry: 'نقطة بداية',
  config: 'إعدادات',
  component: 'Component',
  hook: 'Hook',
  store: 'State / Store',
  logic: 'منطق',
  types: 'أنواع TypeScript',
  test: 'اختبار',
  data: 'بيانات ثابتة',
  style: 'CSS',
  docs: 'توثيق',
  generated: 'بيتولد أوتوماتيك',
  secret: 'سري — ما يترفعش',
}

const slug = (s) => 'f-' + s.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').toLowerCase()
const baseName = (p) => p.replace(/\/$/, '').split('/').pop() + (p.endsWith('/') ? '/' : '')

function renderCodeWindow(file, lines, part) {
  const shownTo = part.max ? Math.min(part.to, part.from + part.max - 1) : part.to
  const rows = []
  for (let i = part.from; i <= shownTo; i++) rows.push(`<span class="ln">${i + 1}</span>${lines[i] || ' '}`)
  const hidden = part.to - shownTo
  const more = hidden > 0 ? `<div class="more">⋯ اتخبى ${hidden} سطر من الجزء ده علشان الطول (سطور ${shownTo + 2}–${part.to + 1} في الملف)</div>` : ''
  const range = part.from === part.to ? `سطر ${part.from + 1}` : `سطور ${part.from + 1}–${part.to + 1}`
  return `
    <figure class="win">
      <figcaption><span class="dots"><i></i><i></i><i></i></span><span class="win-file">${escapeHtml(baseName(file.p))}</span><span class="win-range">${range}</span></figcaption>
      <pre dir="ltr"><code>${rows.join('\n')}</code></pre>${more}
    </figure>`
}

let partCount = 0
const searchIndex = []

function renderFile(file) {
  const id = slug(file.p)
  searchIndex.push({ p: file.p, n: baseName(file.p), id })
  const tags = (file.t || []).map((t) => `<span class="tag ${t}">${TAGS[t]}</span>`).join('')

  let partsHtml = ''
  if (file.parts && file.parts.length) {
    const path = resolve(PROJECT, file.p)
    if (!existsSync(path)) throw new Error(`File not found: ${file.p}`)
    const text = maskSecrets(readFileSync(path, 'utf8').replace(/\r\n/g, '\n'), file.mask)
    const rawLines = text.split('\n')
    const lines = highlightLines(text, langOf(file.p))
    const parts = splitParts(file, rawLines)
    partCount += parts.length
    // `--check` prints where every part starts, to review markers after editing the code or the data.
    if (process.argv.includes('--check')) {
      console.log(`\n${file.p}`)
      for (const part of parts) {
        console.log(`  ${String(part.from + 1).padStart(4)}  ${part.title.padEnd(34)} | ${rawLines[part.from].trim().slice(0, 70)}`)
      }
    }
    partsHtml = `
      <details class="parts" open>
        <summary>شرح الكود جزء جزء <span class="muted">(${parts.length} ${parts.length === 1 ? 'جزء' : parts.length <= 10 ? 'أجزاء' : 'جزء'})</span></summary>
        ${parts
          .map(
            (part, i) => `
          <section class="part">
            <h4><span class="num">${i + 1}</span>${part.title}</h4>
            ${renderCodeWindow(file, lines, part)}
            <div class="explain">${part.html}</div>
          </section>`,
          )
          .join('')}
      </details>`
  } else if (file.nocode) {
    partsHtml = `<p class="nocode">${file.nocode}</p>`
  }

  return `
    <article class="file" id="${id}">
      <div class="file-head">
        <span class="file-name mono">${escapeHtml(baseName(file.p))}</span>
        <button type="button" class="file-path" title="اضغط لنسخ المسار" data-copy="${escapeHtml(file.p)}">${escapeHtml(file.p)}</button>
        <span class="tags">${tags}</span>
      </div>
      <div class="file-body">
        <div class="summary"><span class="label">الملف ده بيعمل إيه؟</span>${file.d}</div>
        ${partsHtml}
      </div>
    </article>`
}

const groupsHtml = GROUPS.map(
  (group, gi) => `
  <section class="group" id="g-${gi}">
    <div class="group-head">
      <h2><span class="mono">${escapeHtml(group.title)}</span></h2>
      <p>${group.intro}</p>
    </div>
    ${group.files.map(renderFile).join('')}
  </section>`,
).join('')

const tocHtml = GROUPS.map(
  (group, gi) =>
    `<li><a href="#g-${gi}"><span class="mono">${escapeHtml(group.title)}</span><span class="count">${group.files.length}</span></a></li>`,
).join('')

/* Coverage check: every file on disk should have an entry. */
const listed = new Set(GROUPS.flatMap((g) => g.files.map((f) => f.p)))
const onDisk = []
;(function walk(dir) {
  for (const name of readdirSync(dir)) {
    if (name === 'node_modules' || name === '.git') continue
    const full = join(dir, name)
    if (statSync(full).isDirectory()) walk(full)
    else onDisk.push(relative(PROJECT, full).split('\\').join('/'))
  }
})(PROJECT)
const missing = onDisk.filter((p) => !listed.has(p) && p !== 'docs/files-guide.html')
if (missing.length) console.warn(`⚠ Files without an explanation:\n  ${missing.join('\n  ')}`)

const fileCount = searchIndex.filter((f) => !f.p.endsWith('/')).length
const legendHtml = Object.entries(TAGS)
  .map(([k, v]) => `<span class="tag ${k}">${v}</span>`)
  .join('')
const builtAt = new Date().toISOString().slice(0, 10)

const values = {
  GROUPS: groupsHtml,
  TOC: tocHtml,
  LEGEND: legendHtml,
  STATS: `الدليل فيه <b>${fileCount}</b> فايل، ومعاهم <b>${partCount}</b> جزء كود متشرح. آخر تحديث: ${builtAt}.`,
  INDEX: JSON.stringify(searchIndex).replace(/</g, '\\u003c'),
}
// One pass over the template only, so placeholders that appear inside the shown code are left alone.
const template = readFileSync(join(HERE, 'template.html'), 'utf8')
const html = template.replace(/\{\{(\w+)\}\}/g, (match, key) => (key in values ? values[key] : match))

writeFileSync(OUT, html)
console.log(`✔ ${relative(PROJECT, OUT)} — ${fileCount} files, ${partCount} code parts, ${(html.length / 1024).toFixed(0)} KB`)
