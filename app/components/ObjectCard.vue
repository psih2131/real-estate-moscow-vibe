<template>
  <article class="object-card">
    <NuxtLink :to="`/objects/${id}`" class="object-card__image-wrap">
      <img
        :src="image"
        :alt="title"
        class="object-card__image"
        loading="lazy"
      >
      <div v-if="tags?.length" class="object-card__tags">
        <span
          v-for="(tag, i) in tags"
          :key="i"
          class="object-card__tag"
          :class="{ 'object-card__tag--highlight': isHighlightTag(tag) }"
        >
          {{ tag }}
        </span>
      </div>
      <button
        type="button"
        class="object-card__favorite"
        aria-label="В избранное"
        :class="{ 'object-card__favorite--active': isFavorite }"
        @click.prevent="toggleFavorite"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
        </svg>
      </button>
    </NuxtLink>
    <div class="object-card__body">
      <div class="object-card__top">
        <div class="object-card__info">
          <h3 class="object-card__title">
            <NuxtLink :to="`/objects/${id}`" class="object-card__title-link">{{ title }}</NuxtLink>
          </h3>
          <p class="object-card__location">{{ location }}</p>
        </div>
        <p v-if="price" class="object-card__price">{{ price }}</p>
      </div>

      <ul v-if="apartments?.length" class="object-card__apartments">
        <li
          v-for="(apt, i) in apartments"
          :key="i"
          class="object-card__apartment"
        >
          <span class="object-card__apartment-info">{{ apt.rooms }}-комнатная от {{ apt.areaMin }} м²</span>
          <span class="object-card__apartment-price">{{ apt.price }}</span>
        </li>
      </ul>

      <p v-if="description" class="object-card__description">{{ description }}</p>
    </div>
  </article>
</template>

<script setup lang="ts">
export interface ApartmentPrice {
  rooms: number
  areaMin: number
  price: string
}

defineProps<{
  id: string | number
  image: string
  title: string
  location: string
  price?: string
  tags?: string[]
  apartments?: ApartmentPrice[]
  description?: string
}>()

const isFavorite = ref(false)

function isHighlightTag(tag: string) {
  return /скидка/i.test(tag)
}

function toggleFavorite() {
  isFavorite.value = !isFavorite.value
}
</script>
