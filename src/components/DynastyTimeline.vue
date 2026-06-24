<script setup lang="ts">
import type { Dynasty, DynastyId } from '../types/idiom'

defineProps<{ dynasties: Dynasty[]; active: DynastyId }>()
const emit = defineEmits<{ change: [id: DynastyId] }>()
</script>

<template>
  <nav class="timeline" aria-label="按历史时期筛选">
    <button v-for="item in dynasties" :key="item.id" :class="{ active: item.id === active }" @click="emit('change', item.id)">
      <span class="timeline-dot"></span><strong>{{ item.name }}</strong><small>{{ item.years }}</small>
    </button>
  </nav>
</template>
