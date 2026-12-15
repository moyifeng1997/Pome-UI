import { setLanguage, isEnglish, t } from '../language'

setLanguage(localStorage.getItem('pome-lang') === 'en')
if (isEnglish) {
  for (const label of document.querySelectorAll('[data-en]')) label.textContent = label.dataset.en
}

export const columns = [
  {key:'name', title:t('文件名'), sortable:true},
  {key:'size', title:t('大小'), sortable:true, align:'right', render: size => size + ' MB'},
]
export const rows = [
  {id:1,name:t('设计规范.pdf'),size:12.5},
  {id:2,name:t('界面原型.fig'),size:8.2},
  {id:3,name:t('用户调研.xlsx'),size:2.4},
  {id:4,name:t('图标资源.zip'),size:36.1},
]
