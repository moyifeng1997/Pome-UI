import { t } from './language'

export const layoutEntries = [
  ['Grid', '自适应网格', '根据容器宽度和最小列宽自动分栏，也可以指定固定列数。适合卡片列表和图库。'],
  ['Row', '栅格行', '把容器分成 24 份，配合 PCol 控制比例与间距。每行超过 24 份时自动换行。'],
  ['Col', '栅格列', '按所在 PRow 的宽度调整跨度和偏移。未指定的属性继承较窄断点的设置。'],
  ['Stack', '堆叠', '统一排列一组组件的间距和对齐方式。适合工具栏、按钮组与表单。'],
  ['Split', '双栏布局', '侧栏与正文并排，容器宽度不足以容纳两栏和间距时，侧栏移到正文上方。'],
  ['Container', '居中容器', '控制内容最大宽度和两侧留白，适合页面主体与阅读区域。'],
]

export const dataEntries = [
  ['Table', '数据表格', '点击列标题切换升序、降序和原始顺序。表头复选框只选择当前页，翻页和筛选时保留选择。'],
  ['Pagination', '分页', '按数据总数与每页条数生成页码，数据减少时自动回到有效页。'],
  ['SearchInput', '搜索框', '输入查询条件，按 Esc 或点击清除按钮清空内容。'],
  ['Empty', '空状态', '在列表为空或搜索无结果时展示提示和操作。'],
  ['Skeleton', '骨架屏', '在内容加载期间预留空间，支持矩形、圆形和减少动态效果偏好。'],
  ['Statistic', '统计数值', '按地区格式显示数值，支持小数位数、前缀和单位。'],
]

export const navigationEntries = [
  ['Navbar', '顶部导航', '组合标题、页面入口和工具操作。'],
  ['Sidebar', '侧边栏', '以纵向列表切换分区，可搭配图标和键盘导航。'],
  ['TabBar', '底部导航', '在主要视图间快速切换，适合移动端。'],
  ['Dock', '程序坞', '通过带有当前页标记的图标快速访问常用功能。'],
]

const entries = [
  ['Button', '按钮', '触发操作，支持加载、禁用和三种外观。'],
  ['Switch', '开关', '切换一个独立的开关状态。'],
  ['Segmented', '分段选择器', '在一组互斥的选项之间切换。'],
  ['Input', '输入框', '输入和编辑文本，支持原生 input 属性。'],
  ['Slider', '滑块', '在指定范围内连续调节数值。'],
  ['Checkbox', '复选框', '选择或取消一个选项。'],
  ['Select', '下拉选择', '从列表中选择一项，使用系统原生菜单。'],
  ['Calendar', '日历', '按月浏览日期，选择本地日期。'],
  ['SettingRow', '设置行', '组合标签、说明文字与操作控件。'],
  ['Card', '卡片', '容纳相关内容，可开启半透明玻璃效果。'],
  ['Glass', '玻璃容器', '支持五档玻璃材质、染色和跟随指针的高光。系统要求降低透明度时自动切换为实色。'],
  ['Badge', '徽标', '标记内容的状态或分类。'],
  ['Avatar', '头像', '展示用户图片，图片缺失时显示名称缩写。'],
  ['Kbd', '快捷键', '在界面中展示按键组合。'],
  ['Progress', '进度条', '展示任务的完成百分比。'],
  ['Spinner', '加载指示器', '表示正在执行耗时不确定的操作。'],
  ['Dialog', '对话框', '需要用户集中注意力时打开模态窗口。'],
  ['Tooltip', '文字提示', '悬停或使用键盘聚焦按钮查看提示。'],
  ['Popover', '气泡卡片', '在触发元素附近展开补充内容。'],
  ...dataEntries,
  ...layoutEntries,
  ...navigationEntries,
  ['Command', '命令面板', '输入关键词筛选命令，使用上下方向键选中并按回车执行。'],
  ['Dropdown', '下拉菜单', '在触发器旁展开操作列表，支持键盘选择和自动定位。'],
  ['Toast', '轻提示', '展示操作结果，悬停时暂停自动关闭。'],
  ['Drawer', '抽屉', '从左右或底部打开详情面板，支持 Esc 关闭。'],
]
export const directory = entries.map(([name, title, description]) => ({
  name, zh: title,
  get title() { return t(title) },
  get description() { return t(description) },
}))
export const version = '0.6.0'
export const tarball = `pome-ui-vue-${version}.tgz`
export const elementsPackage = 'pome-ui-elements-0.4.0.tgz'
