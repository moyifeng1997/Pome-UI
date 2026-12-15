import { test, expect } from '@playwright/test'

test.beforeEach(async ({page}) => {
  // Record the start of each real WAAPI animation, including ones that end
  // before the browser automation process gets a chance to inspect them.
  await page.addInitScript(() => {
    const run = Element.prototype.animate
    Element.prototype.animate = function (frames, options) {
      const animation = run.call(this, frames, options)
      this.setAttribute('data-plays', String(Number(this.getAttribute('data-plays')) + 1))
      return animation
    }
  })
})

test('首屏分段入场，切歌和配色不会重播整页', async ({page}) => {
  await page.goto('/')
  const title = page.locator('.intro h1')
  await expect(title).toHaveAttribute('data-plays','1')
  await expect(page.locator('.widgets > [data-plays]')).toHaveCount(3)
  await page.getByLabel('下一首').click()
  await expect(page.locator('.now img')).toHaveAttribute('data-plays','1')
  await page.getByLabel('收藏').click()
  await expect(page.getByLabel('收藏')).toHaveAttribute('data-plays','1')
  await page.getByLabel('紫藤').click()
  await page.getByLabel('薄荷').click()
  await expect(page.locator('.wallpaper')).toHaveAttribute('data-plays','3')
  await expect(page.locator('.wallpaper')).toHaveCSS('filter',/-56deg/)
  await expect(page.locator('.previous-wallpaper')).toHaveCount(0)
  await expect(title).toHaveAttribute('data-plays','1')
})

test('首页标题跟随鼠标，移出或减少动态效果时归位', async ({page}) => {
  await page.goto('/')
  const title = page.getByRole('heading', { name:'Pome UI', exact:true })
  const offset = () => title.locator('.wordmark').evaluate(el =>
    el.getBoundingClientRect().left - el.parentElement!.getBoundingClientRect().left)
  await title.hover({position:{x:20,y:40}})
  await expect.poll(offset).toBeLessThan(-5)
  await page.getByRole('link',{name:'快速开始',exact:true}).first().hover()
  await expect.poll(offset).toBeCloseTo(0)
  const bounds = await title.boundingBox()
  await title.hover({position:{x:bounds!.width-20,y:40}})
  await expect.poll(offset).toBeGreaterThan(5)
  await page.emulateMedia({reducedMotion:'reduce'})
  await expect.poll(offset).toBeCloseTo(0)
})

test('移动导航、筛选卡片、详情和指南分别应用动效', async ({page}) => {
  await page.setViewportSize({width:390,height:844})
  await page.goto('/')
  await page.getByLabel('导航菜单').click()
  await expect(page.locator('nav')).toHaveAttribute('data-plays','1')
  await page.getByRole('link',{name:'组件',exact:true}).click()
  await expect(page.locator('.page-head')).toHaveAttribute('data-plays','1')
  await expect(page.locator('.grid article').first()).toHaveAttribute('data-plays','1')
  await page.getByLabel('筛选组件').fill('开关')
  await expect(page.locator('.grid article')).toHaveCount(1)
  await expect(page.locator('.grid article')).toHaveAttribute('data-plays',/\d+/)
  await page.locator('.grid a').click()
  await expect(page.locator('.detail section')).toHaveAttribute('data-plays','1')
  await page.getByText('查看安装指南').click()
  await expect(page.getByRole('heading',{name:'快速开始'})).toBeVisible()
  await expect(page.locator('.content')).toHaveAttribute('data-plays','1')
})

test('减弱动态效果时首屏与组件列表直接可用', async ({page}) => {
  await page.emulateMedia({reducedMotion:'reduce'})
  await page.goto('/')
  await page.getByLabel('蔷薇').click()
  await expect(page.locator('.wallpaper')).toHaveCSS('filter',/116deg/)
  await expect(page.locator('.hero [data-plays]')).toHaveCount(0)
  await page.getByText('浏览组件').click()
  await page.getByLabel('筛选组件').fill('按钮')
  await expect(page.locator('.grid article')).toHaveCount(1)
  await expect(page.locator('.grid article[data-plays]')).toHaveCount(0)
})

test('首页背景跟随滚动，切色时保持位置，减弱动态效果时停止视差', async ({page}) => {
  await page.goto('/')
  const scene = page.locator('.scenery')
  const top = () => scene.evaluate(el => el.getBoundingClientRect().top)
  const initial = await top()
  await page.evaluate(() => window.scrollTo(0, 200))
  await expect.poll(top).toBeCloseTo(initial - 140)
  await page.getByLabel('薄荷').click()
  await expect(page.locator('.wallpaper')).toHaveCSS('filter',/-56deg/)
  await expect.poll(top).toBeCloseTo(initial - 140)
  await page.emulateMedia({reducedMotion:'reduce'})
  await expect.poll(top).toBeCloseTo(initial - 200)
  await page.emulateMedia({reducedMotion:'no-preference'})
  await expect.poll(top).toBeCloseTo(initial - 140)
  await page.evaluate(() => window.scrollTo(0, 0))
  await expect.poll(top).toBeCloseTo(initial)
})
