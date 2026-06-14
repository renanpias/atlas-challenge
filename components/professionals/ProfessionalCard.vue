<script setup lang="ts">
import type { Professional } from '~/types/professional'
import { formatPrice, formatRating } from '~/composables/useProfessionals'

defineProps<{
  professional: Professional
  index?: number
}>()

const route = useRoute()
</script>

<template>
  <article
    class="group animate-slide-up overflow-hidden rounded-2xl border border-atlas-100/80 bg-white shadow-card transition duration-300 hover:-translate-y-0.5 hover:shadow-card-hover"
    :style="index !== undefined ? { animationDelay: `${Math.min(index, 8) * 40}ms` } : undefined"
  >
    <NuxtLink
      :to="{ path: `/profissional/${professional.id}`, query: route.query }"
      class="flex h-full flex-col focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-atlas-500"
      :aria-label="`Ver perfil de ${professional.name}, ${professional.profession}`"
    >
      <div class="relative aspect-[4/3] overflow-hidden bg-atlas-100">
        <NuxtImg
          :src="professional.photoUrl"
          :alt="`Foto de ${professional.name}`"
          width="400"
          height="300"
          loading="lazy"
          class="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <span
          v-if="professional.available"
          class="absolute left-3 top-3 rounded-full bg-emerald-500/95 px-2.5 py-1 text-xs font-medium text-white shadow-sm"
        >
          Disponível
        </span>
      </div>

      <div class="flex flex-1 flex-col gap-3 p-4">
        <div>
          <h2 class="font-semibold text-atlas-900 transition group-hover:text-atlas-600">
            {{ professional.name }}
          </h2>
          <p class="text-sm text-atlas-500">{{ professional.profession }}</p>
        </div>

        <div class="mt-auto flex items-center justify-between gap-2">
          <p class="text-lg font-semibold text-atlas-800">
            {{ formatPrice(professional.price) }}
            <span class="text-xs font-normal text-atlas-400">/hora</span>
          </p>

          <div class="flex items-center gap-1 text-sm text-atlas-600" aria-label="Avaliação">
            <svg
              class="h-4 w-4 text-amber-400"
              viewBox="0 0 20 20"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
              />
            </svg>
            <span class="font-medium">{{ formatRating(professional.rating) }}</span>
            <span class="text-atlas-400">({{ professional.reviewCount }})</span>
          </div>
        </div>

        <p class="text-xs text-atlas-400">
          {{ professional.neighborhood }} · {{ professional.distanceKm }} km
        </p>
      </div>
    </NuxtLink>
  </article>
</template>
