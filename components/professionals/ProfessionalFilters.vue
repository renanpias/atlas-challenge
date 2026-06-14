<script setup lang="ts">
import type { ProfessionalFilters } from '~/types/professional'

const filters = defineModel<ProfessionalFilters>('filters', { required: true })

defineProps<{
  neighborhoods: string[]
  priceRange: { min: number; max: number }
  activeCount: number
}>()

const emit = defineEmits<{
  reset: []
}>()

const isOpen = ref(false)
const filtersRoot = ref<HTMLElement | null>(null)

function handleClickOutside(event: MouseEvent) {
  if (!isOpen.value || !filtersRoot.value) return

  const target = event.target as Node
  if (!filtersRoot.value.contains(target)) {
    isOpen.value = false
  }
}

watch(isOpen, (open) => {
  if (open) {
    nextTick(() => {
      document.addEventListener('click', handleClickOutside)
    })
  } else {
    document.removeEventListener('click', handleClickOutside)
  }
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})
</script>

<template>
  <div ref="filtersRoot" class="relative">
    <button
      type="button"
      class="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-atlas-200 bg-white px-4 py-2.5 text-sm font-medium text-atlas-800 shadow-sm transition hover:border-atlas-300 sm:w-auto"
      :aria-expanded="isOpen"
      aria-controls="filters-panel"
      @click="isOpen = !isOpen"
    >
      <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M3 4h18M7 8h10M10 12h4"
        />
      </svg>
      Filtros
      <span
        v-if="activeCount > 0"
        class="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-atlas-600 px-1.5 text-xs text-white"
      >
        {{ activeCount }}
      </span>
    </button>

    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-1"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-1"
    >
      <div
        v-if="isOpen"
        id="filters-panel"
        class="absolute right-0 z-30 mt-2 w-[min(100vw-2rem,22rem)] rounded-2xl border border-atlas-100 bg-white p-4 shadow-card-hover"
      >
        <div class="mb-4 flex items-center justify-between">
          <h3 class="font-semibold text-atlas-900">Filtros</h3>
          <button
            type="button"
            class="text-sm text-atlas-500 hover:text-atlas-700"
            @click="emit('reset')"
          >
            Limpar
          </button>
        </div>

        <div class="space-y-4">
          <div>
            <label
              for="filter-neighborhood"
              class="mb-1.5 block text-sm font-medium text-atlas-700"
            >
              Bairro
            </label>
            <select
              id="filter-neighborhood"
              v-model="filters.neighborhood"
              class="w-full rounded-lg border border-atlas-200 px-3 py-2 text-sm focus:border-atlas-400 focus:outline-none focus:ring-2 focus:ring-atlas-200"
            >
              <option value="">Todos os bairros</option>
              <option v-for="n in neighborhoods" :key="n" :value="n">{{ n }}</option>
            </select>
          </div>

          <div>
            <label class="mb-1.5 block text-sm font-medium text-atlas-700">
              Preço: R$ {{ filters.minPrice }} – R$ {{ filters.maxPrice }}
            </label>
            <div class="space-y-2">
              <input
                v-model.number="filters.minPrice"
                type="range"
                :min="priceRange.min"
                :max="priceRange.max"
                class="w-full accent-atlas-600"
                aria-label="Preço mínimo"
              />
              <input
                v-model.number="filters.maxPrice"
                type="range"
                :min="priceRange.min"
                :max="priceRange.max"
                class="w-full accent-atlas-600"
                aria-label="Preço máximo"
              />
            </div>
          </div>

          <div>
            <label for="filter-rating" class="mb-1.5 block text-sm font-medium text-atlas-700">
              Avaliação mínima: {{ filters.minRating > 0 ? filters.minRating + '★' : 'Qualquer' }}
            </label>
            <input
              id="filter-rating"
              v-model.number="filters.minRating"
              type="range"
              min="0"
              max="5"
              step="0.5"
              class="w-full accent-atlas-600"
            />
          </div>

          <label class="flex cursor-pointer items-center gap-2 text-sm text-atlas-700">
            <input
              v-model="filters.availableOnly"
              type="checkbox"
              class="h-4 w-4 rounded border-atlas-300 text-atlas-600 focus:ring-atlas-500"
            />
            Apenas disponíveis agora
          </label>
        </div>
      </div>
    </Transition>
  </div>
</template>
