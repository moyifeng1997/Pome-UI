type Field = [name: string, type: string, usage: string]
const label: Field = ['label', 'string', '必填，辅助技术读取的名称']
const disabled: Field = ['disabled', 'boolean', '默认 false，设为 true 禁用交互']
const bool: Field = ['v-model', 'boolean', '默认 false']
const options: Field[] = [
  ['v-model', 'string', '必填，当前选择的值'],
  ['options', 'string[]', '必填，选项文字需唯一'],
  label,
]

const alignment: Field[] = [
  ['align', 'start | center | end | stretch | baseline', '交叉轴对齐方式'],
  ['justify', 'start | center | end | space-between | space-around | space-evenly', '主轴对齐方式'],
]
const gap: Field = ['gap', 'number | string', '默认 16px，数字按 px 处理，也支持 CSS 长度']
const rowGap: Field = ['rowGap', 'number | string', '行间距，默认与列间距相同']

const itemList: Field = ['items', 'PomeItem[]', '每项包含唯一的 value 和 label，可选 icon、color、disabled、keywords']
const material: Field[] = [
  ['material','ultra-thin | thin | regular | thick | opaque','依次为超薄、轻薄、标准、厚实和实色。默认 regular'],
  ['tint','neutral | blue | violet | rose | mint','默认 neutral，保留背景原色'],
  ['interactive','boolean','启用跟随指针的高光，默认为 false。实色或减弱动态效果时关闭'],
]
const navigation: Field[] = [
  ['v-model', 'string', '当前项的 value，点击时同时触发 change 事件'],
  itemList, label, ['#icon', '{ item }', '自定义图标，原生标签使用 slot="icon-选项值"'],
]
const open: Field = ['v-model:open', 'boolean', '控制显示，关闭时触发 close 事件']
const choose: Field = ['@choose', '(value: string) => void', '返回选中动作的 value']
export const api: Record<string, Field[]> = {
  Sidebar: navigation,
  TabBar: [...navigation,...material],
  Dock: [...navigation, ...material, ['--p-dock-size', 'CSS 长度', '图标尺寸，默认 46px']],
  Navbar: [...navigation, ...material, ['heading', 'string', '导航标题'], ['#start / #default', 'slot', '放置前后操作']],
  Command: [open, itemList, label, choose],
  Dropdown: [itemList, label, choose, ['#default','slot','自定义触发器内容']],
  Drawer: [open, ['heading','string','面板标题'], ['side','left | right | bottom','默认 right'], ['#default','slot','面板内容']],
  Toast: [open, ['message','string','提示内容'], ['duration','number','默认 3000 毫秒，0 需要手动关闭']],
  Table: [
    label,
    ['rows', 'T[]', '必填，传入全部本地数据，排序不会修改原数组'],
    ['columns', 'TableColumn<T>[]', '必填，每列提供 key 和 title，可选 width、align、sortable、compare(a, b)'],
    ['rowKey', 'keyof T | (row) => string | number', '必填，唯一且稳定的行标识字段或函数'],
    ['query', 'string', '按列的原始值搜索，忽略大小写，搜索词变化时回到第一页'],
    ['pageSize', 'number', '每页行数，省略或设为 0 时显示全部'],
    ['v-model:page', 'number', '从 1 开始，排序和每页条数变化时重置'],
    ['v-model:sort', 'TableSort | null', '排序对象含 key 和 order，order 为 asc 或 desc，null 恢复原始顺序'],
    ['selectable', 'boolean', '启用行选择，表头全选仅影响当前页'],
    ['v-model:selected', 'TableKey[]', '跨页保留的行标识，永久删除数据后由调用方清理'],
    ['loading', 'boolean', '加载期间显示骨架屏并禁用排序和选择'],
    ['compact / striped', 'boolean', '紧凑行高与隔行底色'],
    ['maxHeight', 'number | string', '限制表格高度，表头随内部滚动固定'],
    ['#cell-{key}', '{ row, column, value }', '自定义对应列的单元格，例如 #cell-status'],
    ['#empty', 'slot', '自定义空状态和搜索无结果时的内容'],
  ],
  Pagination: [
    ['v-model', 'number', '当前页，从 1 开始'],
    ['total', 'number', '必填，记录总数'],
    ['pageSize', 'number', '每页条数，默认 10'],
    ['label', 'string', '默认“分页”，用于区分多个分页区域'], disabled,
  ],
  SearchInput: [
    ['v-model', 'string', '当前搜索词'], label,
    ['placeholder', 'string', '默认“搜索”'], disabled,
  ],
  Empty: [
    ['title', 'string', '默认“暂无数据”'], ['description', 'string', '补充说明'],
    ['#icon', 'slot', '自定义图标'], ['默认插槽', 'slot', '操作按钮等附加内容'],
  ],
  Skeleton: [
    ['width / height', 'number | string', '宽度默认 100%，高度默认 14px'],
    ['circle', 'boolean', '使用高度作为圆形的直径'],
  ],
  Statistic: [
    ['label', 'string', '必填，统计名称'], ['value', 'number', '必填，数值'],
    ['precision', 'number', '小数位数 0 到 20，默认 0'], ['locale', 'string', '默认 zh-CN'],
    ['#prefix / #suffix', 'slot', '金额符号、单位等'], ['默认插槽', 'slot', '附加内容'],
  ],
  Grid: [
    ['columns', "'auto' | number", '默认 auto，固定列数可选 1 到 24'],
    ['minWidth', 'number | string', '默认 240px，仅自动模式生效，窄于该值时单列收缩'],
    gap, rowGap,
    ['默认插槽', 'slot', '每个直接子元素占一个网格'],
  ],
  Row: [
    ['gutter', 'number | string', '列间距，默认 16px'], rowGap, ...alignment,
    ['默认插槽', 'slot', '放置 PCol 组件'],
  ],
  Col: [
    ['span', 'number', '默认 24，取值 0 到 24，0 隐藏此列'],
    ['offset', 'number', '默认 0，列前留空，最多为 24 减去跨度'],
    ['xs / sm / md / lg / xl', 'number | { span?, offset? }', '起点依次为 0、480、768、1024、1280px，按行宽计算'],
    ['默认插槽', 'slot', '列内容，可嵌套 PRow'],
  ],
  Stack: [
    ['direction', 'vertical | horizontal', '默认 vertical，纵向排列'],
    ['gap', 'number | string', '默认 12px'],
    ['wrap', 'boolean', '默认 false，设为 true 允许换行'], ...alignment,
  ],
  Split: [
    ['sidebarWidth', 'number | string', '侧栏基准宽度，默认 240px'],
    ['minContent', 'number | string', '正文换行前最小宽度，默认 420px'],
    ['gap', 'number | string', '默认 20px'],
    ['#sidebar', 'slot', '侧栏区域'], ['默认插槽', 'slot', '正文区域'],
  ],
  Container: [
    ['maxWidth', 'number | string', '默认 1200px，包含内边距'],
    ['padding', 'number | string', '水平内边距，默认随父级宽度在 16px 到 40px 间变化'],
  ],
  Button: [
    ['variant', 'primary | secondary | danger', '默认 primary，控制按钮外观'],
    ['loading', 'boolean', '默认 false，加载时自动禁用'],
    disabled,
    ['默认插槽', 'slot', '图标或按钮文字'],
  ],
  Switch: [bool, label, disabled],
  Segmented: options,
  Select: options,
  Input: [
    ['v-model', 'string', '默认为空字符串'],
    ['原生属性', 'input', '可传入 placeholder、aria-label、disabled 等'],
  ],
  Slider: [
    ['v-model', 'number', '默认 0，表示当前数值'],
    ['min / max', 'number', '默认 0 和 100'],
    ['step', 'number', '默认 1，控制每次调节的幅度'],
    label, disabled,
  ],
  Checkbox: [bool, disabled, ['label', 'string', '无文字时提供辅助名称'], ['indeterminate', 'boolean', '半选状态'], ['默认插槽', 'slot', '复选框文字']],
  Calendar: [['v-model', 'Date', '默认今天，选择后返回当地时间零点']],
  SettingRow: [
    ['title', 'string', '必填，设置项名称'],
    ['description', 'string', '可选，标题下方的说明'],
    ['#icon', 'slot', '左侧图标'],
    ['默认插槽', 'slot', '右侧操作控件'],
  ],
  Glass: [...material,
    ['--p-glass-radius','CSS 长度','圆角，默认 24px'],
    ['--p-glass-padding','CSS 长度','内边距，默认 20px'],
    ['默认插槽','slot','容器内容'],
  ],
  Card: [...material, ['glass', 'boolean', '默认 false，开启或传入 material 即启用玻璃样式'], ['默认插槽', 'slot', '卡片内容']],
  Badge: [['tone', 'blue | green | red', '默认 blue'], ['默认插槽', 'slot', '徽标文字']],
  Avatar: [['name', 'string', '必填，取前两个字符作为备用头像'], ['src', 'string', '可选，图片地址']],
  Kbd: [['默认插槽', 'slot', '快捷键文字或符号']],
  Progress: [['value', 'number', '必填，取值范围 0 到 100'], label],
  Spinner: [['aria-label', 'string', '默认为“加载中”']],
  Dialog: [
    ['v-model:open', 'boolean', '默认 false，控制弹窗显示'],
    ['title', 'string', '必填，对话框标题'],
    ['description', 'string', '必填，说明当前操作'],
    ['默认插槽', 'slot', '对话框内容和操作按钮'],
  ],
  Tooltip: [['text', 'string', '必填，浮层提示内容'], ['默认插槽', 'slot', '单个可聚焦的触发元素']],
  Popover: [label, ['#trigger', 'slot', '单个触发按钮'], ['默认插槽', 'slot', '气泡内容']],
}
