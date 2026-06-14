<template>
  <header class="sticky top-0 z-40 border-b border-atlas-100/80 bg-sand-50/90 backdrop-blur-md">
    <div
      class="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8"
    >
      <NuxtLink to="/" class="group flex items-center gap-3">
        <span
          class="flex h-10 w-10 items-center justify-center rounded-xl bg-atlas-600 text-sm font-bold text-white shadow-sm transition group-hover:bg-atlas-700"
          aria-hidden="true"
        >
          A
        </span>
        <div>
          <p class="font-display text-xl leading-none text-atlas-900">Atlas</p>
          <p class="text-xs text-atlas-500">Profissionais em Floripa</p>
        </div>
      </NuxtLink>

      <nav aria-label="Navegação principal">
        <NuxtLink
          to="/"
          class="rounded-lg px-3 py-2 text-sm font-medium text-atlas-700 transition hover:bg-atlas-100 hover:text-atlas-900"
        >
          Catálogo
        </NuxtLink>
      </nav>
    </div>
  </header>
</template>
