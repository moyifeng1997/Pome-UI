import { createApp, h, ref } from 'vue'
import '@pome-ui/vue/style.css'
import './site.css'
import App from './App.vue'
import { setLanguage } from './language'

const english = ref(false)
try { english.value = localStorage.getItem('pome-lang') === 'en' } catch { /* Default to Chinese. */ }
const meta = document.querySelector<HTMLMetaElement>('meta[name="description"]')
const originalDescription = meta?.content || ''

function applyLanguage() {
  setLanguage(english.value)
  if (meta) meta.content = english.value
    ? 'Explore Pome UI, an Apple-inspired component library for vanilla JavaScript, React and Vue. Try live demos, copy examples and install components, animations and background effects with npm.'
    : originalDescription
}
function switchLanguage() {
  english.value = !english.value
  applyLanguage()
  try { localStorage.setItem('pome-lang', document.documentElement.lang) } catch { /* Session only. */ }
}

applyLanguage()
// Rebuild translated setup state while keeping the active route.
createApp({ render: () => h(App, { key: english.value ? 'en' : 'zh-CN', onSwitchLanguage: switchLanguage }) }).mount('#app')
