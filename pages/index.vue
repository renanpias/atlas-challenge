<script setup lang="ts">
const {
  query,
  sortBy,
  filters,
  visible,
  hasMore,
  total,
  loadMore,
  resetFilters,
  neighborhoods,
  priceRange,
  activeFilterCount,
} = useProfessionals()

useSeoMeta({
  title: 'Catálogo de Profissionais — Atlas',
  description:
    'Encontre profissionais autônomos em Florianópolis. Busque, filtre e compare por preço, avaliação e distância.',
})
</script>

<template>
  <div>
    <section
      class="relative overflow-hidden border-b border-atlas-100 bg-gradient-to-br from-atlas-600 via-atlas-700 to-atlas-900 text-white"
    >
      <div class="absolute inset-0 opacity-20" aria-hidden="true">
        <div class="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
        <div class="absolute -bottom-16 left-10 h-48 w-48 rounded-full bg-atlas-300/20 blur-2xl" />
      </div>

      <div class="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <p class="mb-2 text-sm font-medium uppercase tracking-widest text-atlas-200">
          Florianópolis
        </p>
        <h1 class="font-display max-w-2xl text-4xl leading-tight sm:text-5xl">
          Encontre o profissional ideal para o seu projeto
        </h1>
        <p class="mt-4 max-w-xl text-atlas-100">
          Mais de 500 especialistas autônomos. Busque por nome, filtre por bairro e compare preços
          com transparência.
        </p>
      </div>
    </section>

    <section
      class="sticky top-[73px] z-20 border-b border-atlas-100 bg-sand-50/95 backdrop-blur-md"
    >
      <div class="mx-auto max-w-7xl space-y-3 px-4 py-4 sm:px-6 lg:px-8">
        <ProfessionalsProfessionalSearch v-model="query" />

        <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p class="text-sm text-atlas-600">
            <span class="font-semibold text-atlas-900">{{ total }}</span>
            {{ total === 1 ? 'profissional encontrado' : 'profissionais encontrados' }}
          </p>

          <div class="flex flex-col gap-2 sm:flex-row sm:items-center">
            <ProfessionalsProfessionalFilters
              v-model:filters="filters"
              :neighborhoods="neighborhoods"
              :price-range="priceRange"
              :active-count="activeFilterCount"
              @reset="resetFilters"
            />
            <ProfessionalsProfessionalSort v-model:sort-by="sortBy" />
          </div>
        </div>
      </div>
    </section>

    <section class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <ProfessionalsProfessionalList
        :professionals="visible"
        :has-more="hasMore"
        :total="total"
        @load-more="loadMore"
      />
    </section>

    <LayoutScrollToTop :show="visible.length > 50" />
  </div>
</template>
