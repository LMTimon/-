import { computed, ref, watch, type Ref } from 'vue'

export interface IdiomCatalogEntry {
  word: string
  pinyin: string
  abbreviation: string
  explanation: string
  derivation: string
}

export const CATALOG_TOTAL = 30895

export function useIdiomCatalog(query: Ref<string>) {
  const entries = ref<IdiomCatalogEntry[]>([])
  const loading = ref(false)
  let loaded = false

  async function ensureLoaded() {
    if (loaded || loading.value) return
    loading.value = true
    const module = await import('../data/idiom-index.json')
    entries.value = module.default as IdiomCatalogEntry[]
    loaded = true
    loading.value = false
  }

  watch(query, (value) => { if (value.trim()) void ensureLoaded() })

  const matches = computed(() => {
    const keyword = query.value.trim().toLowerCase()
    if (!keyword) return []
    return entries.value.filter((item) =>
      item.word.includes(keyword) || item.pinyin.toLowerCase().includes(keyword) || item.abbreviation.includes(keyword),
    ).slice(0, 10)
  })

  const exactMatch = computed(() => {
    const keyword = query.value.trim()
    return keyword ? entries.value.find((item) => item.word === keyword) ?? null : null
  })

  return { matches, exactMatch, loading }
}
