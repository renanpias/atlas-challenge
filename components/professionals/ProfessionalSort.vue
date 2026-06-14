<script setup lang="ts">
import type { SortOption } from '~/types/professional'
import { SORT_OPTIONS } from '~/types/professional'

const sortBy = defineModel<SortOption>('sortBy', { required: true })
</script>

<template>
  <div class="relative flex items-center gap-2">
    <label for="sort-professionals" class="sr-only">Ordenar resultados</label>
    <select
      id="sort-professionals"
      v-model="sortBy"
      class="w-full cursor-pointer appearance-none rounded-xl border border-atlas-200 bg-white py-2.5 pl-4 pr-10 text-sm text-atlas-800 shadow-sm transition hover:border-atlas-300 focus:border-atlas-400 focus:outline-none focus:ring-2 focus:ring-atlas-200 sm:w-auto"
    >
      <option v-for="option in SORT_OPTIONS" :key="option.value" :value="option.value">
        {{ option.label }}
      </option>
    </select>
    <svg
      class="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-atlas-500"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      aria-hidden="true"
    >
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
    </svg>
  </div>
</template>
