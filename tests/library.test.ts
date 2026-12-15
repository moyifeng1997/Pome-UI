import { expect, test } from 'vitest'
import { mount } from '@vue/test-utils'
import { PButton, PCalendar, PSlider, PSegmented, PAvatar, PSwitch } from '@pome-ui/vue'
import * as library from '@pome-ui/vue'
import { catalog } from '../site/src/catalog'

test('每个组件都有对应的示例与源码', () => {
  expect(catalog.map(entry => 'P'+entry.name).sort()).toEqual(Object.keys(library).sort())
  for (const entry of catalog) {
    expect(entry.demo).toBeDefined()
    expect(entry.source).toContain('<P'+entry.name)
  }
})

test('组件 lang 支持动态切换英文与中文，保留用户自定义的标签', async () => {
  const calendar = mount(PCalendar, { props: { lang: 'en-US', modelValue: new Date(2024, 1, 29) } })
  expect(calendar.get('strong').text()).toBe('February 2024')
  expect(calendar.get('[aria-label="February 29, 2024"]').attributes('aria-pressed')).toBe('true')
  await calendar.setProps({ lang: 'zh-CN' })
  expect(calendar.get('strong').text()).toBe('2024年2月')
  const pager = mount(library.PPagination, { props: { total: 21, lang: 'en', label: '客户列表' } })
  expect(pager.attributes('aria-label')).toBe('客户列表')
  await pager.get('[aria-label="Next page"]').trigger('click')
  expect(pager.emitted('update:modelValue')).toEqual([[2]])
})

test('闰月与跨年切换不改变选择，点击日期更新本地时间', async () => {
  const calendar = mount(PCalendar, {props: {modelValue: new Date(2023,11,31)}})
  for (let i=0;i<2;i++) await calendar.get('[aria-label="下个月"]').trigger('click')
  expect(calendar.get('strong').text()).toBe('2024年2月')
  expect(calendar.findAll('.p-days button')).toHaveLength(29)
  expect(calendar.emitted('update:modelValue')).toBeUndefined()
  await calendar.get('[aria-label="2024年2月29日"]').trigger('click')
  expect(calendar.emitted('update:modelValue')).toEqual([[new Date(2024,1,29)]])
})

test('滑块返回数字，分段选择器返回文字', async () => {
  const slider = mount(PSlider, {props:{label:'声音'}})
  await slider.get('input').setValue('58')
  expect(slider.emitted('update:modelValue')?.[0]).toEqual([58])
  const choices = mount(PSegmented, {props:{label:'时间',modelValue:'周',options:['周','月']}})
  await choices.findAll('input')[1].setValue(true)
  expect(choices.emitted('update:modelValue')?.[0]).toEqual(['月'])
})

test('开关发出布尔值，加载时按钮不可用', async () => {
  const toggle = mount(PSwitch, {props:{label:'模式'}})
  await toggle.get('button').trigger('click')
  expect(toggle.emitted('update:modelValue')?.[0]).toEqual([true])
  const button = mount(PButton, {props:{loading:true}})
  expect(button.attributes('disabled')).toBeDefined()
})

test('图片出错时显示头像缩写', async () => {
  const avatar = mount(PAvatar,{props:{name:'Pome',src:'/missing.png'}})
  await avatar.get('img').trigger('error')
  expect(avatar.text()).toBe('PO')
})

test('列跨度支持局部覆盖、隐藏和偏移上限', () => {
  const column = mount(library.PCol, {props: {
    span: 0, sm: {span: 8, offset: 4}, md: 12, lg: {offset: 0}, xl: 30,
  }})
  const css = (column.element as HTMLElement).style
  expect(css.getPropertyValue('--p-xs-display')).toBe('none')
  expect(css.getPropertyValue('--p-sm-display')).toBe('block')
  expect(css.getPropertyValue('--p-md-span')).toBe('12')
  expect(css.getPropertyValue('--p-md-offset')).toBe('4')
  expect(css.getPropertyValue('--p-lg-offset')).toBe('0')
  expect(css.getPropertyValue('--p-xl-span')).toBe('24')
})

test('网格支持 CSS 长度、零间距和固定列数', async () => {
  const grid = mount(library.PGrid, {props:{minWidth:'13rem', gap:0, rowGap:12}})
  const css = (grid.element as HTMLElement).style
  expect(css.gridTemplateColumns).toContain('13rem')
  expect(css.columnGap).toBe('0px')
  expect(css.rowGap).toBe('12px')
  await grid.setProps({columns:3})
  expect(css.gridTemplateColumns).toBe('repeat(3, minmax(0, 1fr))')
})

test('布局示例和参数文档完整', async () => {
  const { api } = await import('../site/src/api')
  for (const item of catalog) expect(api[item.name]?.length).toBeGreaterThan(0)
  const split = mount(library.PSplit, {slots:{sidebar:'导航', default:'文章'}})
  expect(split.get('.p-split-side').text()).toBe('导航')
  expect(split.get('.p-split-body').text()).toBe('文章')
})

test('排序不修改源数组，支持数字、自然序和自定义比较器', async () => {
  const { tableRows } = await import('../packages/core/table')
  const rows = [{ n: -2.1, title:'图12' }, { n: null, title:'图2' }, { n: -2.05, title:'图3' }]
  const columns = [{ key:'n', title:'数值', sortable:true }, { key:'title', title:'标题', sortable:true }]
  expect(tableRows(rows, columns, '', {key:'n',order:'desc'}).map(r => r.n)).toEqual([-2.05,-2.1,null])
  expect(tableRows(rows, columns, '图', {key:'title',order:'asc'}).map(r => r.title)).toEqual(['图2','图3','图12'])
  const custom = [{ ...columns[0], compare: (a: typeof rows[number], b: typeof rows[number]) => a.title.length - b.title.length }]
  expect(tableRows(rows, custom, '', {key:'n',order:'asc'})[0].title).toBe('图2')
  expect(rows.map(r => r.title)).toEqual(['图12','图2','图3'])
})

test('加载时显示骨架屏，结束后显示空状态，重新填充可正常选中', async () => {
  const table = mount(library.PTable<{id: number}>, { props:{
    label:'编号表', rowKey:'id', rows:[{id:0}], columns:[{key:'id',title:'编号'}],
    loading:true, selectable:true, pageSize:3,
  }})
  expect(table.findAll('.p-skeleton').length).toBeGreaterThan(0)
  expect(table.get('thead input').attributes('disabled')).toBeDefined()
  await table.setProps({loading:false,rows:[]})
  expect(table.text()).toContain('暂无数据')
  await table.setProps({rows:[{id:0}]})
  await table.get('tbody input').setValue(true)
  expect(table.emitted('update:selected')).toEqual([[[0]]])
})

test('分页省略远处页码，总数减少时修正页码', async () => {
  const pager = mount(library.PPagination, { props:{total:1000000, modelValue:500} })
  expect(pager.findAll('button')).toHaveLength(7)
  expect(pager.get('[aria-current]').text()).toBe('500')
  await pager.setProps({total:12})
  expect(pager.emitted('update:modelValue')).toEqual([[2]])
  expect(pager.get('[aria-current]').text()).toBe('2')
})

test('统计值保留精度并按地区分组', () => {
  const stat = mount(library.PStatistic, {props:{label:'合计', value:1234.5, precision:2, locale:'en-US'}})
  expect(stat.get('strong').text()).toBe('1,234.50')
})

test('原生示例与 Vue 组件目录一一对应', async () => {
  const { markup } = await import('../site/src/native')
  expect(Object.keys(markup).sort()).toEqual(catalog.map(c => c.name).sort())
  for (const item of catalog) {
    const tag = item.name.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase()
    expect(markup[item.name]).toContain('<pome-' + tag)
  }
})
