import type { Idiom } from '../types/idiom'
import type { IdiomCatalogEntry } from '../composables/useIdiomCatalog'

const safeLocations = [
  ['北京',39.90,116.40],['西安',34.34,108.94],['成都',30.57,104.07],['武汉',30.59,114.31],
  ['南京',32.06,118.80],['广州',23.13,113.26],['昆明',25.04,102.71],['乌鲁木齐',43.82,87.62],
  ['拉萨',29.65,91.17],['哈尔滨',45.80,126.53],['郑州',34.75,113.62],['济南',36.67,117.02],
  ['杭州',30.27,120.15],['长沙',28.23,112.94],['兰州',36.06,103.83],['西宁',36.62,101.78],
  ['呼和浩特',40.84,111.75],['南宁',22.82,108.37],['福州',26.08,119.30],['贵阳',26.65,106.63],
  ['太原',37.87,112.55],['沈阳',41.80,123.43],['长春',43.82,125.32],['合肥',31.86,117.28],
] as const

function hash(word: string) {
  return [...word].reduce((sum, char) => (sum * 31 + char.charCodeAt(0)) >>> 0, 2166136261)
}

export function catalogToIdiom(entry: IdiomCatalogEntry): Idiom {
  const seed = hash(entry.word)
  const [city, baseLat, baseLng] = safeLocations[seed % safeLocations.length]
  const lat = baseLat + ((seed % 13) - 6) * .045
  const lng = baseLng + ((Math.floor(seed / 13) % 13) - 6) * .055
  return {
    id:`catalog-${seed}`, name:entry.word, pinyin:entry.pinyin, dynasty:'unknown', period:'年代待考',
    source:entry.derivation || '开放成语辞目索引', place:`中国境内散点 · ${city}`,
    modernPlace:`${city}（展示散点，非史实坐标）`, coordinates:{ x:50 + (seed % 31), y:35 + (seed % 43) },
    geo:{ lat, lng }, people:[],
    story:entry.derivation || '该词条暂未完成可靠的朝代、人物与发生地点考证，当前在中国境内以散点方式展示。',
    meaning:entry.explanation || '释义资料整理中。', quote:entry.derivation || '出处资料整理中。',
    tags:['辞目索引','地理待考'],
  }
}
