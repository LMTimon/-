<script setup lang="ts">
import { onBeforeUnmount, onMounted } from 'vue'
import type { Idiom } from '../types/idiom'
import sceneAtlas from '../assets/idiom-scenes-3d.png'

const props = defineProps<{ idiom: Idiom }>()
const emit = defineEmits<{ close: [] }>()

function atlasStyle() {
  if (props.idiom.sceneIndex === undefined) return {}
  const col = props.idiom.sceneIndex % 4, row = Math.floor(props.idiom.sceneIndex / 4)
  return { backgroundImage:`url(${sceneAtlas})`, backgroundSize:'400% 200%', backgroundPosition:`${col * 33.333}% ${row * 100}%` }
}
function onKey(event: KeyboardEvent) { if (event.key === 'Escape') emit('close') }
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
</script>

<template>
  <div class="focus-backdrop" role="dialog" aria-modal="true" :aria-label="`${idiom.name}典故画面`" @click.self="emit('close')">
    <article class="focus-panel">
      <button class="focus-close" aria-label="关闭放大画面" @click="emit('close')">×</button>
      <div class="focus-visual" :class="{ fallback: idiom.sceneIndex === undefined }" :style="atlasStyle()">
        <div class="focus-figure-shadow"></div><span>{{ idiom.people.join(' · ') }}</span>
      </div>
      <div class="focus-copy">
        <p>{{ idiom.period }} · {{ idiom.modernPlace }}</p><h2>{{ idiom.name }}</h2>
        <blockquote>“{{ idiom.quote }}”</blockquote><p class="focus-story">{{ idiom.story }}</p>
        <small>{{ idiom.source }}</small>
      </div>
    </article>
  </div>
</template>
