# Практическая работа №13 — Composition API
Vue 3, Vite, JS, CSS. Ветка `composition-api` создана от №12; `main` и тег `pr12-options` сохраняют Options API. В приложении два исходных набора: задачи №12 и элементы №13. `active=true` → «В работе», false/отсутствие → «Новые»; приоритет по умолчанию 1. Поиск, фильтрация, добавление, удаление, смена статуса и состояния сохранены.

Node.js 22.12+ и npm. Из корня проекта:

```bash
npm install
npm run dev
```
Открыть адрес из терминала (обычно http://localhost:5173). Сборка: `npm run build`.

Карта из migration_map.csv:

| Options API (№12) | Composition API (№13) |
|---|---|
| data: items | ref([]) в useItems |
| computed: visibleItems | computed(() => filterItems(...)) |
| methods: remove | function remove(id) |
| mounted | onMounted(() => load('success')) |
| props: item | defineProps в ItemCard |
| emits: remove | defineEmits в ItemCard |

`useItems` объединяет загрузку, состояние и фильтрацию без HTML; форму оставили в App, чтобы не складывать всё в один setup. `npm test` проверяет исходные сценарии №12 и edge_cases.json. Для ручного сравнения выберите «Задачи №12» и повторите docs/checklist.md в обеих ветках; в №13 также проверьте 10 элементов и по 5 на new/doing.
Проверка сборки и Console требует установки npm-зависимостей: в среде подготовки реестр npm недоступен. Сборка/браузер не проверены.
