<template>
  <div class="page page--docs">
    <h1>Документ: {{ id }}</h1>
    <!-- контент страницы (политика конфиденциальности и т.д.) -->
  </div>
</template>

<script setup>
const route = useRoute()
const id = computed(() => route.params.id)
</script>
