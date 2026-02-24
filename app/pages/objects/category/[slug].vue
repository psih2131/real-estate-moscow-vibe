<template>
  <div class="page page--objects-category">
    <h1>Категория объектов: {{ slug }}</h1>
    <!-- объекты категории -->
  </div>
</template>

<script setup>
const route = useRoute()
const slug = computed(() => route.params.slug)
</script>
