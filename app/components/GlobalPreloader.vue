<template>
  <transition name="global-preloader-fade">
    <div
      v-if="isVisible"
      class="global-preloader"
    >
      <div class="global-preloader__spinner">
        <div class="global-preloader__circle" />
      </div>
    </div>
  </transition>
</template>

<script setup lang="ts">
import { useObjectsStore } from '~/stores/objects'

const store = useObjectsStore()

const isVisible = computed(() => store.isPreloaderVisible)
</script>

