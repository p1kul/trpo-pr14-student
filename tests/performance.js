import { readFileSync } from 'node:fs'
import { performance } from 'node:perf_hooks'
import { filterItems } from '../src/items.js'
const cases = JSON.parse(readFileSync(new URL('../src/data/quality/performance_cases.json', import.meta.url)))
const size = cases.find(x => x.case === 'filter_1000').items
const switches = cases.find(x => x.case === 'rapid_filter_switch').switches
const items = Array.from({ length: size }, (_, i) => ({ id: i + 1, title: `Элемент ${i + 1}`, status: i % 2 ? 'doing' : 'new' }))
for (const entry of cases) {
  const rounds = entry.case === 'filter_1000' ? 1 : switches
  const repeats = 100
  function measure(before) {
    let total = 0
    const start = performance.now()
    for (let r = 0; r < repeats; r++) {
      for (let i = 0; i < rounds; i++) {
        const filter = i % 2 ? 'new' : 'doing'
        if (before) {
          total += filterItems(items, filter, '').length
          filterItems(items, filter, '')
        } else total += filterItems(items, filter, '').length
      }
    }
    return { ms: (performance.now() - start).toFixed(2), total }
  }
  // Число проходов не зависит от скорости компьютера. Время — дополнительный замер.
  const before = measure(true), after = measure(false)
  if (before.total !== after.total) throw new Error('Результаты отличаются')
  console.log(`${entry.case}: проходы ${rounds * 2} → ${rounds}; проверки записей ${rounds * size * 2} → ${rounds * size}; 100 повторов: ${before.ms} → ${after.ms} мс`)
}
