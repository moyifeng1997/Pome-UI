import { expect, test } from '@playwright/test'

test('首页框架入口与交互示例', async ({page}) => {
  await page.goto('/')
  const demos = page.getByRole('group',{name:'运行示例'})
  for (const [name,url] of [['原生 JS','native'],['React','react'],['Vue','vue']]) {
    const link = demos.getByRole('link',{name})
    await expect(link).toHaveAttribute('href','./'+url+'.html')
    expect((await page.request.get('/'+url+'.html')).ok()).toBe(true)
  }
  const toggle = page.getByRole('switch',{name:'消息通知'})
  await toggle.click()
  await expect(toggle).not.toBeChecked()
  const blocks = page.locator('.blocks')
  await page.getByRole('button',{name:'切换到两列布局'}).click()
  await expect(blocks).toHaveCSS('grid-template-columns',/^\S+ \S+$/)
  await page.getByRole('button',{name:'切换到三列布局'}).press('Enter')
  await expect(blocks).toHaveCSS('grid-template-columns',/^\S+ \S+ \S+$/)
  await page.getByRole('button',{name:'播放波形动效'}).click()
  expect(await page.locator('.wave').evaluate(el => el.getAnimations({subtree:true}).length)).toBeGreaterThan(0)
  await page.getByRole('link',{name:/新增组件动效/}).click()
  await expect(page.locator('.motion-tabs a[aria-current]')).toContainText('组件动效')
})

test('首页明暗切换与多种视口保持内容可用',async ({page},info) => {
  await page.emulateMedia({reducedMotion:'reduce'})
  const loaded = new Set<string>()
  page.on('response', response => {
    const path = new URL(response.url()).pathname
    if (path.endsWith('.webp') && response.ok()) loaded.add(path)
  })
  await page.goto('/')
  await expect.poll(() => [...loaded]).toEqual(['/flow.webp'])
  await page.getByLabel('切换深色模式').click()
  await expect.poll(() => [...loaded]).toContain('/flow-night.webp')
  if (info.project.name === 'chromium') await page.screenshot({path:info.outputPath('homepage-dark.png'),fullPage:true})
  for (const width of [1440,1024,951,820,760,390,320]) {
    await page.setViewportSize({width,height:860})
    await expect(page.getByRole('heading',{level:1})).toBeInViewport()
    await expect(page.getByText('浏览组件')).toBeInViewport()
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
    if (width <= 760) await expect(page.locator('.controls')).toBeInViewport({ratio:.95})
  }
  const cards = page.getByRole('group',{name:'展示卡片'})
  for (const [name,selector] of [['音乐播放器','.music'],['日历','.dates'],['控制中心','.controls']]) {
    const button = cards.getByRole('button',{name})
    await button.press('Enter')
    await expect(button).toHaveAttribute('aria-pressed','true')
    await expect(page.locator(selector)).toBeInViewport({ratio:.95})
  }
  await page.getByRole('button',{name:'薄荷'}).press('Enter')
  await expect(page.locator('.wallpaper')).toHaveCSS('filter',/-56deg/)
  expect(await page.locator('.hero').evaluate(node => node.getAnimations({subtree:true}).length)).toBe(0)
})

test('平板首屏展示全部卡片，进入组件库时再加载示例', async ({page}) => {
  const examples: string[] = []
  page.on('request', request => {
    if (new URL(request.url()).pathname.includes('/src/examples/')) examples.push(request.url())
  })
  await page.setViewportSize({width:820,height:820})
  await page.goto('/')
  for (const selector of ['.music','.controls','.dates','.swatches']) {
    await expect(page.locator(selector)).toBeInViewport({ratio:.98})
  }
  const height = () => page.locator('.dates').evaluate(el => el.clientHeight)
  const initial = await height()
  for (let i = 0; i < 6; i++) {
    await page.getByRole('button',{name:'下个月'}).click()
    expect(await height()).toBe(initial)
  }
  for (const [title,cover] of [['Blossom','blossom.svg'],['Tide','tide.svg'],['Aurora','cover.svg']]) {
    await page.getByRole('button',{name:'下一首'}).click()
    await expect(page.locator('.now strong')).toHaveText(title)
    const art = page.locator('.now img')
    await expect(art).toHaveAttribute('src','./'+cover)
    await art.evaluate(el => (el as HTMLImageElement).decode())
  }
  expect(examples).toEqual([])
  await page.getByText('浏览组件').click()
  await expect(page.locator('.grid article')).toHaveCount(39)
})
