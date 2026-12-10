// Изолированные примеры дефектов из bug_cases.json (не код интерфейса №13).
export function repeatedFilter(items, predicate) {
  const count = items.filter(predicate).length
  const list = items.filter(predicate)
  return { count, list }
}
export function mutateProp(item) { item.status = 'done' }
export function indexKeys(items) { return items.map((item, index) => [item.id, index]) }
export function unsafeTitles(items) { return items.map(item => item.title.toLowerCase()) }
