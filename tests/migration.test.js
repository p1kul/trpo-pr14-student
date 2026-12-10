import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { normalizeItems, filterItems, newItem } from '../src/items.js'
const read = name => JSON.parse(readFileSync(new URL('../src/data/migration/' + name, import.meta.url)))
test('Данные №13: 5 активных, 5 неактивных', () => {
  const items = normalizeItems(read('items.json'))
  assert.equal(filterItems(items, 'doing', '').length, 5)
  assert.equal(filterItems(items, 'new', '').length, 5)
})
for (const entry of read('edge_cases.json')) {
  test(entry.case, () => {
    const items = normalizeItems(entry.items)
    if (entry.case === 'empty_list') assert.equal(filterItems(items, 'all', '').length, 0)
    else { assert.equal(items[0].status, 'new'); assert.equal(items[0].priority, 1) }
  })
}
test('Пустой ввод после миграции', () => assert.equal(newItem([], ' ', 'new', 1), null))
