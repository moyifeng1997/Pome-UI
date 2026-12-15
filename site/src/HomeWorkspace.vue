<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'
import '@pome-ui/vue/style.css'
import { ArrowUp, Check, Folder, ListChecks, Palette, RotateCcw, FileText, Image, CodeXml } from 'lucide-vue-next'
import { PGlass, PCheckbox, PProgress, PInput, PSearchInput, PTable, PSegmented, PSwitch, PSettingRow, type TableColumn } from '@pome-ui/vue'
import { t } from './language'

const views = [
  { id: 'tasks', title: t('任务清单'), icon: ListChecks },
  { id: 'files', title: t('项目文件'), icon: Folder },
  { id: 'style', title: t('外观'), icon: Palette },
]
const active = ref('tasks')
const initialTasks = [
  t('选出三件代表作品'), t('写一段自我介绍'), t('适配手机屏幕'), t('发布个人网站'),
]
const tasks = ref(initialTasks.map((name, i) => ({ name, done: i < 2 })))
const complete = computed(() => tasks.value.filter(task => task.done).length)
const progress = computed(() => Math.round(complete.value / tasks.value.length * 100))
const draft = ref('')
const list = ref<HTMLElement>()
async function addTask() {
  const name = draft.value.trim()
  if (!name) return
  tasks.value.push({ name, done: false })
  draft.value = ''
  await nextTick()
  if (list.value) list.value.scrollTop = list.value.scrollHeight
}

const query = ref('')
const files = [
  { id: 1, name: 'index.html', size: 8, icon: CodeXml },
  { id: 2, name: 'portrait.webp', size: 216, icon: Image },
  { id: 3, name: 'portfolio.pdf', size: 742, icon: FileText },
  { id: 4, name: 'contact.vue', size: 12, icon: CodeXml },
]
const columns: TableColumn<typeof files[number]>[] = [
  { key: 'name', title: t('文件名'), sortable: true },
  { key: 'size', title: t('大小'), sortable: true, align: 'right' },
]
const accents = [
  { name: t('蓝色'), value: '#0769e8' },
  { name: t('紫色'), value: '#7851d8' },
  { name: t('玫红'), value: '#c52e6b' },
  { name: t('青绿'), value: '#008474' },
]
const accent = ref(accents[0])
const modes = [t('自动'), t('浅色'), t('深色')]
const mode = ref(modes[0])
const theme = computed(() => [undefined, 'light', 'dark'][modes.indexOf(mode.value)])
const solid = ref(false)
function reset() {
  mode.value = modes[0]
  accent.value = accents[0]
  solid.value = false
}
</script>

<template>
  <div class="desktop" :data-pome-theme="theme" :style="{'--p-accent':accent.value, '--p-toggle':accent.value}">
    <PGlass class="window" :material="solid ? 'opaque' : 'regular'">
      <div class="rail">
        <div class="traffic" aria-hidden="true"><i/><i/><i/></div>
        <strong>{{ t('我的工作台') }}</strong>
        <div class="views" role="group" :aria-label="t('工作台视图')">
          <button v-for="view in views" :key="view.id" :aria-pressed="active===view.id" @click="active=view.id">
            <component :is="view.icon" :size="18" aria-hidden="true"/>{{ view.title }}
          </button>
        </div>
        <div class="profile"><img src="/cover.svg" alt="" width="32" height="32"/> {{ t('林夏') }}</div>
      </div>
      <div class="pane">
        <template v-if="active==='tasks'">
          <div class="top">
            <h3>{{ t('我的作品集') }}</h3>
            <output>{{ complete }} / {{ tasks.length }}</output>
          </div>
          <PProgress :label="t('作品集进度')" :value="progress"/>
          <div ref="list" class="task-list">
            <PCheckbox v-for="(task,i) in tasks" :key="i" v-model="task.done">
              <span :class="{done:task.done}">{{ task.name }}</span>
            </PCheckbox>
          </div>
          <form @submit.prevent="addTask">
            <PInput v-model="draft" :placeholder="t('添加新任务')" :aria-label="t('添加新任务')" maxlength="60"/>
            <button type="submit" :aria-label="t('添加任务')" :disabled="!draft.trim()"><ArrowUp :size="18"/></button>
          </form>
        </template>
        <template v-else-if="active==='files'">
          <h3>{{ t('项目文件') }}</h3>
          <PSearchInput v-model="query" :label="t('搜索文件')" :placeholder="t('搜索文件')"/>
          <PTable :label="t('项目文件')" row-key="id" :rows="files" :columns :query compact>
            <template #cell-name="{row}"><span class="filename"><component :is="row.icon" :size="17" aria-hidden="true"/>{{ row.name }}</span></template>
            <template #cell-size="{row}">{{ row.size }} KB</template>
          </PTable>
        </template>
        <template v-else>
          <div class="top">
            <h3>{{ t('外观') }}</h3>
            <button class="link" @click="reset"><RotateCcw :size="15"/>{{ t('重置') }}</button>
          </div>
          <PSegmented class="modes" v-model="mode" :options="modes" :label="t('工作台主题')"/>
          <PSettingRow :title="t('降低透明度')"><PSwitch v-model="solid" :label="t('降低透明度')"/></PSettingRow>
          <div class="palette" role="group" :aria-label="t('工作台强调色')">
            {{ t('强调色') }}
            <div>
              <button v-for="color in accents" :key="color.value" :aria-label="color.name" :title="color.name"
                :style="{background:color.value}" :aria-pressed="accent.value===color.value" @click="accent=color">
                <Check v-if="accent.value===color.value" :size="17" :stroke-width="3"/>
              </button>
            </div>
          </div>
          <p>{{ t('外观调整仅作用于这个示例。') }}</p>
        </template>
      </div>
    </PGlass>
  </div>
</template>

<style scoped>
.desktop,.desktop * {box-sizing:border-box}
.views button,.top button,form button,.palette button {border:0;background:none;color:inherit;cursor:pointer;font:inherit;padding:0}
button:focus-visible {outline:2px solid var(--p-link);outline-offset:2px}
.top .link {display:flex;align-items:center;gap:6px;color:var(--p-link)}
.desktop {font:15px/1.5 var(--p-font);padding:clamp(46px,6vw,84px) 6%;border-radius:32px;background:#cde2ff url('/prism.svg') center/cover;box-shadow:var(--p-edge)}
[data-pome-theme=dark] .desktop:not([data-pome-theme=light]),.desktop[data-pome-theme=dark] {background-image:linear-gradient(115deg,#14257299,#08103188),url('/prism.svg')}
.window {width:min(100%,830px);margin:auto;display:grid;grid-template-columns:27% minmax(0,1fr);padding:0;overflow:hidden;box-shadow:0 32px 58px -22px #15346759,0 4px 12px #132c5914,var(--p-edge)}
.rail {padding:24px 16px;display:flex;flex-direction:column;gap:14px}
.traffic,.profile,.views button,.top,.filename,.palette,.palette div {display:flex;align-items:center;gap:10px}
.traffic {gap:7px;margin:0 6px 14px}
.traffic i {width:12px;height:12px;border-radius:50%;background:#ff5f58}
.traffic i:nth-child(2) {background:#ffbe2f}
.traffic i:last-child {background:#28c840}
.rail strong {font-size:13px;color:var(--p-muted);margin-left:10px}
.views {display:grid;gap:4px}
.views button {padding:11px 12px;border-radius:12px;font-weight:500;text-align:start}
.views button[aria-pressed=true] {background:var(--p-accent);color:#fff}
.views svg {flex:none}
.profile {margin:auto 0 0 9px;font-weight:550}
.profile img {border-radius:50%}
.pane {background:var(--p-surface);padding:32px clamp(24px,4vw,48px);min-width:0;min-height:390px}
h3 {margin:0;font-size:clamp(23px,2.1vw,30px);letter-spacing:-.035em;line-height:1.25}
.top,.palette {justify-content:space-between}
output {color:var(--p-muted);font-variant-numeric:tabular-nums}
.p-progress {margin:20px 0 12px}
.task-list {max-height:208px;overflow:auto;overscroll-behavior:contain;padding-inline:4px;margin-inline:-4px}
.task-list .p-check {justify-content:flex-start;width:100%;min-height:52px;border-bottom:1px solid var(--p-line);padding-block:6px;text-align:start}
.task-list span {overflow-wrap:anywhere}
.done {color:var(--p-muted);text-decoration:line-through}
form {position:relative;margin-top:20px}
form input {width:100%;padding-right:50px}
form button,.palette button {display:grid;place-items:center;width:30px;height:30px;color:#fff;border-radius:50%}
form button {position:absolute;top:50%;right:7px;transform:translateY(-50%);background:var(--p-accent)}
form button:disabled {background:var(--p-track);cursor:default}
.pane :deep(.p-search-input) {margin:18px 0;width:100%}
.filename {color:var(--p-text)}
.filename svg {color:var(--p-link)}
.pane .modes {display:grid;margin-top:26px}
.pane .modes :deep(span) {padding-inline:2px}
.pane .p-setting,.palette {min-height:70px;border-bottom:1px solid var(--p-line)}
.palette {font-weight:550;flex-wrap:wrap;padding-block:12px}
.pane p {font-size:14px;margin-top:20px;color:var(--p-muted)}
@media(hover:hover){.views button[aria-pressed=false]:hover {background:var(--p-glass)}}
@media(max-width:860px){
  .desktop {padding:38px 4%}
  .window {grid-template-columns:30% minmax(0,1fr)}
  .rail {padding:22px 10px}
  .views button {font-size:14px;padding-inline:9px}
}
@media(max-width:680px){
  .desktop {padding:22px 10px;border-radius:23px}
  .window {display:block;--p-glass-radius:18px}
  .traffic,.profile,.rail strong {display:none}
  .rail {padding:7px}
  .views {grid-template-columns:repeat(3,1fr)}
  .views button {justify-content:center;font-size:13px;padding:8px 0;gap:4px;flex-direction:column;text-align:center}
  .pane {padding:24px 16px;min-height:382px}
  .pane :deep(.p-table th),.pane :deep(.p-table td) {padding-inline:8px}
  .task-list .p-check {font-size:14px}
  .filename {gap:5px}
  .pane :deep(.p-table) {font-size:13px}
  .palette div {gap:6px}
}
</style>
