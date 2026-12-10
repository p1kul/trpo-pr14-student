<script setup>
defineProps({ item: Object, filters: Array })
defineEmits(['remove', 'change-status'])
</script>
<template>
  <article class="card">
    <h3>{{ item.title }}</h3>
    <p>Приоритет: {{ item.priority }}</p>
    <label>Статус
      <select :value="item.status" @change="$emit('change-status', item.id, $event.target.value)">
        <option v-for="entry in filters" :key="entry.id" :value="entry.id">{{ entry.title }}</option>
      </select>
    </label>
    <p><button @click="$emit('remove', item.id)">Удалить</button></p>
  </article>
</template>
