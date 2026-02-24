<template>
  <header class="header">
    <div class="container header__inner">
      <NuxtLink to="/" class="header__logo">
        <span class="header__logo-icon">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
            <polyline points="9 22 9 12 15 12 15 22" />
          </svg>
        </span>
        <span class="header__logo-text">Удобный Дом</span>
      </NuxtLink>

      <nav class="header__nav">
        <NuxtLink to="/" class="header__nav-link" :class="{ 'header__nav-link--active': isActive('/') }">Главная</NuxtLink>
        <NuxtLink to="/objects" class="header__nav-link" :class="{ 'header__nav-link--active': isActive('/objects') }">Новостройки</NuxtLink>
        <NuxtLink to="/private" class="header__nav-link" :class="{ 'header__nav-link--active': isActive('/private') }">Частный сектор</NuxtLink>
        <NuxtLink to="/blog" class="header__nav-link" :class="{ 'header__nav-link--active': isActive('/blog') }">Блог</NuxtLink>
      </nav>

      <div class="header__search">
        <span class="header__search-icon">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </span>
        <input
          v-model="searchQuery"
          type="text"
          class="header__search-input"
          placeholder="Искать что угодно..."
        />
        <button type="button" class="header__search-clear" aria-label="Очистить" @click="searchQuery = ''">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>

      <div class="header__actions">
        <button type="button" class="header__action-btn" aria-label="Сообщения">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
        </button>
        <button type="button" class="header__action-btn" aria-label="Уведомления">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
            <path d="M13.73 21a2 2 0 0 1-3.46 0" />
          </svg>
        </button>
        <HeaderUser />
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
const route = useRoute()
const searchQuery = ref('')

function isActive(path: string) {
  if (path === '/') return route.path === '/'
  return route.path.startsWith(path)
}
</script>
