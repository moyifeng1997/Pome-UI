import translations from './en'

const english: Record<string, string> = translations
export let isEnglish = globalThis.document?.documentElement.lang === 'en'

export function setLanguage(en: boolean) {
  isEnglish = en
  document.documentElement.lang = en ? 'en' : 'zh-CN'
}

export function t(key: string) {
  return isEnglish && Object.hasOwn(english, key) ? english[key] : key
}
