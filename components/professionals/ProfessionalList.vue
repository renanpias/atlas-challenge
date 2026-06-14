<script setup lang="ts">
import type { Professional } from '~/types/professional'

defineProps<{
  professionals: Professional[]
  hasMore: boolean
  total: number
}>()

const emit = defineEmits<{
  loadMore: []
}>()

const sentinel = ref<HTMLElement | null>(null)

onMounted(() => {
  if (!sentinel.value) return

  const observer = new IntersectionObserver(
    (entries) => {
      if (entries[0]?.isIntersecting) {
        emit('loadMore')
      }
    },
    { rootMargin: '200px' },
  )

  observer.observe(sentinel.value)

  onUnmounted(() => observer.disconnect())
})
</script>

<template>
  <section aria-label="Lista de profissionais">
    <div
      v-if="professionals.length > 0"
      class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
    >
      <ProfessionalsProfessionalCard
        v-for="(professional, index) in professionals"
        :key="professional.id"
        :professional="professional"
        :index="index"
      />
    </div>

    <div
      v-else
      class="flex flex-col items-center justify-center rounded-2xl border border-dashed border-atlas-200 bg-white px-6 py-16 text-center"
    >
      <p class="font-display text-2xl text-atlas-800">Nenhum profissional encontrado</p>
      <p class="mt-2 max-w-md text-sm text-atlas-500">
        Tente ajustar os filtros ou buscar por outro termo.
      </p>
    </div>

    <div
      v-if="hasMore && professionals.length > 0"
      ref="sentinel"
      class="flex justify-center py-10"
    >
      <div class="flex items-center gap-2 text-sm text-atlas-500">
        <span
          class="h-5 w-5 animate-spin rounded-full border-2 border-atlas-200 border-t-atlas-600"
        />
        Carregando mais profissionais...
      </div>
    </div>

    <p v-if="professionals.length > 0" class="pb-8 text-center text-xs text-atlas-400">
      Exibindo {{ professionals.length }} de {{ total }} profissionais
    </p>
  </section>
</template>
