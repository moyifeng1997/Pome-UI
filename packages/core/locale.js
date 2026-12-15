const zh = {
  locale:'zh-CN', calendar:'日历', prevMonth:'上个月', nextMonth:'下个月',
  weekdays:[...'日一二三四五六'], month:(y,m) => y+'年'+(m+1)+'月',
  date:(y,m,d) => y+'年'+(m+1)+'月'+d+'日',
  prev:'上一页', next:'下一页', pagination:'分页', page:n => '第 '+n+' 页',
  table:'数据表格', scroll:'滚动区域', selectPage:'全选当前页', row:'选择行 ',
  total:(count,selected) => '共 '+count+' 条'+(selected ? ' · 已选 '+selected+' 条' : ''),
  rowKey:'行标识必须是唯一的数字或字符串', empty:'暂无数据', noResults:'没有匹配的结果',
  search:'搜索', clear:'清除搜索', loading:'加载中', required:'请填写此项',
  close:'关闭', dialog:'对话框', details:'详情', navigation:'导航', more:'更多操作',
  command:'搜索命令', noCommands:'没有匹配的命令', dismiss:'关闭提示',
}

const months = 'January February March April May June July August September October November December'.split(' ')
const en = {
  locale:'en-US', calendar:'Calendar', prevMonth:'Previous month', nextMonth:'Next month',
  weekdays:['Su','Mo','Tu','We','Th','Fr','Sa'], month:(y,m) => months[m]+' '+y,
  date:(y,m,d) => months[m]+' '+d+', '+y,
  prev:'Previous page', next:'Next page', pagination:'Pagination', page:n => 'Page '+n,
  table:'Data table', scroll:' scroll area', selectPage:'Select all on this page', row:'Select row ',
  total:(count,selected) => count+(count === 1 ? ' item' : ' items')+(selected ? ' · '+selected+' selected' : ''),
  rowKey:'Row keys must be unique strings or numbers', empty:'No data', noResults:'No results found',
  search:'Search', clear:'Clear search', loading:'Loading', required:'Please fill out this field.',
  close:'Close', dialog:'Dialog', details:'Details', navigation:'Navigation', more:'More actions',
  command:'Search commands', noCommands:'No matching commands', dismiss:'Dismiss notification',
}

export function messages(lang) {
  return /^en(?:-|$)/i.test(lang || globalThis.document?.documentElement.lang || '') ? en : zh
}
