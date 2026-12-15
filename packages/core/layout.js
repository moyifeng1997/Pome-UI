export function length(value) {
  return typeof value === 'number' ? Math.max(0, value) + 'px' : value
}

export function integer(value, min, max) {
  return Number.isFinite(value) ? Math.min(max, Math.max(min, Math.floor(value))) : min
}

export function columnStyles(props) {
  const values = {}
  let span = props.span
  let offset = props.offset
  for (const key of ['xs', 'sm', 'md', 'lg', 'xl']) {
    const size = props[key]
    if (typeof size === 'number') span = size
    else {
      span = size?.span ?? span
      offset = size?.offset ?? offset
    }
    const count = integer(span, 0, 24)
    values[`--p-${key}-span`] = count
    values[`--p-${key}-offset`] = integer(offset, 0, 24 - count)
    values[`--p-${key}-display`] = count ? 'block' : 'none'
  }
  return values
}

export function gridTracks(columns, minWidth) {
  return columns === 'auto'
    ? `repeat(auto-fit, minmax(min(100%, ${length(minWidth)}), 1fr))`
    : `repeat(${integer(columns, 1, 24)}, minmax(0, 1fr))`
}
