<template>
  <div class="price-range">
    <label class="price-range__label">Цена, млн ₽</label>
    <div class="price-range__inputs">
      <input
        v-model.number="localMin"
        type="number"
        min="0"
        :max="maxLimit"
        step="0.5"
        class="price-range__input"
        placeholder="от"
        @input="clampAndEmit"
      >
      <span class="price-range__sep">–</span>
      <input
        v-model.number="localMax"
        type="number"
        min="0"
        :max="maxLimit"
        step="0.5"
        class="price-range__input"
        placeholder="до"
        @input="clampAndEmit"
      >
    </div>
    <div class="price-range__sliders">
      <input
        v-model.number="localMin"
        type="range"
        :min="0"
        :max="maxLimit"
        step="0.5"
        class="price-range__slider price-range__slider--min"
        @input="clampAndEmit"
      >
      <input
        v-model.number="localMax"
        type="range"
        :min="0"
        :max="maxLimit"
        step="0.5"
        class="price-range__slider price-range__slider--max"
        @input="clampAndEmit"
      >
    </div>
  </div>
</template>

<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    min?: number | null
    max?: number | null
    maxLimit?: number
  }>(),
  { min: null, max: null, maxLimit: 50 }
)

const emit = defineEmits<{
  'update:min': [value: number | null]
  'update:max': [value: number | null]
}>()

const localMin = ref<number | ''>(props.min ?? '')
const localMax = ref<number | ''>(props.max ?? '')

watch(
  () => [props.min, props.max],
  ([min, max]) => {
    localMin.value = min != null ? min : ''
    localMax.value = max != null ? max : ''
  },
  { immediate: true }
)

function clampAndEmit() {
  let min = typeof localMin.value === 'number' ? localMin.value : null
  let max = typeof localMax.value === 'number' ? localMax.value : null
  if (min != null) {
    min = Math.max(0, Math.min(props.maxLimit, min))
    localMin.value = min
  }
  if (max != null) {
    max = Math.max(0, Math.min(props.maxLimit, max))
    localMax.value = max
  }
  if (min != null && max != null && min > max) {
    const swap = min
    min = max
    max = swap
    localMin.value = min
    localMax.value = max
  }
  emit('update:min', min)
  emit('update:max', max)
}
</script>
