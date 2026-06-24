import { nextTick } from 'vue'
import { describe, expect, it } from 'vitest'
import { useIdiomExplorer } from '../src/composables/useIdiomExplorer'

describe('成语探索器', () => {
  it('默认展示全部成语', () => {
    const explorer = useIdiomExplorer()
    expect(explorer.filteredIdioms.value.length).toBeGreaterThan(100)
    expect(explorer.activeDynasty.value).toBe('all')
  })

  it('可以按朝代筛选', () => {
    const explorer = useIdiomExplorer()
    explorer.setDynasty('tang')
    expect(explorer.filteredIdioms.value.every((item) => item.dynasty === 'tang')).toBe(true)
    expect(explorer.activeDynastyLabel.value).toBe('唐')
  })

  it('可以搜索人物、地点和拼音', () => {
    const explorer = useIdiomExplorer()
    explorer.query.value = '项羽'
    expect(explorer.filteredIdioms.value.map((item) => item.name)).toContain('破釜沉舟')
    explorer.query.value = 'nanjing'
    expect(explorer.filteredIdioms.value).toHaveLength(0)
    explorer.query.value = 'qīng méi'
    expect(explorer.filteredIdioms.value[0]?.name).toBe('青梅竹马')
  })

  it('搜索后自动同步右侧详情', async () => {
    const explorer = useIdiomExplorer()
    explorer.query.value = '诸葛亮'
    await nextTick()
    expect(explorer.selected.value?.name).toBe('三顾茅庐')
  })
})
