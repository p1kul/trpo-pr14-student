import { ref, computed } from 'vue'
import originalItems from '../data/items.json'
import migrationItems from '../data/migration/items.json'
import brokenItems from '../data/quality/broken_items.json'
import states from '../data/ui_states.json'
import { filterItems, normalizeItems, updateStatus } from '../items.js'

export function useItems() {
  const items = ref([])
  const filter = ref('all')
  const query = ref('')
  const loading = ref(true)
  const error = ref('')
  const mode = ref('success')
  const source = ref('items')
  const visibleItems = computed(() => filterItems(items.value, filter.value, query.value))
  const count = computed(() => visibleItems.value.length)

  function load(value) {
    mode.value = value
    loading.value = value === 'loading'
    error.value = value === 'error' ? states.find(state => state.state === 'error').message : ''
    let rows = migrationItems
    if (source.value === 'tasks') rows = originalItems
    if (source.value === 'broken') rows = brokenItems
    items.value = value === 'success' ? normalizeItems(rows) : []
    filter.value = 'all'
    query.value = ''
  }
  function changeSource(value) {
    source.value = value
    load('success')
  }
  function remove(id) { items.value = items.value.filter(item => item.id !== id) }
  function changeStatus(id, status) {
    items.value = updateStatus(items.value, id, status)
  }
  return { items, filter, query, loading, error, mode, source, visibleItems, count, load, changeSource, remove, changeStatus }
}
