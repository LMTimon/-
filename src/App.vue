<script setup lang="ts">
import { computed, ref } from 'vue'
import HistoryMap from './components/HistoryMap.vue'
import IdiomDetail from './components/IdiomDetail.vue'
import DynastyTimeline from './components/DynastyTimeline.vue'
import IdiomFocus from './components/IdiomFocus.vue'
import AlphabetIndex from './components/AlphabetIndex.vue'
import { dynasties, idioms } from './data/idioms'
import { useIdiomExplorer } from './composables/useIdiomExplorer'
import { CATALOG_TOTAL, useIdiomCatalog } from './composables/useIdiomCatalog'
import { catalogToIdiom } from './data/catalogToIdiom'

const { activeDynasty, query, selected, filteredIdioms, activeDynastyLabel, setDynasty } = useIdiomExplorer()
const expanded = ref(false)
const { matches: catalogMatches, exactMatch, loading: catalogLoading } = useIdiomCatalog(query)
const virtualIdiom = computed(() => exactMatch.value ? catalogToIdiom(exactMatch.value) : null)
const mapIdioms = computed(() => filteredIdioms.value.length ? filteredIdioms.value : virtualIdiom.value ? [virtualIdiom.value] : [])
const activeIdiom = computed(() => selected.value ?? virtualIdiom.value)
const locations = computed(() => new Set(mapIdioms.value.map((item) => item.modernPlace)).size)
function openIdiom(item = activeIdiom.value) { if (item) { selected.value = item; expanded.value = true } }
function selectFromAlphabet(word: string) {
  query.value = word
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<template>
  <div class="app-shell">
    <header class="site-header">
      <a class="brand" href="#" aria-label="字有来处首页"><span class="brand-seal">字</span><span><strong>字有来处</strong><small>中国成语历史地图</small></span></a>
      <div class="search-wrap">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/></svg>
        <input v-model="query" type="search" placeholder="搜索成语、人物或地点…" aria-label="搜索成语、人物或地点" />
        <kbd>⌘ K</kbd>
        <div v-if="query" class="catalog-results">
          <div class="catalog-meta"><span>{{ CATALOG_TOTAL.toLocaleString() }} 条开放辞目索引</span><span>{{ catalogLoading ? '载入中…' : '名称 · 拼音' }}</span></div>
          <button v-for="item in catalogMatches" :key="item.word" @click="query = item.word">
            <strong>{{ item.word }}</strong><small>{{ item.pinyin || item.abbreviation }}</small>
          </button>
          <p v-if="!catalogLoading && !catalogMatches.length">索引中没有匹配辞目</p>
        </div>
      </div>
      <div class="header-note">一词一世界<br><span>寻迹五千年</span></div>
    </header>

    <main>
      <section class="hero-copy">
        <div><p class="eyebrow">CHINESE IDIOM ATLAS · 2026</p><h1>循着一枚成语，<br><em>抵达历史现场。</em></h1></div>
        <div class="intro"><p>它们诞生于战场、庙堂与诗人的窗前。选择一个朝代，看看今天脱口而出的四个字，最初发生在哪里。</p><div class="stats"><span><b>{{ CATALOG_TOTAL.toLocaleString() }}</b> 条辞目</span><span><b>{{ idioms.length }}</b> 条地理考证</span><span><b>{{ locations }}</b> 处坐标</span></div></div>
      </section>

      <DynastyTimeline :dynasties="dynasties" :active="activeDynasty" @change="setDynasty" />

      <section class="explorer">
        <HistoryMap :idioms="mapIdioms" :total="mapIdioms.length" :selected-id="activeIdiom?.id" @select="selected = $event" @open="openIdiom" />
        <IdiomDetail :idiom="activeIdiom" @open="openIdiom()" />
      </section>

      <section class="index-strip">
        <div><span>当前图层</span><strong>{{ activeDynastyLabel }} · {{ filteredIdioms.length }} 则</strong></div>
        <div class="idiom-list">
          <button v-for="item in filteredIdioms" :key="item.id" :class="{ active: selected?.id === item.id }" @click="selected = item">
            {{ item.name }}<small>{{ item.place }}</small>
          </button>
          <span v-if="!filteredIdioms.length">没有找到相关成语</span>
        </div>
      </section>
      <AlphabetIndex @select="selectFromAlphabet" />
    </main>

    <footer><span>字有来处</span><p>史料为线 · 山河作笺 · 让古老的语言重新落回大地</p><span>甲辰志 · 数字人文实验</span></footer>
    <Transition name="focus"><IdiomFocus v-if="expanded && activeIdiom" :idiom="activeIdiom" @close="expanded = false" /></Transition>
  </div>
</template>
