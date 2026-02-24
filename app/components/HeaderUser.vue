<template>
  <div ref="rootRef" class="header-user">
    <button
      type="button"
      class="header-user__trigger"
      aria-haspopup="true"
      :aria-expanded="isOpen"
      @click="isOpen = !isOpen"
    >
      <img
        :src="avatarSrc"
        alt="Аватар"
        class="header-user__avatar"
        width="40"
        height="40"
      >
      <div class="header-user__info">
        <span class="header-user__name">Иван Иванов</span>
        <span class="header-user__email">ivan@mail.ru</span>
      </div>
      <span class="header-user__chevron" :class="{ 'header-user__chevron--open': isOpen }">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </span>
    </button>

    <Transition name="header-user-dropdown">
      <div v-show="isOpen" class="header-user__dropdown">
        <nav class="header-user__nav">
          <NuxtLink to="/cabinet" class="header-user__link" @click="close">Кабинет</NuxtLink>
          <NuxtLink to="/settings" class="header-user__link" @click="close">Настройки</NuxtLink>
          <button type="button" class="header-user__link header-user__link--action" @click="onLogout">Выйти</button>
        </nav>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
// Файл положи в frontend/public/images/user1.jpg
import avatarSrc from '@/assets/images/user1.jpg'


const isOpen = ref(false)
const rootRef = ref<HTMLElement | null>(null)

function close() {
  isOpen.value = false
}

function onLogout() {
  close()
  // TODO: логика выхода
}

function handleClickOutside(event: MouseEvent) {
  if (rootRef.value && !rootRef.value.contains(event.target as Node)) {
    isOpen.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})
onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})
</script>
