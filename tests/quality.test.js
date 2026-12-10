import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { filterItems, normalizeItems, updateStatus } from '../src/items.js'
import { repeatedFilter, mutateProp, indexKeys, unsafeTitles } from './baseline.js'
const read = name => JSON.parse(readFileSync(new URL('../src/data/quality/' + name, import.meta.url)))
const broken = read('broken_items.json')
const items = normalizeItems(broken)
for (const entry of read('bug_cases.json')) {
  test(entry.id + ': ' + entry.description, () => {
    if (entry.id === 'B01') {
      let calls = 0
      repeatedFilter(items, item => { calls++; return item.status === 'doing' })
      assert.equal(calls, items.length * 2)
      const list = filterItems(items, 'doing', '')
      assert.equal(list.length, 2)
    } else if (entry.id === 'B02') {
      const copy = { ...items[0] }
      mutateProp(copy)
      assert.equal(copy.status, 'done')
      const changed = updateStatus(items, items[0].id, 'done')
      assert.equal(changed[0].status, 'done')
      assert.equal(items[0].status, 'doing')
      const card = readFileSync(new URL('../src/components/ItemCard.vue', import.meta.url), 'utf8')
      assert.ok(card.includes("$emit('change-status'"))
      assert.ok(!card.includes('item.status ='))
    } else if (entry.id === 'B03') {
      assert.notEqual(indexKeys(items)[1][1], indexKeys(items.slice(1))[0][1])
      assert.equal(items[1].id, items.slice(1)[0].id)
      assert.match(readFileSync(new URL('../src/components/ItemList.vue', import.meta.url), 'utf8'), /:key="item.id"/)
    } else if (entry.id === 'B04') {
      assert.throws(() => unsafeTitles(broken), TypeError)
      assert.equal(items[1].title, 'Без названия')
      assert.equal(items[2].title, 'Без названия')
      assert.equal(filterItems(items, 'all', 'без').length, 2)
    } else assert.fail('Неизвестный сценарий')
  })
}
