const collators = new Map()

export function tableRows(rows, columns, query, sort, locale = 'zh-CN') {
  const term = query.trim().toLowerCase()
  const filtered = term
    ? rows.filter((row) =>
        columns.some(({ key }) =>
          String(row[key] ?? '')
            .toLowerCase()
            .includes(term),
        ),
      )
    : rows
  const column = sort && columns.find((c) => c.key === sort.key && c.sortable)
  if (!column) return filtered

  if (!collators.has(locale)) collators.set(locale, new Intl.Collator(locale, { numeric: true, sensitivity: 'base' }))
  const collator = collators.get(locale)
  const sign = sort.order === 'asc' ? 1 : -1
  return [...filtered].sort((a, b) => {
    if (column.compare) return sign * column.compare(a, b)
    const x = a[column.key]
    const y = b[column.key]
    if (x == null || y == null) return Number(x == null) - Number(y == null)
    if (typeof x === 'number' && typeof y === 'number') return sign * (x - y)
    return sign * collator.compare(String(x), String(y))
  })
}

export function pageItems(n, end) {
  if (end <= 7) return Array.from({ length: end }, (_, i) => i + 1)
  if (n <= 4) return [1, 2, 3, 4, 5, 0, end]
  if (n >= end - 3) return [1, 0, end - 4, end - 3, end - 2, end - 1, end]
  return [1, 0, n - 1, n, n + 1, 0, end]
}
