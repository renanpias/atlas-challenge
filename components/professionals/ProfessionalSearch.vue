<script setup lang="ts">
const model = defineModel<string>({ default: '' })
</script>

<template>
  <div class="relative">
    <label for="search-professionals" class="sr-only">Buscar por nome ou profissão</label>
    <svg
      class="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-atlas-400"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      aria-hidden="true"
    >
      <path
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke-width="2"
        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
      />
    </svg>
    <input
      id="search-professionals"
      v-model="model"
      type="search"
      placeholder="Buscar por nome ou profissão..."
      autocomplete="off"
      class="w-full rounded-2xl border border-atlas-200 bg-white py-3.5 pl-12 pr-4 text-atlas-900 shadow-sm transition placeholder:text-atlas-400 focus:border-atlas-400 focus:outline-none focus:ring-2 focus:ring-atlas-200"
    />
  </div>
</template>
