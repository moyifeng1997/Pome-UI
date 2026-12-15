import { expect, test } from '@playwright/test'

test('材质、染色、圆角和代码同步更新，支持键盘与窄屏', async ({ page }) => {
  await page.goto('/#/components/Glass')
  await page.getByRole('link',{name:'调试玻璃材质'}).click()
  const panel = page.locator('.pass')
  const code = page.locator('.snippet code')
  const materials = page.getByRole('radiogroup',{name:'材质',exact:true})
  await expect(panel).toHaveCSS('backdrop-filter',/blur\(24px\)/)
  await panel.locator('img').evaluate(el => (el as HTMLImageElement).decode())
  await materials.locator('input:checked').press('ArrowLeft')
  await expect(panel).toHaveCSS('backdrop-filter',/blur\(13px\)/)
  await page.getByRole('button',{name:'薄荷'}).click()
  await page.getByRole('slider',{name:'圆角'}).fill('40')
  await expect(panel).toHaveCSS('border-radius','40px')
  await expect(panel).toHaveAttribute('data-tint','mint')
  await expect(code).toContainText('material="thin" tint="mint" interactive')
  const languages = page.getByRole('radiogroup',{name:'代码语言'})
  await languages.getByText('React 19').click()
  await expect(code).toContainText("import '@pome-ui/elements'")
  await expect(code).toContainText("'40px'")
  await languages.getByText('Vue').click()
  await expect(code).toContainText('<PGlass material="thin"')
  await page.getByRole('button',{name:'日落'}).click()
  await expect(page.locator('.artboard')).toHaveCSS('background-image',/cover.svg/)
  await page.getByLabel('切换浅色模式').click()
  for (const [name,blur] of [['超薄',5],['厚实',38]] as const) {
    await materials.getByText(name).click()
    await expect(panel).toHaveCSS('backdrop-filter',new RegExp(blur+'px'))
  }
  await materials.getByText('实色').click()
  await expect(panel).toHaveCSS('backdrop-filter','none')
  await expect(page.getByRole('switch')).toBeDisabled()
  await expect(code).not.toContainText('interactive')
  await page.getByRole('button',{name:'重置'}).click()
  await expect(panel).toHaveAttribute('data-material','regular')
  await expect(panel).toHaveCSS('border-radius','28px')
  await page.setViewportSize({width:320,height:720})
  await expect(page.locator('.artboard')).toBeVisible()
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
})

test('高光只在需要时显示，系统偏好变化及时清理', async ({page}) => {
  await page.goto('/#/glass')
  const panel = page.locator('.pass')
  await panel.hover({position:{x:35,y:40}})
  await expect(panel).toHaveAttribute('data-lit','')
  const previous = await panel.evaluate(el => el.getAttribute('style'))
  await panel.hover({position:{x:180,y:80}})
  await expect.poll(() => panel.evaluate(el => el.getAttribute('style'))).not.toBe(previous)
  await page.emulateMedia({reducedMotion:'reduce'})
  await expect(panel).not.toHaveAttribute('data-lit','')
  await panel.hover()
  await expect(panel).not.toHaveAttribute('data-lit','')
  await page.emulateMedia({contrast:'more'})
  await expect(panel).toHaveCSS('backdrop-filter','none')
})

for (const target of ['native','vue','react']) {
  test(target + ' 玻璃标签支持属性更新和交互清理', async ({page}) => {
    await page.goto('/'+target+'.html')
    const host = page.locator('pome-glass')
    const panel = host.locator('[part=surface]')
    await expect(panel).toHaveCSS('backdrop-filter',/blur\(13px\)/)
    await host.hover()
    await expect(panel).toHaveAttribute('data-lit','')
    await host.evaluate(el => {
      const surface = el as HTMLElementTagNameMap['pome-glass']
      surface.material = 'opaque'
      surface.tint = 'rose'
    })
    await expect(panel).toHaveCSS('backdrop-filter','none')
    await expect(panel).not.toHaveAttribute('data-lit','')
    await expect(panel).toHaveAttribute('data-tint','rose')
  })
}
