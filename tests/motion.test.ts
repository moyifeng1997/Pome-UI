import { expect, it } from 'vitest'
import { animate, inView, presetGroups, presets } from '@pome-ui/motion'

it('无目标或浏览器未提供动画能力时仍可清理', async () => {
  const element = document.createElement('span')
  for (const target of ['.not-found', element, [element], document.querySelectorAll('span')]) {
    const group = animate(target, 'spring')
    group.pause()
    group.play()
    group.cancel()
    await expect(group.finished).resolves.toBeUndefined()
    inView(target, 'rise')()
  }
})

it('校验动画名称和时序', () => {
  expect(new Set(presets).size).toBe(32)
  expect(Object.values(presetGroups).flat()).toEqual(presets)
  for (const group of Object.values(presetGroups)) expect(group).toHaveLength(8)
  expect(() => animate([], 'missing' as 'rise')).toThrow(RangeError)
  for (const key of ['duration', 'stagger', 'delay']) {
    for (const value of [-1, Infinity, NaN]) {
      expect(() => animate([], 'rise', {[key]:value})).toThrow(key)
    }
  }
})

it('解绑恢复原有样式，旧清理函数不会影响新绑定', async () => {
  const { tilt, magnetic } = await import('@pome-ui/motion')
  const host = document.createElement('div')
  const element = document.createElement('button')
  host.append(element)
  element.style.transform = 'rotate(15deg)'
  element.style.translate = '3px'
  const stopTilt = tilt(element)
  expect(element.style.transform).toContain('perspective')
  const stopMagnet = magnetic(element)
  expect(element.style.transform).toBe('rotate(15deg)')
  stopTilt()
  expect(element.style.translate).not.toBe('3px')
  stopMagnet()
  expect(element.style.translate).toBe('3px')
})

it('没有动画能力时形变和共享元素仍执行布局变更', async () => {
  const { morph, sharedElement } = await import('@pome-ui/motion')
  for (const transition of [morph, sharedElement]) {
    const card = document.createElement('div')
    const handle = transition(card, () => card.classList.toggle('expanded'))
    expect(card.classList.contains('expanded')).toBe(true)
    await expect(handle.finished).resolves.toBeUndefined()
  }
})
