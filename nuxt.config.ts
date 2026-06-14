export default defineNuxtConfig({
  compatibilityDate: '2025-06-01',
  devtools: { enabled: true },

  modules: ['@nuxt/eslint', '@nuxtjs/tailwindcss', '@nuxt/image'],

  css: ['~/assets/css/main.css'],

  app: {
    head: {
      title: 'Atlas — Catálogo de Profissionais',
      meta: [
        {
          name: 'description',
          content:
            'Encontre profissionais autônomos em Florianópolis. Busque, filtre e compare serviços com facilidade.',
        },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=Instrument+Serif:ital@0;1&display=swap',
        },
      ],
    },
  },

  image: {
    domains: ['picsum.photos'],
  },

  typescript: {
    strict: true,
    typeCheck: false,
  },
})
