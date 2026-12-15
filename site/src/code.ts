import { isEnglish, t } from './language'

// The downloadable examples must run without the docs site's translation helper.
export function exampleCode(source: string) {
  const code = source
    .replace(/^import \{ t \} from '\.\.?\/language'\r?\n/m, '')
    .replace(/:([\w-]+)="t\('([^']+)'\)"/g, (_, prop, key) => prop + '="' + t(key) + '"')
    .replace(/\{\{ t\('([^']+)'\) \}\}/g, (_, key) => t(key))
    .replace(/\bt\('([^']+)'\)/g, (_, key) => "'" + t(key).replaceAll("'", "\\'") + "'")
  if (!isEnglish) return code
  return code.replace('lang="zh-CN"', 'lang="en"')
    .replace('// 可调用 group.pause()、group.play()、group.finish() 或 group.cancel()', '// Call group.pause(), group.play(), group.finish() or group.cancel()')
    .replace('// 卸载时调用 stop()', '// Call stop() on unmount')
    .replace('按 Esc 关闭', 'Press Esc to close')
    .replace('连接 Wi-Fi 时更新', 'Update over Wi-Fi')
    .replace('展开 3 条', 'Show all 3')
    .replace('1 条未读', '1 unread')
    .replace('slot="suffix">次', 'slot="suffix"> views')
    .replace(/[一-龥]+[。？]?/g, key => t(key))
}
