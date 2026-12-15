import { expect, test } from '@playwright/test'

test('悬浮导航在滚动后保留边距，双语和窄屏菜单不溢出', async ({page}) => {
  await page.emulateMedia({reducedMotion:'reduce'})
  await page.goto('/')
  const bar = page.locator('.bar-inner')
  await expect(bar).toBeVisible()
  const top = () => bar.evaluate(node => node.getBoundingClientRect().top)
  const initial = await top()
  expect(initial).toBeGreaterThan(0)
  await page.evaluate(() => window.scrollTo(0,innerHeight))
  await expect.poll(top).toBeCloseTo(initial)
  for (const lang of ['zh-CN','en']) {
    if (lang === 'en') await page.getByLabel('Switch to English').click()
    for (const width of [1280,1101,851,761,390,320]) {
      await page.setViewportSize({width,height:840})
      expect(await bar.evaluate(node => {
        const box = node.getBoundingClientRect()
        return box.left > 0 && box.right < innerWidth && node.scrollWidth <= node.clientWidth
      })).toBe(true)
    }
  }
  await page.locator('.topbar .mobile').click()
  await expect(page.locator('.topbar nav')).toBeInViewport({ratio:.99})
  await page.keyboard.press('Escape')
  await expect(page.locator('.topbar nav')).toBeHidden()
})

test('首页可切换并复制四个独立 npm 包的安装命令', async ({page,context,browserName}) => {
  if (browserName === 'chromium') await context.grantPermissions(['clipboard-read','clipboard-write'])
  await page.goto('/')
  const install = page.locator('.intro .npm-install')
  await expect(install.locator('.command')).toHaveText('npm install @pome-ui/elements')
  for (const name of ['vue','motion','effects','elements']) {
    await install.getByLabel('选择 npm 包').selectOption(name)
    const command = 'npm install @pome-ui/' + name
    await expect(install.locator('.command')).toHaveText(command)
    if (browserName === 'chromium') {
      await install.getByRole('button').click()
      await expect(install.getByRole('status')).toHaveText('已复制')
      expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(command)
    }
  }
})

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

test('无 WebGL 时背景动效可暂停，离开首屏或开启减弱动态效果时停止绘制', async ({page}) => {
  await page.addInitScript(() => {
    const getContext = HTMLCanvasElement.prototype.getContext
    Object.defineProperty(HTMLCanvasElement.prototype, 'getContext', {
      value(type: string, ...args: unknown[]) {
        return type === 'webgl2' ? null : Reflect.apply(getContext, this, [type, ...args])
      },
    })
    const clear = CanvasRenderingContext2D.prototype.clearRect
    CanvasRenderingContext2D.prototype.clearRect = function (...args: Parameters<typeof clear>) {
      if (this.canvas.closest('.wallpaper')) {
        const { dataset } = this.canvas
        dataset.frames = String(Number(dataset.frames || 0) + 1)
      }
      clear.apply(this, args)
    }
  })
  await page.goto('/')
  const field = page.locator('.wallpaper canvas')
  const frames = () => field.evaluate(node => Number(node.getAttribute('data-frames')))
  async function expectStopped() {
    const start = await frames()
    await page.waitForTimeout(200)
    expect(await frames()).toBe(start)
  }
  const toggle = page.getByRole('button',{name:'背景动效',exact:true})
  await expect.poll(frames).toBeGreaterThan(2)
  await toggle.click()
  await expect(toggle).toHaveAttribute('aria-pressed','false')
  await page.getByRole('button',{name:'薄荷'}).click()
  await expect(page.locator('.wallpaper')).toHaveCSS('filter',/-56deg/)
  await expectStopped()
  const pausedAt = await frames()
  await toggle.press('Enter')
  await expect.poll(frames).toBeGreaterThan(pausedAt + 1)
  await page.evaluate(() => window.scrollTo({top: innerHeight * 2, behavior: 'instant'}))
  await expect(page.locator('.hero')).not.toBeInViewport()
  await expectStopped()
  const offscreen = await frames()
  await page.evaluate(() => window.scrollTo({top: 0, behavior: 'instant'}))
  await expect.poll(frames).toBeGreaterThan(offscreen + 1)
  await page.emulateMedia({reducedMotion:'reduce'})
  await expect(toggle).toBeHidden()
  await expectStopped()
})

test('首页明暗切换与多种视口保持内容可用',async ({page},info) => {
  await page.addInitScript(() => localStorage.setItem('pome-theme','light'))
  await page.emulateMedia({reducedMotion:'reduce'})
  const loaded = new Set<string>()
  page.on('response', response => {
    const path = new URL(response.url()).pathname
    if (/\/flow(-night)?\.webp$/.test(path) && response.ok()) loaded.add(path)
  })
  await page.goto('/')
  const field = page.locator('.wallpaper')
  await expect(field).toBeVisible()
  const background = () => field.evaluate(node => getComputedStyle(node).backgroundImage)
  const light = await background()
  expect(await field.locator('canvas').evaluate((node: HTMLCanvasElement) => {
    const pixels = node.getContext('2d')!.getImageData(0, 0, node.width, node.height).data
    return pixels.some((value, i) => i % 4 === 3 && value > 0)
  })).toBe(true)
  await page.getByLabel('切换深色模式').click()
  await expect.poll(background).not.toBe(light)
  expect([...loaded]).toEqual([])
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

test('个人工作台支持添加任务、搜索文件、切换局部主题和查看源码', async ({ page }) => {
  await page.goto('/')
  const demo = page.getByRole('region', { name: '用组件搭建个人工作台' })
  const input = demo.getByRole('textbox', { name: '添加新任务' })
  await input.fill('检查发布清单')
  await input.press('Enter')
  await demo.getByRole('checkbox', { name: '检查发布清单' }).check()
  await expect(demo.getByRole('progressbar')).toHaveAttribute('value','60')
  await demo.getByRole('button', { name: '项目文件' }).click()
  await demo.getByRole('button', { name: '文件名' }).click()
  await expect(demo.locator('tbody tr').first()).toContainText('contact.vue')
  await demo.getByRole('searchbox').fill('pdf')
  await expect(demo.locator('tbody tr')).toHaveCount(1)
  await demo.getByRole('button',{ name: '外观' }).click()
  await demo.getByText('浅色', {exact:true}).click()
  await demo.getByRole('button',{ name: '紫色' }).click()
  await expect(demo.locator('.desktop')).toHaveAttribute('data-pome-theme','light')
  await expect(page.locator('html')).toHaveAttribute('data-pome-theme','dark')
  await demo.getByRole('button',{name:'任务清单'}).click()
  await expect(demo.getByRole('checkbox',{ name:'检查发布清单' })).toBeChecked()
  await demo.getByRole('button',{name:'查看示例源码'}).click()
  const dialog = page.getByRole('dialog')
  await expect(dialog).toBeInViewport({ratio:.99})
  await expect(dialog.locator('code')).toContainText("from '@pome-ui/vue'")
  await expect(dialog.locator('code')).not.toContainText('./language')
  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
})

test('窄屏英文首页的玻璃材质、示例、下载和常见问题', async ({page}) => {
  await page.setViewportSize({width:320,height:740})
  await page.goto('/')
  await page.getByRole('button',{name:'Switch to English'}).click()
  const demo = page.locator('.starter')
  await demo.getByText('Thin', {exact:true}).click()
  await expect(demo.locator('.p-glass')).toHaveAttribute('data-material','thin')
  await expect(demo.locator('code')).toContainText('material="thin"')
  for (const [framework,source,download] of [
    ['React 19', '@pome-ui/elements', 'pome-ui-elements-'],
    ['Vue', '@pome-ui/vue', 'pome-ui-vue-'],
    ['HTML', 'pome.js', 'pome.js'],
  ]) {
    await demo.getByText(framework,{exact:true}).click()
    await expect(demo.locator('code')).toContainText(source)
    if (framework === 'HTML') await expect(demo.locator('.npm-install')).toHaveCount(0)
    else await expect(demo.locator('.command')).toHaveText('npm install ' + source)
    await expect(demo.locator('[download]')).toHaveAttribute('href',new RegExp(download))
    expect(await demo.locator('pre').evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true)
  }
  await page.locator('.faq summary').first().press('Enter')
  await expect(page.locator('.faq details[open]')).toContainText('MIT License')
  await page.getByRole('button', {name:'Project files'}).click()
  await expect(page.getByRole('table',{name:'Project files'})).toBeVisible()
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
  await page.getByRole('button',{name:'View example source'}).click()
  await expect(page.getByRole('dialog').locator('code')).not.toContainText(/\p{Script=Han}/u)
})
