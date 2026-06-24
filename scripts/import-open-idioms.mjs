import { readFile, writeFile } from 'node:fs/promises'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
const sourcePath = require.resolve('chinese-idiom-chengyu/src/data/idiom.json')
const raw = JSON.parse(await readFile(sourcePath, 'utf8'))
const unique = new Map()

for (const item of raw) {
  const word = String(item.word ?? '').trim()
  if (!word || unique.has(word)) continue
  unique.set(word, {
    word,
    pinyin: String(item.pinyin ?? '').trim(),
    abbreviation: String(item.abbreviation ?? '').trim(),
    explanation: String(item.explanation ?? '').trim(),
    derivation: String(item.derivation ?? '').trim(),
  })
}

const entries = [...unique.values()].sort((a, b) => a.word.localeCompare(b.word, 'zh-CN'))
await writeFile(new URL('../src/data/idiom-index.json', import.meta.url), JSON.stringify(entries), 'utf8')
console.log(`已生成 ${entries.length} 条开放成语索引。`)
