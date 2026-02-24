import { defineStore } from 'pinia'

export const useObjectsStore = defineStore('objects', () => {
  const items = ref<unknown[]>([])
  const isPreloaderVisible = ref(false)

  function setItems(newItems: unknown[]) {
    items.value = newItems
  }

  function showPreloader() {
    isPreloaderVisible.value = true
  }

  function hidePreloader() {
    isPreloaderVisible.value = false
  }

  return {
    items,
    isPreloaderVisible,
    setItems,
    showPreloader,
    hidePreloader,
  }
})

