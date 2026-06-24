import { computed, ref, watch } from 'vue'
import { dynasties, idioms } from '../data/idioms'
import type { DynastyId, Idiom } from '../types/idiom'

export function useIdiomExplorer() {
  const activeDynasty = ref<DynastyId>('all')
  const query = ref('')
  const selected = ref<Idiom | null>(idioms[0])

  const filteredIdioms = computed(() => {
    const keyword = query.value.trim().toLowerCase()
    return idioms.filter((idiom) => {
      const dynastyMatch = activeDynasty.value === 'all' || idiom.dynasty === activeDynasty.value
      const searchText = [idiom.name, idiom.pinyin, idiom.place, idiom.modernPlace, idiom.source, ...idiom.people, ...idiom.tags].join(' ').toLowerCase()
      return dynastyMatch && (!keyword || searchText.includes(keyword))
    })
  })

  const activeDynastyLabel = computed(() => dynasties.find((item) => item.id === activeDynasty.value)?.name ?? '全部')

  watch(filteredIdioms, (results) => {
    if (!selected.value || !results.some((item) => item.id === selected.value?.id)) {
      selected.value = results[0] ?? null
    }
  })

  function setDynasty(id: DynastyId) {
    activeDynasty.value = id
    if (selected.value && !filteredIdioms.value.some((item) => item.id === selected.value?.id)) {
      selected.value = filteredIdioms.value[0] ?? null
    }
  }

  return { activeDynasty, query, selected, filteredIdioms, activeDynastyLabel, setDynasty }
}
