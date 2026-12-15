import { test, expect } from '@playwright/test'

test('语言切换保留路由和偏好，支持双语搜索和独立示例代码', async ({ page }) => {
  await page.goto('/#/components/Table')
  await expect(page.locator('h1')).toContainText('数据表格')
  await page.getByRole('button', {name:'Switch to English'}).click()
  await expect(page.locator('html')).toHaveAttribute('lang','en')
  await expect(page).toHaveTitle('Data table · Pome UI')
  await expect(page.locator('pre')).toContainText('Project files')
  await expect(page.locator('pre')).not.toContainText('../language')
  await expect(page.locator('pre')).not.toContainText(/\p{Script=Han}/u)
  await page.getByRole('button', {name:'Next page'}).click()
  await expect(page.getByRole('button', {name:'Page 2'})).toHaveAttribute('aria-current','page')
  await page.reload()
  await expect(page.locator('h1')).toContainText('Data table')
  await page.getByRole('button', {name:'Search components'}).click()
  await page.getByRole('dialog').getByRole('textbox').fill('日历')
  await page.getByRole('dialog').getByRole('link', {name:'Calendar'}).click()
  await expect(page.getByRole('button',{name:'Next month'})).toBeVisible()
  await page.getByRole('button', {name:'切换到中文'}).click()
  await expect(page.locator('html')).toHaveAttribute('lang','zh-CN')
  await expect(page.getByRole('button',{name:'下个月'})).toBeVisible()
  await expect(page).toHaveURL(/#\/components\/Calendar$/)
})

test('窄屏英文页面和动效示例可以完整显示', async ({ page }) => {
  await page.setViewportSize({width:320,height:740})
  await page.goto('/')
  await expect(page.getByText('少写界面代码，快速开发个人项目。')).toBeInViewport()
  await page.getByRole('button', {name:'Switch to English'}).click()
  await expect(page.getByText('Build side projects faster with less UI code.')).toBeInViewport()
  await page.getByRole('link', {name:'Browse components'}).click()
  await expect(page.locator('.grid article')).toHaveCount(39)
  await page.getByText('Forms', {exact:true}).click()
  await expect(page.locator('.grid article')).toHaveCount(6)
  await page.goto('/#/motion/components')
  await expect(page.frameLocator('iframe').getByText('Steps today')).toBeVisible()
  for (const selector of ['html','.motion-tabs']) {
    expect(await page.locator(selector).evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true)
  }
})

test('独立示例继承站点语言，原生组件可单独切换语言', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('pome-lang','en'))
  for (const framework of ['native','react','vue']) {
    await page.goto('/'+framework+'.html')
    await expect(page.locator('html')).toHaveAttribute('lang','en')
    await expect(page.locator('pome-table').getByRole('button',{name:'Next page'})).toBeVisible()
    await expect(page.getByText('Interface.fig')).toBeVisible()
    await page.locator('pome-search-input input').fill('no matching file')
    await expect(page.getByText('No results found')).toBeVisible()
    if (framework === 'native') {
      await expect(page.getByRole('button',{name:'Next month'})).toBeVisible()
      await page.locator('pome-calendar').evaluate(el => el.setAttribute('lang','zh-CN'))
      await expect(page.getByRole('button',{name:'下个月'})).toBeVisible()
      await page.getByText('Monthly').click()
      await page.getByRole('button',{name:'Reset', exact:true}).click()
      await expect(page.getByRole('radio',{name:'Weekly'})).toBeChecked()
    }
  }
})
