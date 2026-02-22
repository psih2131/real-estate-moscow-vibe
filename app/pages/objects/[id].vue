<template>
  <div class="page page--object-detail">
    <h1>ЖК: {{ id }}</h1>
    <!-- карточка одного ЖК -->
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const id = computed(() => route.params.id as string)
</script>
