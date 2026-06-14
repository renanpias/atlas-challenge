<template>
  <div class="min-h-screen flex flex-col bg-sand-50 text-atlas-950">
    <LayoutAppHeader />
    <main class="flex-1">
      <slot />
    </main>
    <LayoutAppFooter />
  </div>
</template>
