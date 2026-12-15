import { expect, test } from '@playwright/test'

// Exercise the GPU path even on Chromium CI workers without a hardware driver.
test.use({
  launchOptions: async ({browserName}, use) => {
    await use(browserName === 'chromium'
      ? {args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader']}
      : {})
  },
})

test('液态雾气按需加载，切色后可暂停，丢失上下文后使用 Canvas', async ({page, browserName}) => {
  test.setTimeout(35000)
  const modules: string[] = []
  page.on('request', request => {
    if (/\/scene\.(ts|js)|three\.js/.test(request.url())) modules.push(request.url())
  })
  await page.addInitScript(() => {
    if (!window.WebGL2RenderingContext) return
    const proto = WebGL2RenderingContext.prototype
    const draw = proto.drawElements
    proto.drawElements = function(mode, count, type, offset) {
      draw.call(this, mode, count, type, offset)
      if (mode === this.TRIANGLES && this.canvas instanceof HTMLCanvasElement) {
        const data = this.canvas.dataset
        data.draws = String(Number(data.draws || 0) + 1)
      }
    }
  })
  await page.goto('/#/components')
  await expect(page.locator('.grid article').first()).toBeVisible()
  expect(modules).toEqual([])
  await page.getByRole('link', {name:'首页', exact:true}).click()
  const canvas = page.locator('.wallpaper canvas')
  await expect(canvas).toBeVisible({ timeout: 12000 })
  const webgl = () => canvas.evaluate((node: HTMLCanvasElement) => !!node.getContext('webgl2'))
  if (browserName === 'webkit' && !await webgl()) {
    await expect.poll(() => canvas.evaluate((node: HTMLCanvasElement) => !!node.getContext('2d'))).toBe(true)
    return
  }
  expect(await webgl()).toBe(true)
  const frames = () => canvas.evaluate(node => Number(node.getAttribute('data-draws')))
  await expect.poll(frames).toBeGreaterThan(1)
  const bufferWidth = () => canvas.evaluate((node: HTMLCanvasElement) => node.width)
  const desktopWidth = await bufferWidth()
  await page.mouse.move(800,300)
  await page.getByLabel('紫藤').click()
  await expect(page.locator('.previous-wallpaper')).toHaveCount(0)
  const toggle = page.getByRole('button',{name:'背景动效',exact:true})
  await toggle.click()
  const paused = await frames()
  await page.waitForTimeout(220)
  expect(await frames()).toBe(paused)
  await page.setViewportSize({width:390,height:844})
  await expect.poll(bufferWidth).toBeLessThan(desktopWidth)
  await toggle.press('Enter')
  await expect.poll(frames).toBeGreaterThan(paused+2)
  const lost = await canvas.evaluate((node: HTMLCanvasElement) => {
    const ext = node.getContext('webgl2')!.getExtension('WEBGL_lose_context')
    ext?.loseContext()
    return !!ext
  })
  if (lost) await expect.poll(webgl).toBe(false)
  await expect(canvas).toHaveCount(1)
  await page.getByText('浏览组件').click()
  await expect(canvas).toHaveCount(0)
})
