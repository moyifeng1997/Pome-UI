import { t } from '../language'
import { animate } from '@pome-ui/motion'
import React, { useState, useRef, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { columns, rows } from './files.js'

function App() {
  const table = useRef(null)
  const motion = useRef(null)
  function replay() {
    motion.current = animate(table.current, 'rise', { duration: 550 })
  }
  useEffect(() => () => motion.current?.cancel(), [])
  const [query, setQuery] = useState('')
  const [view,setView] = useState('all')
  const [small, setSmall] = useState(false)
  const [selected, setSelected] = useState([])
  return (
    <pome-card>
      <div className="surface-demo">
        <pome-glass material="thin" tint="blue" interactive><strong>Liquid Glass</strong> · React 19</pome-glass>
      </div>
      <pome-navbar label={t('文件类型')} value={view} onchange={e => setView(e.detail)}
        items={[{value:'all',label:t('全部')},{value:'pdf',label:'PDF'}]} />
      <div className="line">
        <pome-setting-row heading={t('只看小文件')}>
          <pome-switch label={t('只看小文件')} checked={small} onchange={e => setSmall(e.target.checked)} />
        </pome-setting-row>
        <pome-search-input label={t('搜索文件')} value={query} oninput={e => setQuery(e.target.value)} />
      </div>
      <div className="line">
        <output>React {t('已选择')} {selected.length} {t('项')}</output>
        <pome-button variant="secondary" onClick={replay}>{t('重播表格动画')}</pome-button>
      </div>
      <pome-table ref={table} label={t('文件列表')} selectable page-size="3" query={query}
        columns={columns} rows={rows.filter(r => (!small || r.size < 10) && (view === 'all' || r.name.endsWith('.pdf')))}
        selected={selected} onselection-change={e => setSelected(e.detail)} />
    </pome-card>
  )
}

createRoot(document.getElementById('demo')).render(<App />)
