<script setup>
import { ref, computed, onMounted } from 'vue'
import FilterPanel from './components/FilterPanel.vue'
import ItemList from './components/ItemList.vue'
import filters from './data/filters.json'
import states from './data/ui_states.json'
import { useItems } from './composables/useItems.js'
import { newItem } from './items.js'

const { items, filter, query, loading, error, mode, source, visibleItems, count, load: loadItems, changeSource: selectSource, remove, changeStatus } = useItems()
function load(value) { loadItems(value); formError.value = '' }
function changeSource(value) { selectSource(value); formError.value = '' }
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
  <header><h1>Каталог задач — практическая №14</h1></header>
  <main>
    <div class="panel controls">
      <label>Набор данных
        <select :value="source" @change="changeSource($event.target.value)">
          <option value="tasks">Задачи №12</option>
          <option value="items">Элементы №13</option>
          <option value="broken">Ошибочные данные №14</option>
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
