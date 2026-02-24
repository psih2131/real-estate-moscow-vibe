<template>
  <div class="page page--objects-index objects-page">
    <section class="objects-filter">
      <div class="container objects-filter__inner">
        <PriceRangeFilter
          v-model:min="priceFilter.min"
          v-model:max="priceFilter.max"
          :max-limit="50"
        />
        <div class="objects-filter__search">
          <label class="objects-filter__label" for="filter-search">Поиск</label>
          <span class="objects-filter__search-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </span>
          <input
            id="filter-search"
            v-model="filters.search"
            type="text"
            class="objects-filter__search-input"
            placeholder="Название ЖК, застройщик..."
          >
        </div>
        <div class="objects-filter__actions">
          <label class="objects-filter__label objects-filter__label--hidden">Фильтр</label>
          <div class="objects-filter__btns">
            <button
              v-if="filterQuery"
              type="button"
              class="objects-filter__reset"
              aria-label="Сбросить фильтр"
              @click="resetFilter"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
            <button type="button" class="objects-filter__btn" @click="applyFilter">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="4" y1="21" x2="4" y2="14" />
                <line x1="4" y1="10" x2="4" y2="3" />
                <line x1="12" y1="21" x2="12" y2="12" />
                <line x1="12" y1="8" x2="12" y2="3" />
                <line x1="20" y1="21" x2="20" y2="16" />
                <line x1="20" y1="12" x2="20" y2="3" />
                <line x1="1" y1="14" x2="7" y2="14" />
                <line x1="9" y1="8" x2="15" y2="8" />
                <line x1="17" y1="16" x2="23" y2="16" />
              </svg>
              Фильтр
            </button>
          </div>
        </div>
      </div>
    </section>

    <div class="container">
      <header class="objects-head">
        <div>
          <h1 class="objects-head__title">Новостройки</h1>
          <p class="objects-head__count">Найдено {{ objects.length }} объектов</p>
          <p v-if="fetchError" class="objects-head__error">Не удалось загрузить список. Проверьте консоль и что Strapi запущен, в админке выданы права find для object-lists.</p>
        </div>
        <div class="objects-head__sort">
          <select v-model="sortBy" class="objects-head__sort-select">
            <option value="default">По умолчанию</option>
            <option value="price-asc">Цена: по возрастанию</option>
            <option value="price-desc">Цена: по убыванию</option>
          </select>
        </div>
      </header>

      <div class="objects-grid">
        <ObjectCard
          v-for="item in objects"
          :key="item.id"
          :id="item.id"
          :image="item.image"
          :title="item.title"
          :location="item.location"
          :price="item.price"
          :tags="item.tags"
          :apartments="item.apartments"
          :description="item.description"
        />
      </div>

      <div v-if="hasMore" class="objects-load">
        <button type="button" class="objects-load__btn" @click="loadMore">
          Загрузить ещё ({{ remainingCount }})
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useObjectsStore } from '~/stores/objects'

const PAGE_SIZE = 2

const config = useRuntimeConfig()
const isDev = config.public.devMod === true || config.public.devMod === 'true'
const baseUrl = isDev ? config.public.backUrlDev : config.public.backUrlProd

const objects = ref([])
const fetchError = ref(null)
const currentPage = ref(1)
const totalCount = ref(0)
const hasMore = ref(false)
const filterQuery = ref('')
const priceFilter = reactive({ min: null, max: null })

const objectsStore = useObjectsStore()

function buildUrl(page, filterPart = '') {
  let url = `${baseUrl}api/object-lists?pagination[page]=${page}&pagination[pageSize]=${PAGE_SIZE}&populate=*`
  if (filterPart) {
    url += '&' + filterPart
  }
  return url
}

function parseRoomsFromName(name) {
  const m = name.match(/^(\d+)/)
  return m && m[1] ? parseInt(m[1], 10) : 1
}

function mapApiItems(raw) {
  const urlBase = baseUrl.replace(/\/$/, '')
  return raw.map((item) => {
    const imgUrl = item.cardImage?.url ? `${urlBase}${item.cardImage.url}` : ''
    const tags = []
    if (item.discount) tags.push(`Скидка ${item.discount}`)
    const apartments = (item.apartmentPrices ?? []).map((ap) => ({
      rooms: parseRoomsFromName(String(ap.name ?? '')),
      areaMin: ap.area ?? 0,
      price: ap.price ?? '',
    }))
    return {
      id: item.documentId,
      image: imgUrl,
      title: item.title ?? '',
      location: [item.address, item.metro].filter(Boolean).join(', ') || '—',
      price: item.price ?? '',
      tags,
      apartments,
      description: item.shortDescription ?? '',
    }
  })
}

async function fetchPage(page) {
  const start = Date.now()
  objectsStore.showPreloader()
  try {
    const res = await $fetch(buildUrl(page, filterQuery.value))
    const raw = Array.isArray(res?.data) ? res.data : (Array.isArray(res) ? res : [])
    const normalized = mapApiItems(raw)

    if (page === 1) {
      objects.value = normalized
    } else {
      objects.value = [...objects.value, ...normalized]
    }

    const total = res?.meta?.pagination?.total ?? objects.value.length
    totalCount.value = total
    hasMore.value = page * PAGE_SIZE < total
    fetchError.value = null
  } catch (err) {
    console.error('[objects] Ошибка запроса к API:', err)
    fetchError.value = err
    hasMore.value = false
  } finally {
    const elapsed = Date.now() - start
    const delay = Math.max(300 - elapsed, 0)
    setTimeout(() => {
      objectsStore.hidePreloader()
    }, delay)
  }
}

await fetchPage(currentPage.value)

const sortBy = ref('default')

const remainingCount = computed(() => Math.max(totalCount.value - objects.value.length, 0))

async function loadMore() {
  if (!hasMore.value) return
  const nextPage = currentPage.value + 1
  await fetchPage(nextPage)
  currentPage.value = nextPage
}

function applyFilter() {
  const min = priceFilter.min
  const max = priceFilter.max
  if (min != null && max != null && min <= max) {
    const minVal = Math.round(min)
    const maxVal = Math.round(max)
    filterQuery.value = `filters[min_price][$lte]=${maxVal}&filters[max_price][$gte]=${minVal}`
  } else {
    filterQuery.value = ''
  }
  currentPage.value = 1
  fetchPage(1)
}

function resetFilter() {
  filterQuery.value = ''
  priceFilter.min = null
  priceFilter.max = null
  currentPage.value = 1
  fetchPage(1)
}

const filters = ref({
  search: '',
})
</script>
