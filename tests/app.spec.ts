import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import App from '../src/App.vue'

describe('主界面', () => {
  it('渲染标题、地图与默认典故', () => {
    const wrapper = mount(App)
    expect(wrapper.text()).toContain('抵达历史现场')
    expect(wrapper.find('[aria-label="中国成语历史地图"]').exists()).toBe(true)
    expect(wrapper.text()).toContain('围魏救赵')
  })

  it('输入关键词会过滤地图标记', async () => {
    const wrapper = mount(App)
    const input = wrapper.get('input[type="search"]')
    await input.setValue('诸葛亮')
    const markers = wrapper.findAll('.marker')
    expect(markers.length).toBeGreaterThan(1)
    expect(markers.every((marker) => marker.attributes('aria-label'))).toBe(true)
    expect(wrapper.text()).toContain('三顾茅庐')
  })
})
