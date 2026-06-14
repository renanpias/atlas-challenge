<script setup lang="ts">
import { formatPrice } from '~/composables/useProfessionals'

const route = useRoute()
const { getById } = useProfessionals()

const id = computed(() => String(route.params.id))
const professional = computed(() => getById(id.value))

if (!professional.value) {
  throw createError({ statusCode: 404, statusMessage: 'Profissional não encontrado' })
}

useSeoMeta({
  title: () => `${professional.value!.name} — ${professional.value!.profession}`,
  description: () => professional.value!.description,
})
</script>

<template>
  <div v-if="professional" class="animate-fade-in">
    <div class="border-b border-atlas-100 bg-white">
      <div class="mx-auto max-w-5xl px-4 py-4 sm:px-6 lg:px-8">
        <NuxtLink
          :to="{ path: '/', query: route.query }"
          class="inline-flex items-center gap-2 text-sm font-medium text-atlas-600 transition hover:text-atlas-900"
        >
          <svg
            class="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Voltar ao catálogo
        </NuxtLink>
      </div>
    </div>

    <article class="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <div class="grid gap-8 lg:grid-cols-[320px_1fr]">
        <aside class="space-y-4">
          <div class="overflow-hidden rounded-2xl border border-atlas-100 bg-white shadow-card">
            <NuxtImg
              :src="professional.photoUrl"
              :alt="`Foto de ${professional.name}`"
              width="400"
              height="400"
              class="aspect-square w-full object-cover"
              priority
            />
          </div>

          <div class="rounded-2xl border border-atlas-100 bg-white p-5 shadow-card">
            <p class="text-sm text-atlas-500">Valor do serviço</p>
            <p class="mt-1 text-3xl font-semibold text-atlas-900">
              {{ formatPrice(professional.price) }}
              <span class="text-base font-normal text-atlas-400">/hora</span>
            </p>

            <div class="mt-4 space-y-2 text-sm text-atlas-600">
              <p>
                <span class="font-medium text-atlas-800">Localização:</span>
                {{ professional.neighborhood }}, {{ professional.city }}
              </p>
              <p>
                <span class="font-medium text-atlas-800">Distância:</span>
                {{ professional.distanceKm }} km
              </p>
              <p>
                <span
                  class="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium"
                  :class="
                    professional.available
                      ? 'bg-emerald-100 text-emerald-700'
                      : 'bg-atlas-100 text-atlas-600'
                  "
                >
                  {{ professional.available ? 'Disponível' : 'Indisponível no momento' }}
                </span>
              </p>
            </div>
          </div>
        </aside>

        <div class="space-y-8">
          <header>
            <p class="text-sm font-medium uppercase tracking-wide text-atlas-500">
              {{ professional.profession }}
            </p>
            <h1 class="mt-1 font-display text-4xl text-atlas-900 sm:text-5xl">
              {{ professional.name }}
            </h1>
            <div class="mt-4">
              <ProfessionalsProfessionalRating
                :rating="professional.rating"
                :review-count="professional.reviewCount"
                size="md"
              />
            </div>
          </header>

          <section>
            <h2 class="text-lg font-semibold text-atlas-900">Sobre</h2>
            <p class="mt-3 leading-relaxed text-atlas-600">
              {{ professional.description }}
            </p>
          </section>

          <section>
            <h2 class="text-lg font-semibold text-atlas-900">Serviços prestados</h2>
            <ul class="mt-3 flex flex-wrap gap-2">
              <li
                v-for="service in professional.services"
                :key="service"
                class="rounded-full bg-atlas-100 px-3 py-1.5 text-sm text-atlas-700"
              >
                {{ service }}
              </li>
            </ul>
          </section>

          <section>
            <h2 class="text-lg font-semibold text-atlas-900">Galeria</h2>
            <div class="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <NuxtImg
                v-for="(image, index) in professional.gallery"
                :key="index"
                :src="image"
                :alt="`Trabalho de ${professional.name} — foto ${index + 1}`"
                width="300"
                height="200"
                loading="lazy"
                class="aspect-[3/2] w-full rounded-xl object-cover"
              />
            </div>
          </section>
        </div>
      </div>
    </article>
  </div>
</template>
