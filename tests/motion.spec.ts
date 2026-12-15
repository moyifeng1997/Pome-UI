import { expect, test } from '@playwright/test'

declare const PomeMotion: typeof import('@pome-ui/motion')

test('动画设置驱动预览、复制示例和下载入口', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('link', { name: '动画库' }).click()
  await expect(page.locator('.effects button')).toHaveCount(8)
  await page.getByRole('slider', { name: '动画时长' }).press('End')
  await page.getByRole('slider', { name: '逐项间隔' }).press('ArrowRight')
  await page.getByRole('button', { name: '翻转' }).click()
  await page.getByRole('button', { name: '暂停' }).click()
  const tiles = page.locator('.dock .tile')
  await expect.poll(() => tiles.evaluateAll(nodes => nodes.map(node =>
    node.getAnimations()[0]?.playState))).toEqual(Array(5).fill('paused'))
  expect(await tiles.evaluateAll(nodes => nodes.map(node =>
    node.getAnimations()[0].effect?.getTiming().delay))).toEqual([0,110,220,330,440])
  await page.getByRole('button', { name: '继续' }).click()
  await page.getByRole('button', { name: '重播' }).click()
  for (const [mode, path] of [['原生 JS','motion'],['React','react'],['Vue','vue']]) {
    await page.getByRole('radiogroup', { name:'示例环境' }).getByText(mode).click()
    await expect(page.locator('.snippet code').first()).toContainText("'flipIn', { duration: 2000, stagger: 110 }")
    await expect(page.getByText('独立示例')).toHaveAttribute('href', './' + path + '.html')
  }
  for (const name of ['pome-motion.js', 'pome-ui-motion-0.4.1.tgz']) {
    const download = page.waitForEvent('download')
    await page.locator('a[download][href="./' + name + '"]').click()
    expect((await download).suggestedFilename()).toBe(name)
    expect(await (await download).failure()).toBeNull()
  }
})

test('独立动画脚本支持替换、取消、自定义帧与滚动触发', async ({page}) => {
  const errors: string[] = []
  const scripts: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  page.on('request', req => { if (req.resourceType() === 'script') scripts.push(new URL(req.url()).pathname) })
  await page.goto('/motion.html')
  expect(scripts).toEqual(['/pome-motion.js'])
  const result = await page.evaluate(async () => {
    const node = document.querySelector('li')!
    node.style.transform = 'rotate(2deg)'
    for (const preset of PomeMotion.presets) {
      const group = PomeMotion.animate(node, preset)
      const frames = (node.getAnimations()[0].effect as KeyframeEffect).getKeyframes()
      if (frames.length < 2) throw new Error(preset)
      group.finish()
      await group.finished
    }
    const old = PomeMotion.animate(node, 'spring', {duration: 10000})
    old.pause()
    const next = PomeMotion.animate(node, {opacity:[0,1]}, {duration: 20000})
    old.play()
    await old.finished
    const count = node.getAnimations().length
    next.cancel()
    await next.finished
    const remaining = node.getAnimations().length
    return { count, remaining, transform: node.style.transform }
  })
  expect(result).toEqual({ count:1, remaining:0, transform:'rotate(2deg)' })
  await page.evaluate(() => {
    const row = document.querySelector('li')!
    window.addEventListener('dispose', PomeMotion.inView(row, 'rise', { duration: 15000 }), { once:true })
  })
  const first = page.locator('li').first()
  await expect.poll(() => first.evaluate(node => node.getAnimations()[0]?.effect?.getTiming().duration)).toBe(15000)
  await page.evaluate(() => window.dispatchEvent(new Event('dispose')))
  await expect.poll(() => first.evaluate(node => node.getAnimations().length)).toBe(0)
  expect(errors).toEqual([])
})

test('减弱动态效果立即停止播放，移动端保持可读', async ({ page }) => {
  await page.setViewportSize({width: 375, height: 812})
  await page.goto('/#/motion')
  await page.getByRole('slider', { name: '动画时长' }).press('End')
  await page.getByRole('button', { name: '暂停' }).click()
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(page.getByText('已按系统设置减弱动态效果')).toBeVisible()
  await page.getByRole('radiogroup', { name:'动画分类' }).getByText('强调').click()
  await page.getByRole('button', { name: '摇动' }).click()
  expect(await page.locator('.dock').evaluate(node => node.getAnimations({subtree:true}).length)).toBe(0)
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375)
  await page.goto('/motion.html')
  expect(await page.locator('li').first().evaluate(node => node.getAnimations().length)).toBe(0)
})

for (const framework of ['react', 'vue']) {
  test(framework + ' 使用动画模块播放表格入场', async ({ page }) => {
    await page.goto('/' + framework + '.html')
    await page.getByRole('button', { name:'重播表格动画' }).click()
    const table = page.locator('pome-table')
    expect(await table.evaluate(node => node.getAnimations()[0]?.effect?.getTiming().duration)).toBe(550)
    await expect.poll(() => table.evaluate(node => node.getAnimations().length)).toBe(0)
  })
}

test('动画分类切换后自动播放，退场后恢复预览', async ({page}) => {
  await page.goto('/#/motion')
  const tabs = page.getByRole('radiogroup', { name: '动画分类' })
  const source = page.locator('.snippet code').first()
  await page.getByRole('slider', { name: '动画时长' }).press('Home')
  await page.getByRole('slider', { name: '逐项间隔' }).press('Home')
  for (const [category, label, name] of [
    ['强调', '弹跳', 'bounce'], ['特效', '光圈', 'irisIn'],
    ['入场', '下落', 'dropIn'], ['退场', '翻出', 'flipOut'],
  ]) {
    await tabs.getByText(category).click()
    await expect(page.locator('.effects button')).toHaveCount(8)
    await page.getByRole('button', { name:label, exact:true }).click()
    await expect(source).toContainText("'" + name + "'")
  }
  await expect(page.locator('.exit-note')).toBeVisible()
  await expect.poll(() => page.locator('.dock').evaluate(node =>
    node.getAnimations({subtree:true}).length)).toBe(0)
  await expect(page.locator('.tile').first()).toHaveCSS('opacity','1')
})

test('错峰退场会保留已消失元素的末帧，完成和取消后清理', async ({page}) => {
  await page.goto('/motion.html')
  const result = await page.evaluate(async () => {
    const nodes = document.querySelectorAll('li')
    const group = PomeMotion.animate(nodes, 'fadeOut', {duration:10000,stagger:1000})
    group.pause()
    const first = nodes[0].getAnimations()[0]
    first.finish()
    await first.finished
    await Promise.resolve()
    const held = getComputedStyle(nodes[0]).opacity
    group.finish()
    await group.finished
    const restored = getComputedStyle(nodes[0]).opacity
    const second = PomeMotion.animate(nodes, 'popOut')
    second.cancel()
    await second.finished
    return {held, restored, remaining: [...nodes].flatMap(node => node.getAnimations()).length}
  })
  expect(result).toEqual({held:'0', restored:'1', remaining:0})
})
