<template>
  <div class="page page--blog-post">
    <h1>Пост: {{ slug }}</h1>
    <!-- контент поста -->
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const slug = computed(() => route.params.slug as string)
</script>
