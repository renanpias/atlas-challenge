<script setup lang="ts">
defineProps<{
  show: boolean
}>()

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<template>
  <Transition
    enter-active-class="transition duration-200 ease-out"
    enter-from-class="opacity-0 translate-y-2"
    enter-to-class="opacity-100 translate-y-0"
    leave-active-class="transition duration-150 ease-in"
    leave-from-class="opacity-100 translate-y-0"
    leave-to-class="opacity-0 translate-y-2"
  >
    <button
      v-if="show"
      type="button"
      class="fixed bottom-6 right-6 z-30 inline-flex items-center gap-2 rounded-full border border-atlas-100 bg-white px-4 py-3 text-sm font-medium text-atlas-800 shadow-card transition hover:border-atlas-200 hover:bg-atlas-50 hover:shadow-card-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-atlas-500 sm:bottom-8 sm:right-8"
      aria-label="Voltar ao topo"
      @click="scrollToTop"
    >
      <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7" />
      </svg>
      <span class="hidden sm:inline">Voltar ao topo</span>
    </button>
  </Transition>
</template>
