export function filterItems(items, filter, query) {
  const text = query.trim().toLowerCase()
  return items.filter(item => (filter === 'all' || item.status === filter) && item.title.toLowerCase().includes(text))
}

export function normalizeItems(rows) {
  return rows.map(item => ({
    id: item.id,
    title: typeof item.title === 'string' && item.title.trim() ? item.title.trim() : 'Без названия',
    status: item.status ?? (item.active === true ? 'doing' : 'new'),
    priority: item.priority ?? 1
  }))
}

export function newItem(items, title, status, priority) {
  if (!title.trim()) return null
  const id = Math.max(0, ...items.map(item => item.id)) + 1
  return { id, title: title.trim(), status, priority: Number(priority) }
}

export function updateStatus(items, id, status) {
  return items.map(item => item.id === id ? { ...item, status } : item)
}
