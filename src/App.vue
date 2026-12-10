<script setup>
import { ref, computed, onMounted } from 'vue'
import FilterPanel from './components/FilterPanel.vue'
import ItemList from './components/ItemList.vue'
import filters from './data/filters.json'
import states from './data/ui_states.json'
import originalItems from './data/items.json'
import migrationItems from './data/migration/items.json'
import { filterItems, normalizeItems, newItem } from './items.js'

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
  const rows = source.value === 'tasks' ? originalItems : migrationItems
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
  const item = items.value.find(item => item.id === id)
  if (item) item.status = status
}
const title = ref('')
const status = ref('new')
const priority = ref(1)
const formError = ref('')
const itemFilters = computed(() => filters.filter(entry => entry.id !== 'all'))
function add() {
  const item = newItem(items.value, title.value, status.value, priority.value)
  if (!item) { formError.value = 'Введите название'; return }
  items.value.push(item)
  title.value = ''
  formError.value = ''
}
onMounted(() => load('success'))
</script>
<template>
  <header><h1>Каталог задач — практическая №13</h1></header>
  <main>
    <div class="panel controls">
      <label>Набор данных
        <select :value="source" @change="changeSource($event.target.value)">
          <option value="tasks">Задачи №12</option>
          <option value="items">Элементы №13</option>
        </select>
      </label>
      <label>Проверка состояния
        <select :value="mode" @change="load($event.target.value)">
          <option v-for="state in states" :key="state.state" :value="state.state">{{ state.state }}</option>
        </select>
      </label>
      <button @click="load('success')">Восстановить данные</button>
    </div>
    <p v-if="loading" class="panel" role="status">Загрузка...</p>
    <p v-else-if="error" class="panel error" role="alert">{{ error }}</p>
    <template v-else>
      <form class="panel" @submit.prevent="add">
        <h2>Добавить задачу</h2>
        <div class="controls">
          <label>Название <input v-model="title" placeholder="Новая задача" :aria-invalid="!!formError"></label>
          <label>Статус
            <select v-model="status"><option v-for="entry in itemFilters" :key="entry.id" :value="entry.id">{{ entry.title }}</option></select>
          </label>
          <label>Приоритет <select v-model.number="priority"><option :value="1">1</option><option :value="2">2</option><option :value="3">3</option></select></label>
          <button type="submit">Добавить</button>
        </div>
        <p v-if="formError" class="error" role="alert">{{ formError }}</p>
      </form>
      <FilterPanel :filters="filters" :filter="filter" :query="query" @change-filter="filter = $event" @change-query="query = $event" />
      <p>Найдено: {{ count }} из {{ items.length }}</p>
      <p v-if="count === 0" class="panel">Нет записей</p>
      <ItemList v-else :items="visibleItems" :filters="itemFilters" @remove="remove" @change-status="changeStatus" />
    </template>
  </main>
</template>
