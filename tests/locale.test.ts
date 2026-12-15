import { expect, test } from 'vitest'
import { parse, compileTemplate, compileScript } from 'vue/compiler-sfc'
import workspace from '../site/src/HomeWorkspace.vue?raw'
import { catalog } from '../site/src/catalog'
import { htmlExample } from '../site/src/native'
import { exampleCode } from '../site/src/code'
import { setLanguage } from '../site/src/language'

const interactions = import.meta.glob<string>('../site/src/interactions/*.html', {
  query: '?raw', eager: true, import: 'default',
})

test('中英文示例均可脱离文档站使用，英文示例不残留中文文案', () => {
  try {
    for (const english of [false, true]) {
      setLanguage(english)
      for (const item of [...catalog, { name: 'HomeWorkspace', source: workspace }]) {
        const filename = item.name + '.vue'
        const source = exampleCode(item.source)
        expect(source).not.toMatch(/\.\/language|\bt\('/)
        const { descriptor, errors } = parse(source, {filename})
        expect(errors).toEqual([])
        if (descriptor.scriptSetup) compileScript(descriptor, { id: item.name })
        expect(compileTemplate({source: descriptor.template!.content, filename, id: item.name}).errors).toEqual([])
        if (english) {
          expect(source).not.toMatch(/\p{Script=Han}/u)
          if (item.name !== 'HomeWorkspace') expect(exampleCode(htmlExample(item.name))).not.toMatch(/\p{Script=Han}/u)
        }
      }
    }
    for (const source of Object.values(interactions)) {
      expect(exampleCode(source)).not.toMatch(/\p{Script=Han}/u)
    }
  } finally {
    setLanguage(false)
  }
})
