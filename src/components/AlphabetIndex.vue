<script setup lang="ts">
import { computed, ref } from 'vue'
import type { IdiomCatalogEntry } from '../composables/useIdiomCatalog'

const emit = defineEmits<{ select: [word: string] }>()
const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')
const selectedLetter = ref('')
const entries = ref<IdiomCatalogEntry[]>([])
const loading = ref(false)

const results = computed(() => {
  if (!selectedLetter.value) return []
  const initial = selectedLetter.value.toLowerCase()
  return entries.value.filter((item) => item.abbreviation.startsWith(initial))
})

async function selectLetter(letter: string) {
  selectedLetter.value = letter
  if (entries.value.length || loading.value) return
  loading.value = true
  const module = await import('../data/idiom-index.json')
  entries.value = module.default as IdiomCatalogEntry[]
  loading.value = false
}
</script>

<template>
  <section class="alphabet-index" aria-labelledby="alphabet-title">
    <div class="alphabet-heading">
      <div><p>PINYIN INDEX · 30,895 ENTRIES</p><h2 id="alphabet-title">按拼音，寻一字之源</h2></div>
      <span>选择首字拼音字母，浏览该字母下全部成语</span>
    </div>
    <nav class="alphabet-nav" aria-label="拼音首字母索引">
      <button v-for="letter in letters" :key="letter" :class="{ active:selectedLetter === letter }" @click="selectLetter(letter)">{{ letter }}</button>
    </nav>
    <div v-if="selectedLetter" class="alphabet-results" aria-live="polite">
      <div class="alphabet-summary"><strong>{{ selectedLetter }}</strong><span>{{ loading ? '正在展开辞目…' : `共 ${results.length.toLocaleString()} 条` }}</span></div>
      <div v-if="!loading" class="alphabet-grid">
        <button v-for="item in results" :key="item.word" @click="emit('select',item.word)">
          <strong>{{ item.word }}</strong><small>{{ item.pinyin }}</small>
        </button>
      </div>
    </div>
    <div v-else class="alphabet-idle"><span>A</span><span>—</span><span>Z</span><p>二十六扇门，通向三万则词语</p></div>
  </section>
</template>
