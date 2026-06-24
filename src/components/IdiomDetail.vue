<script setup lang="ts">
import type { Idiom } from '../types/idiom'
import sceneAtlas from '../assets/idiom-scenes-3d.png'

defineProps<{ idiom: Idiom | null }>()
const emit = defineEmits<{ open: [] }>()

function atlasStyle(index: number) {
  const col = index % 4
  const row = Math.floor(index / 4)
  return { backgroundImage: `url(${sceneAtlas})`, backgroundSize: '400% 200%', backgroundPosition: `${col * 33.333}% ${row * 100}%` }
}

function tidy(text: string) {
  return text.trim().replace(/^[“”‘’'"\s]+|[“”‘’'"\s]+$/g, '')
}

function compact(text: string) {
  return tidy(text).replace(/[\s，。；：、！？,.!?:;“”‘’'"《》·]/g, '')
}

function sourceTitle(source: string) {
  const text = tidy(source)
  const titleEnd = text.indexOf('》')
  if (titleEnd >= 0) return text.slice(0, titleEnd + 1)
  const sentenceEnd = text.search(/[。；]/)
  return sentenceEnd > 0 ? text.slice(0, sentenceEnd) : text
}

function originalExcerpt(idiom: Idiom) {
  let text = tidy(idiom.quote)
  const titleEnd = text.indexOf('》')
  if (titleEnd >= 0 && titleEnd < text.length - 1) text = tidy(text.slice(titleEnd + 1))
  return text || '原典摘句暂待补录。'
}

function storyCopy(idiom: Idiom) {
  const story = compact(idiom.story)
  const quote = compact(idiom.quote)
  const source = compact(idiom.source)
  if (story && story !== quote && story !== source) return idiom.story

  const title = sourceTitle(idiom.source)
  const meaning = tidy(idiom.meaning).replace(/[。；]$/, '')
  return `“${idiom.name}”见于${title}。后人从这段记载中凝练出固定说法，用来表达“${meaning}”。`
}
</script>

<template>
  <aside class="detail-card" aria-live="polite">
    <template v-if="idiom">
      <button v-if="idiom.sceneIndex !== undefined" class="detail-scene" :style="atlasStyle(idiom.sceneIndex)" aria-label="放大典故画面" @click="emit('open')"><span>典故画卷 · {{ idiom.people[0] }} · 点击放大</span></button>
      <button v-else class="detail-scene scene-fallback" aria-label="放大典故画面" @click="emit('open')"><span>{{ idiom.people[0] || '历史现场' }} · {{ idiom.place }} · 点击放大</span><b>{{ idiom.name }}</b></button>
      <div class="detail-kicker"><span>{{ idiom.period }}</span><span>{{ idiom.place }}</span></div>
      <div class="title-row"><h2>{{ idiom.name }}</h2><span class="index-mark">典</span></div>
      <p class="pinyin">{{ idiom.pinyin }}</p>
      <blockquote class="original-quote"><small>原典摘句</small><span>“{{ originalExcerpt(idiom) }}”</span></blockquote>
      <div class="detail-section story-section"><h3>词源脉络</h3><p>{{ storyCopy(idiom) }}</p></div>
      <div class="detail-section"><h3>今义</h3><p>{{ idiom.meaning }}</p></div>
      <dl>
        <div><dt>文献</dt><dd>{{ sourceTitle(idiom.source) }}</dd></div>
        <div><dt>今地</dt><dd>{{ idiom.modernPlace }}</dd></div>
        <div><dt>人物</dt><dd>{{ idiom.people.join('、') }}</dd></div>
      </dl>
      <div class="tags"><span v-for="tag in idiom.tags" :key="tag"># {{ tag }}</span></div>
    </template>
    <div v-else class="detail-empty"><span>空</span><p>没有匹配的成语线索</p></div>
  </aside>
</template>
