export const elementsPackage = 'pome-ui-elements-0.4.0.tgz'

export const markup: Record<string, string> = {
  Navbar: `<pome-navbar label="资料导航" value="book"
  items='[{"value":"book","label":"文档"},{"value":"star","label":"收藏"}]'></pome-navbar>
<script>
  document.querySelector('pome-navbar').addEventListener('change', e => console.log(e.detail))
</script>`,
  Sidebar: `<pome-sidebar label="资料分区" value="home"
  items='[{"value":"home","label":"概览","icon":"⌂","color":"#1689ef"},{"value":"star","label":"个人收藏","icon":"★","color":"#ff9d12"},{"value":"files","label":"归档","icon":"▤","color":"#7f63e6"}]'></pome-sidebar>
<script>
  document.querySelector('pome-sidebar').addEventListener('change', e => console.log(e.detail))
</script>`,
  TabBar: `<pome-tab-bar label="工作区" value="home"
  items='[{"value":"home","label":"主页","icon":"⌂"},{"value":"star","label":"收藏","icon":"★"},{"value":"user","label":"账户","icon":"◎"}]'></pome-tab-bar>
<script>
  document.querySelector('pome-tab-bar').addEventListener('change', e => console.log(e.detail))
</script>`,
  Dock: `<pome-dock label="快速访问" value="music"
  items='[{"value":"music","label":"音乐","icon":"♫","color":"#ff3861"},{"value":"list","label":"清单","icon":"✓","color":"#13ae6a"},{"value":"mail","label":"邮件","icon":"✉","color":"#0a84ff"},{"value":"settings","label":"设置","icon":"⚙","color":"#74798b"}]'></pome-dock>
<script>
  document.querySelector('pome-dock').addEventListener('change', e => console.log(e.detail))
</script>`,
  Dropdown: `<pome-dropdown label="排序方式"
  items='[{"value":"date","label":"按时间"},{"value":"title","label":"按名称"},{"value":"size","label":"按大小"}]'></pome-dropdown>
<script>
  document.querySelector('pome-dropdown').addEventListener('choose', e => console.log(e.detail))
</script>`,
  Command: `<button onclick="document.querySelector('pome-command').showModal()">搜索命令</button>
<pome-command label="搜索操作"
  items='[{"value":"create","label":"新建项目","icon":"＋"},{"value":"files","label":"查看文件","icon":"▤"},{"value":"search","label":"搜索内容","icon":"⌕"}]'></pome-command>
<script>
  document.querySelector('pome-command').addEventListener('choose', e => console.log(e.detail))
</script>`,
  Toast: `<button onclick="document.querySelector('pome-toast').show('已保存到本机')">显示提示</button>
<pome-toast duration="3000"></pome-toast>`,
  Drawer: `<button onclick="document.querySelector('pome-drawer').showModal()">查看偏好</button>
<pome-drawer heading="通知偏好">
  <pome-switch label="接收更新" checked></pome-switch>
</pome-drawer>`,
  Button: '<pome-button>保存</pome-button>',
  Switch: '<pome-switch checked label="通知"></pome-switch>',
  Segmented: `<pome-segmented label="统计周期" options='["日","周","月"]' value="周"></pome-segmented>`,
  Input: '<pome-input label="姓名" placeholder="输入姓名"></pome-input>',
  Slider: '<pome-slider label="音量" value="60"></pome-slider>',
  Checkbox: '<pome-checkbox checked>接收通知</pome-checkbox>',
  Select: `<pome-select label="语言" options='["简体中文","English"]'></pome-select>`,
  Calendar: '<pome-calendar value="2026-12-15"></pome-calendar>',
  SettingRow: `<pome-setting-row heading="通知" description="接收更新">
  <pome-switch label="通知"></pome-switch>
</pome-setting-row>`,
  Glass: `<pome-glass material="thin" tint="blue" interactive>
  <strong>Liquid Glass</strong>
  <div>移动指针查看高光</div>
</pome-glass>`,
  Card: '<pome-card glass>山间漫步</pome-card>',
  Badge: '<pome-badge tone="green">已完成</pome-badge>',
  Avatar: '<pome-avatar name="小林"></pome-avatar>',
  Kbd: '<pome-kbd>⌘ K</pome-kbd>',
  Progress: '<pome-progress label="下载进度" value="72"></pome-progress>',
  Spinner: '<pome-spinner></pome-spinner>',
  Dialog: `<pome-button id="show">打开</pome-button>
<pome-dialog id="dialog" heading="提示" description="按 Esc 关闭"></pome-dialog>
<script>
  document.querySelector('#show').onclick = () => document.querySelector('#dialog').showModal()
</script>`,
  Tooltip: '<pome-tooltip text="添加收藏"><pome-button>收藏</pome-button></pome-tooltip>',
  Popover: `<pome-popover label="个人资料">
  <pome-button slot="trigger">我的账户</pome-button>
  个人工作空间
</pome-popover>`,
  Table: `<pome-search-input id="search" label="搜索"></pome-search-input>
<pome-table id="files" label="文件" selectable page-size="10"></pome-table>
<script>
  const table = document.querySelector('#files')
  table.columns = [
    { key: 'name', title: '名称', sortable: true },
    { key: 'size', title: '大小', sortable: true, render: v => v + ' MB' }
  ]
  table.rows = [{ id: 1, name: '设计规范', size: 8 }, { id: 2, name: '原型', size: 3 }]
  document.querySelector('#search').oninput = e => table.query = e.target.value
  table.addEventListener('selection-change', e => console.log(e.detail))
</script>`,
  Pagination: '<pome-pagination total="46" page-size="10" value="2"></pome-pagination>',
  SearchInput: '<pome-search-input label="搜索" placeholder="搜索项目"></pome-search-input>',
  Empty: '<pome-empty heading="暂无收藏" description="收藏的文件会出现在这里。"></pome-empty>',
  Skeleton: '<pome-skeleton width="140" height="14"></pome-skeleton>',
  Statistic: '<pome-statistic label="浏览量" value="12846"><small slot="suffix">次</small></pome-statistic>',
  Grid: `<pome-grid min-width="180" gap="12">
  <pome-card>第一项</pome-card>
  <pome-card>第二项</pome-card>
</pome-grid>`,
  Row: `<pome-row gutter="10">
  <pome-col span="8">左栏</pome-col>
  <pome-col span="16">右栏</pome-col>
</pome-row>`,
  Col: `<pome-row>
  <pome-col span="24" sm='{"span":12,"offset":6}'>居中</pome-col>
</pome-row>`,
  Stack: `<pome-stack direction="horizontal" gap="12" wrap>
  <pome-badge>设计</pome-badge>
  <pome-badge>开发</pome-badge>
</pome-stack>`,
  Split: '<pome-split><div slot="sidebar">侧栏</div>正文</pome-split>',
  Container: '<pome-container max-width="800" padding="24">居中内容</pome-container>',
}

export function htmlExample(name: string) {
  return '<script src="./pome.js"></script>\n' + markup[name]
}
