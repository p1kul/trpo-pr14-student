<script setup>
defineProps({ filters: Array, filter: String, query: String })
defineEmits(['change-filter', 'change-query'])
</script>
<template>
  <div class="panel controls">
    <label>Статус
      <select :value="filter" @change="$emit('change-filter', $event.target.value)">
        <option v-for="entry in filters" :key="entry.id" :value="entry.id">{{ entry.title }}</option>
      </select>
    </label>
    <label>Поиск
      <input :value="query" @input="$emit('change-query', $event.target.value)" placeholder="Название">
    </label>
  </div>
</template>
