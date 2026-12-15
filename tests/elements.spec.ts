import { test, expect } from '@playwright/test'
import { directory } from '../site/src/directory'

const names = directory.map(({name}) => 'pome-' + name.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase())

test('独立页面只加载原生组件脚本，覆盖全部 Vue 组件对应的标签', async ({page}) => {
  const requests: string[] = []
  const errors: string[] = []
  page.on('request', r => { if (r.resourceType() === 'script') requests.push(new URL(r.url()).pathname) })
  page.on('pageerror', e => errors.push(e.message))
  await page.goto('/native.html')
  expect(requests).toEqual(['/pome.js'])
  expect(names).toHaveLength(39)
  expect(await page.evaluate(tags => tags.filter(tag =>
    !customElements.get(tag) || !document.querySelector(tag)?.shadowRoot?.childElementCount
  ), names)).toEqual([])
  await page.getByRole('switch').click()
  await expect(page.locator('html')).toHaveAttribute('data-pome-theme','dark')
  const form = page.locator('#prefs')
  await form.getByRole('textbox').fill('林夏')
  await form.getByText('每月').click()
  await form.getByRole('button',{ name: '保存设置' }).click()
  await expect(page.getByRole('dialog')).toBeVisible()
  await expect(page.locator('#result')).toContainText('林夏 · 简体中文 · 每月')
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).not.toBeVisible()
  await form.getByRole('button',{name:'重置'}).click()
  await expect(form.getByRole('textbox')).toHaveValue('')
  await form.getByRole('button',{name:'帮助'}).click()
  await expect(page.getByRole('dialog', {name:'快捷键'})).toBeVisible()
  await expect(page.locator('pome-kbd')).toBeVisible()
  await page.keyboard.press('Escape')
  const cols = page.locator('pome-col')
  expect((await cols.first().boundingBox())!.width).toBeLessThan((await cols.last().boundingBox())!.width)
  await page.setViewportSize({width:375,height:812})
  await expect.poll(async () => (await cols.last().boundingBox())!.y - (await cols.first().boundingBox())!.y).toBeGreaterThan(0)
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(375)
  expect(errors).toEqual([])
})

for (const framework of ['native','react','vue']) {
  test(framework + ' 原生标签支持搜索、多选与属性更新', async ({page}) => {
    const errors: string[] = []
    page.on('pageerror', error => errors.push(error.message))
    await page.goto('/' + framework + '.html')
    const table = page.getByRole('table',{name:'文件列表'})
    await expect(table.locator('tbody tr')).toHaveCount(3)
    await table.getByRole('button',{name:'大小'}).click()
    await expect(table.locator('tbody tr').first()).toContainText(framework === 'native' ? '1.2 MB' : '2.4 MB')
    await table.getByRole('checkbox',{name:'全选当前页'}).click()
    await expect(page.locator('pome-table .p-table-footer')).toContainText('已选 3 条')
    if (framework !== 'native') {
      await expect(page.locator('output')).toContainText('已选择 3 项')
      await page.getByRole('switch').click()
      await expect(table.locator('tbody tr')).toHaveCount(2)
    }
    const search = page.getByRole('searchbox')
    await search.fill('FIG')
    await expect(table.locator('tbody tr')).toHaveCount(1)
    await expect(table).toContainText('界面原型.fig')
    await search.press('Escape')
    await expect(table.locator('tbody tr')).toHaveCount(framework === 'native' ? 3 : 2)
    expect(errors).toEqual([])
  })
}

test('安装指南按包切换 npm 命令和对应语言的仓库文档', async ({page}) => {
  await page.setViewportSize({width:320,height:740})
  await page.goto('/#/guide')
  const guide = page.locator('.npm-guide')
  for (const lang of ['zh-CN','en']) {
    if (lang === 'en') await page.getByRole('button',{name:'Switch to English'}).click()
    const file = lang === 'en' ? 'README.en.md' : 'README.md'
    for (const name of ['Elements','Vue','Motion','Effects']) {
      await guide.getByText(name,{exact:true}).click()
      const pkg = '@pome-ui/' + name.toLowerCase()
      await expect(guide.locator('.command')).toHaveText('npm install ' + pkg)
      await expect(guide.locator('code')).toContainText("'" + pkg + "'")
      await expect(guide.getByRole('link', {name:/npm/})).toHaveAttribute('href','https://www.npmjs.com/package/' + pkg)
      if (lang === 'en') await expect(guide).not.toContainText(/\p{Script=Han}/u)
      await expect(guide.getByRole('link',{name:/GitHub/})).toHaveAttribute('href',
        'https://github.com/moyifeng1997/Pome-UI/blob/main/packages/' + name.toLowerCase() + '/' + file)
    }
    expect(await guide.evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true)
  }
})

test('指南提供三种接入方式与组件 HTML 代码', async ({page}) => {
  await page.goto('/#/guide')
  await expect(page.locator('a[download][href="./pome.js"]')).toBeVisible()
  const modes = page.getByRole('radiogroup', {name:'接入方式'})
  for (const [mode, path] of [['React 19','react'],['Vue 3','vue'],['原生 JS','native']]) {
    await modes.getByText(mode,{exact:true}).click()
    await expect(page.getByText('打开运行示例')).toHaveAttribute('href','./' + path + '.html')
  }
  await page.goto('/#/components/Table')
  await page.getByRole('radiogroup',{name:'示例代码'}).getByText('原生 JS').click()
  await expect(page.locator('.snippet code')).toContainText('<pome-table')
})
