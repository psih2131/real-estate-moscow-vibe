<template>
  <div class="page page--private-detail">
    <h1>Объект: {{ id }}</h1>
    <!-- карточка объявления -->
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const id = computed(() => route.params.id as string)
</script>
