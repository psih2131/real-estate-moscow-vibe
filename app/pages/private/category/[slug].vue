<template>
  <div class="page page--private-category">
    <h1>Категория: {{ slug }}</h1>
    <!-- объявления категории -->
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const slug = computed(() => route.params.slug as string)
</script>
