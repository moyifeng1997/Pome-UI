<script setup lang="ts">
import { t } from './language'
import { hues, paper, paperFilter, paperWritable, wallpaperDefaults, wallpaperPreviews } from './lightField'
import { computed, onMounted, onUnmounted, reactive, ref, watch } from 'vue'
import { Accessibility, Check, CircleCheck, Ellipsis, Image, PanelBottom, Search, SunMedium, UserRound, ArrowUpRight } from 'lucide-vue-next'
import { PGlass, PNavbar, PSidebar, PDock, PTabBar, PCommand, PDrawer, PDropdown, PToast, PButton, PSettingRow, PSwitch, PSlider, PInput } from '@pome-ui/vue'

defineProps<{ siteDark: boolean }>()
defineEmits<{ chooseWallpaper:[index:number, event:MouseEvent] }>()

const sections = [
  { value:'appearance', label:t('外观'), color:'#1474ed', icon:'◐', keywords:t('主题 强调色 深色 浅色 彩色侧栏图标') },
  { value:'wallpaper', label:t('墙纸'), color:'#04a994', icon:'▧', keywords:t('背景 墙纸亮度') + ' ' + t('背景动效') + ' ' + t('液态雾气') },
  { value:'dock', label:t('程序坞'), color:'#7154d7', icon:'▥', keywords:t('图标大小 悬停放大') },
  { value:'access', label:t('辅助功能'), color:'#1672c9', icon:'◎', keywords:t('增强对比度 降低透明度') },
]
const icons: Record<string, typeof SunMedium> = { appearance:SunMedium, wallpaper:Image, dock:PanelBottom, access:Accessibility }
const actions = [
  {value:'profile', label:t('编辑个人资料'), icon:'✎'},
  {value:'reset', label:t('恢复默认设置'), icon:'↺'},
  {value:'docs', label:t('查看组件文档'), icon:'↗'},
]
const commands = [...sections,...actions]
const modes = [t('浅色'),t('深色'),t('自动')]
const modeIds = ['light','dark','auto']
const accents = [
  [t('海蓝'),'#0769e8'],[t('紫藤'),'#8650cb'],[t('玫红'),'#cf306e'],[t('珊瑚'),'#ce3641'],
  [t('橙黄'),'#b85b00'],[t('青绿'),'#13845b'],[t('石墨'),'#616671'],
]
const papers = [t('海蓝'),t('紫藤'),t('蔷薇'),t('薄荷')]
const defaults = {
  name:t('林夏'), mode:'dark', accent:0, showDock:true,
  size:46, magnify:true, solid:false, contrast:false, colored:true,
}
const storageKey = 'pome-settings-v1'
const prefs = reactive({...defaults})
const writable = ref(true)
try {
  const saved = JSON.parse(localStorage.getItem(storageKey) || '{}')
  const legacy = ['浅色','深色','自动'].indexOf(saved?.mode)
  if (legacy >= 0) saved.mode = modeIds[legacy]
  for (const key of Object.keys(defaults) as (keyof typeof defaults)[]) {
    if (typeof saved?.[key] === typeof defaults[key]) Object.assign(prefs,{[key]:saved[key]})
  }
} catch { /* Ignore unreadable preferences. */ }
watch(prefs, () => {
  try { localStorage.setItem(storageKey,JSON.stringify(prefs)); writable.value = true }
  catch { writable.value = false }
})

const active = ref('appearance')
const sidebar = computed(() => prefs.colored ? sections : sections.map(item => ({...item,color:'#778395'})))
const current = computed(() => sections.find(item => item.value === active.value)!)
const system = matchMedia('(prefers-color-scheme:dark)')
const systemDark = ref(system.matches)
const dark = computed(() => prefs.mode === 'auto' ? systemDark.value : prefs.mode === 'dark')
const accent = computed(() => accents[prefs.accent]?.[1] ?? accents[0][1])
const vStill = wallpaperPreviews()
const command = ref(false)
const drawer = ref(false)
const draft = ref('')
const toast = ref(false)
const message = ref('')
function notify(text:string) {
  message.value = text
  toast.value = true
}
function choose(value:string) {
  if (value === 'docs') location.hash = '/components/Sidebar'
  else if (value === 'profile') {
    draft.value = prefs.name
    drawer.value = true
  } else if (value === 'reset') {
    Object.assign(prefs,defaults)
    Object.assign(paper,wallpaperDefaults)
    active.value = 'appearance'
    notify(t('已恢复默认设置'))
  } else if (sections.some(item => item.value === value)) active.value = value
}
function saveName() {
  if (!draft.value.trim()) return
  prefs.name = draft.value.trim()
  drawer.value = false
  notify(t('已更新个人资料'))
}
function shortcut(e:KeyboardEvent) {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    if (!drawer.value && !document.querySelector('.finder')) command.value = !command.value
  }
}
function followSystem() { systemDark.value = system.matches }
onMounted(() => {
  system.addEventListener('change',followSystem)
  window.addEventListener('keydown',shortcut)
})
onUnmounted(() => {
  system.removeEventListener('change',followSystem)
  window.removeEventListener('keydown',shortcut)
})
</script>

<template>
  <div role="region" :aria-label="t('设置中心')" class="desktop light-field" :class="{solid:prefs.solid,contrast:prefs.contrast,'dark-field':siteDark}"
    :data-pome-theme="dark?'dark':'light'" :style="{'--p-accent':accent,'--p-toggle':accent}">
    <div class="workspace">
      <PGlass class="window" :material="prefs.solid || prefs.contrast ? 'opaque' : 'regular'">
        <div class="rail">
          <h1>{{ t('设置中心') }}</h1>
          <button class="lookup" :aria-label="t('搜索设置')" @click="command = true">
            <Search :size="16"/>{{ t('搜索设置') }} <kbd>⌘ K</kbd>
          </button>
          <button class="profile" :aria-label="t('编辑个人资料')" @click="choose('profile')">
            <span class="portrait">{{ prefs.name.slice(0,1) }}</span>
            <span class="identity"><strong>{{ prefs.name }}</strong><small>{{ t('个人资料') }}</small></span>
            <ArrowUpRight :size="15"/>
          </button>
          <PSidebar v-model="active" :label="t('设置分类')" :items="sidebar">
            <template #icon="{item}"><component :is="icons[item.value]" :size="17"/></template>
          </PSidebar>
          <small class="saved"><CircleCheck :size="14"/>{{ writable && paperWritable?t('偏好保存在此浏览器'):t('偏好仅在本页生效') }}</small>
        </div>
        <div class="panel">
          <PNavbar :heading="current.label" :label="t('设置工具')">
            <div class="tools">
              <button class="small-search" :aria-label="t('查找设置')" @click="command = true"><Search :size="19"/></button>
              <PDropdown :label="t('更多操作')" :items="actions" @choose="choose"><Ellipsis :size="19"/></PDropdown>
            </div>
          </PNavbar>
          <div :key="active" class="pane">
            <template v-if="active === 'appearance'">
              <h2>{{ t('外观模式') }}</h2>
              <div class="modes" role="group" :aria-label="t('外观模式')">
                <button v-for="(mode,i) in modes" :key="mode" :aria-pressed="modeIds[i]===prefs.mode" @click="prefs.mode=modeIds[i]">
                  <span class="mini" :class="['mode-'+i]" aria-hidden="true">
                    <canvas v-still="i === 1"></canvas>
                    <canvas v-if="i === 2" v-still="true" class="split"></canvas>
                    <i></i>
                  </span>
                  {{ mode }}
                </button>
              </div>
              <div class="group">
                <PSettingRow :title="t('强调色')" class="colors">
                  <div class="palette" role="group" :aria-label="t('强调色')">
                    <button v-for="([label,color],i) in accents" :key="color" :aria-label="label" :title="label"
                      :aria-pressed="prefs.accent===i" :style="{'--color':color}" @click="prefs.accent=i">
                      <Check v-if="prefs.accent===i" :size="14" :stroke-width="3"/>
                    </button>
                  </div>
                </PSettingRow>
                <PSettingRow :title="t('彩色侧栏图标')">
                  <PSwitch :label="t('彩色侧栏图标')" v-model="prefs.colored"/>
                </PSettingRow>
              </div>
              <button class="wall-link" @click="active='wallpaper'">
                <canvas v-still="siteDark" class="thumb" aria-hidden="true" :style="{filter:paperFilter}"></canvas>{{ t('更改墙纸') }} <ArrowUpRight :size="16"/>
              </button>
            </template>
            <template v-else-if="active === 'wallpaper'">
              <h2>{{ t('液态雾气') }}</h2>
              <div class="papers">
                <button v-for="(name,i) in papers" :key="name" :aria-pressed="paper.wall===i" @click="$emit('chooseWallpaper', i, $event)">
                  <canvas v-still="siteDark" class="thumb" aria-hidden="true" :style="{filter:'hue-rotate('+hues[i]+'deg)'}"></canvas>{{ name }}
                </button>
              </div>
              <div class="group">
                <PSettingRow :title="t('背景动效')">
                  <span class="motion-switch"><PSwitch :label="t('背景动效')" v-model="paper.animated"/></span>
                  <small class="motion-note">{{ t('已按系统设置减弱动态效果') }}</small>
                </PSettingRow>
                <PSettingRow :title="t('墙纸亮度')" :description="paper.brightness+'%'">
                  <PSlider :label="t('墙纸亮度')" :min="40" :max="120" v-model="paper.brightness"/>
                </PSettingRow>
              </div>
            </template>
            <template v-else-if="active === 'dock'">
              <h2>{{ t('程序坞预览') }}</h2>
              <div class="preview">
                <canvas v-still="siteDark" :style="{filter:paperFilter}" aria-hidden="true"></canvas>
                <PDock :flat="prefs.solid || prefs.contrast || undefined" interactive :model-value="active" :label="t('预览程序坞')" :items="sections" :still="!prefs.magnify || undefined"
                  :style="{'--p-dock-size':prefs.size+'px'}" @change="choose">
                  <template #icon="{item}"><component :is="icons[item.value]" :size="prefs.size*.58"/></template>
                </PDock>
              </div>
              <div class="group">
                <PSettingRow :title="t('在桌面显示')" :description="t('窄屏始终使用底部导航')"><PSwitch v-model="prefs.showDock" :label="t('在桌面显示')"/></PSettingRow>
                <PSettingRow :title="t('图标大小')" :description="prefs.size+' px'"><PSlider v-model="prefs.size" :label="t('图标大小')" :min="36" :max="60"/></PSettingRow>
                <PSettingRow :title="t('悬停放大')"><PSwitch v-model="prefs.magnify" :label="t('悬停放大')"/></PSettingRow>
              </div>
            </template>
            <template v-else>
              <h2>{{ t('显示') }}</h2>
              <div class="group">
                <PSettingRow :title="t('降低透明度')" :description="t('为设置窗口和导航使用实色背景')">
                  <PSwitch :label="t('降低透明度')" v-model="prefs.solid"/>
                </PSettingRow>
                <PSettingRow :title="t('增强对比度')" :description="t('加深边框与辅助文字')">
                  <PSwitch :label="t('增强对比度')" v-model="prefs.contrast"/>
                </PSettingRow>
              </div>
              <p>{{ t('墙纸设置与首页同步，其他偏好仅用于设置中心预览。') }}</p>
            </template>
          </div>
        </div>
      </PGlass>
      <PDock interactive v-if="prefs.showDock" class="desktop-dock" v-model="active" :label="t('程序坞')" :items="sections"
        :style="{'--p-dock-size':prefs.size+'px'}" :still="!prefs.magnify || undefined" :flat="prefs.solid || prefs.contrast || undefined">
        <template #icon="{item}"><component :is="icons[item.value]" :size="prefs.size*.58"/></template>
      </PDock>
      <PTabBar class="tabs" v-model="active" :label="t('设置分区')" :items="sections" :flat="prefs.solid || prefs.contrast || undefined">
        <template #icon="{item}"><component :is="icons[item.value]" :size="21"/></template>
      </PTabBar>
    </div>
    <PCommand v-model:open="command" :label="t('搜索设置')" :items="commands" @choose="choose"/>
    <PDrawer v-model:open="drawer" :heading="t('个人资料')">
      <form @submit.prevent="saveName">
        <span class="portrait"><UserRound :size="25"/></span>
        <label>{{ t('显示名称') }}<PInput :aria-label="t('显示名称')" v-model="draft" maxlength="24" required/></label>
        <PButton type="submit" :disabled="!draft.trim()">{{ t('保存资料') }}</PButton>
      </form>
    </PDrawer>
    <PToast v-model:open="toast" :message="message"/>
  </div>
</template>

<style scoped>
.desktop {position:relative;isolation:isolate;display:grid;place-items:center;min-height:100svh;padding:38px 20px;color:var(--p-text)}
.workspace {margin-top:var(--bar-space)}
.motion-note {display:none;color:var(--p-muted);text-align:right}
@media(prefers-reduced-motion:reduce) {
  .motion-switch {display:none}
  .motion-note {display:block}
}
.workspace {width:min(100%,916px);min-width:0;display:grid;justify-items:center;grid-template-columns:minmax(0,1fr);gap:24px}
.window {width:100%;display:grid;grid-template-columns:245px minmax(0,1fr);min-height:516px;overflow:hidden;border-radius:26px;padding:0;border:1px solid var(--p-rim);box-shadow:0 2px 5px #09152710,0 18px 64px #1e2f6533,0 0 0 1px #13182b13}
.rail {padding:25px 16px 20px;display:flex;flex-direction:column;border-right:1px solid var(--p-line);background:color-mix(in srgb,var(--p-soft) 35%,transparent);min-width:0}
.rail h1 {font-size:20px;letter-spacing:-.6px;padding:0 10px;margin-bottom:17px}
.lookup,.profile,.saved,.tools,.palette,.wall-link {display:flex;align-items:center}
.lookup {gap:7px;padding:8px 11px;background:var(--p-line);border-radius:11px;color:var(--p-muted);font-size:13px}
.lookup kbd {margin-left:auto;font:inherit;font-size:12px}
.profile {padding:10px 8px;gap:11px;border-radius:14px;margin:13px 0 18px;text-align:left}
.portrait {display:grid;place-items:center;width:46px;height:46px;border-radius:50%;color:white;font-size:19px;background:linear-gradient(140deg,#87ceff,#3565db 65%,#623cd7);box-shadow:inset 0 1px 3px #fffa}
.identity {display:grid;min-width:0;flex:1}
.identity strong {overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.identity small,.profile svg,.saved {font-size:12px;color:var(--p-muted)}
.saved {gap:6px;margin-top:auto;padding:24px 8px 0}
.panel {background:color-mix(in srgb,var(--p-soft) 88%,transparent);padding:24px 34px 30px;min-width:0}
.panel pome-navbar {--p-navbar-title-size:23px}
.pane h2 {font-size:14px;font-weight:550;margin:25px 2px 13px}
.tools {gap:10px}
.small-search,.tabs {display:none}
.modes,.papers {display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}
.modes button,.papers button {display:grid;gap:10px;justify-items:center;font-size:13px;border-radius:14px}
.modes button[aria-pressed=true],.papers button[aria-pressed=true] {font-weight:650;color:var(--p-link)}
.mini,.thumb {display:block;width:100%;border-radius:13px;box-shadow:var(--p-shadow);background:var(--aurora)}
.mini {position:relative;aspect-ratio:1.65;overflow:hidden}
.mini canvas,.preview canvas {position:absolute;inset:0;width:100%;height:100%;background:var(--aurora-light)}
.mode-1 canvas,.mini .split {background:var(--aurora-dark)}
.mini .split {clip-path:polygon(66% 0,100% 0,100% 100%,35% 100%)}
.mini i {position:absolute;inset:16% 14%;background:linear-gradient(90deg,#ebeff9c9 28%,#fff 28%);border-radius:7px;box-shadow:0 3px 14px #182a6040,0 0 0 1px #1019311c;overflow:hidden}
.mini i::before {content:'';position:absolute;inset:22% 8% 16% 37%;background:linear-gradient(var(--p-accent) 0 17%,transparent 17% 41%,#9198b740 41% 54%,transparent 54% 78%,#9198b740 78% 91%,transparent 91%);clip-path:polygon(0 0,53% 0,53% 35%,100% 35%,100% 100%,0 100%)}
.mini i::after {content:'';position:absolute;top:10%;left:5%;width:5px;height:5px;background:#ff6159;box-shadow:7px 0 #ffbf2e,14px 0 #2bca41;border-radius:50%}
.mode-1 i {background:linear-gradient(90deg,#28344bcc 28%,#232637 28%)}
.mode-2 i {background:linear-gradient(115deg,transparent 50%,#232637 50%),linear-gradient(90deg,#e4eaf9ec 28%,white 28%)}
[aria-pressed=true] :is(.mini,.thumb) {outline:3px solid var(--p-accent);outline-offset:3px}
.group,.wall-link {margin-top:25px;border-radius:17px;background:var(--p-surface);border:1px solid var(--p-line);padding:0 18px}
.group .p-setting {padding:14px 0;min-height:60px}
.group .p-setting + .p-setting {border-top:1px solid var(--p-line)}
.group .p-slider {width:48%;min-width:0}
.palette {gap:3px}
.palette button {width:33px;height:33px;display:grid;place-items:center;border-radius:50%;color:white;background:var(--color);border:4px solid var(--p-surface);box-shadow:var(--p-edge)}
.palette [aria-pressed=true] {outline:2px solid var(--color);outline-offset:-2px}
.wall-link {width:100%;gap:12px;margin-top:14px;padding-block:11px;font-size:14px}
.wall-link svg {margin-left:auto;color:var(--p-muted)}
.wall-link .thumb {width:54px;height:34px;border-radius:7px}
.papers {grid-template-columns:repeat(2,minmax(0,1fr));gap:15px 20px}
.papers button {min-width:0;grid-template-columns:minmax(0,1fr)}
.papers .thumb {height:84px}
.preview {position:relative;isolation:isolate;display:grid;place-items:center;min-height:128px;border-radius:16px;grid-template-columns:minmax(0,1fr)}
.preview canvas {background:var(--aurora);z-index:-1;border-radius:inherit}
.pane p {font-size:13px;color:var(--p-muted);margin-top:16px}
.solid .rail {background:var(--p-surface)}
.contrast {--p-muted:var(--p-text);--p-line:color-mix(in srgb,var(--p-text) 34%,transparent)}
form,form label {display:grid;gap:14px}
form {gap:22px}
@media(hover:hover) and (pointer:fine){
  .profile:hover,.small-search:hover {background:var(--p-line)}
  .wall-link:hover {color:var(--p-link)}
}
@media(prefers-reduced-motion:no-preference) {
  .modes button,.palette button,.papers button {transition:transform 150ms var(--p-ease)}
  .modes button:active,.palette button:active,.papers button:active {transform:scale(.96)}
}
@media(max-width:900px){
  .window {grid-template-columns:205px minmax(0,1fr)}
  .panel {padding:22px}
}
@media(max-width:760px){
  .desktop {padding:24px 14px}
  .workspace {max-width:530px;gap:20px}
  .window {display:block;min-height:490px}
  .rail,.desktop-dock {display:none}
  .tabs {display:block;width:100%}
  .small-search {display:grid;place-items:center;width:40px;height:40px;border-radius:50%}
  .panel {min-height:490px;padding:20px 18px}
  .modes {gap:13px}
  .mini {aspect-ratio:1.32}
  .mini i::after {width:3px;height:3px;box-shadow:4px 0 #ffbf2e,8px 0 #2bca41}
  .colors {flex-direction:column;align-items:start;gap:6px}
  .palette {justify-content:space-between;width:100%;gap:0}
  .palette button {width:clamp(28px,9vw,41px);height:clamp(28px,9vw,41px)}
  .group,.wall-link {padding-inline:12px}
  .group {margin-top:20px}
}

</style>
