import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  ssr: true,
  devtools: { enabled: false },
  css: ['~/assets/css/main.css'],
  modules: ['@nuxt/eslint'],
  vite: {
    plugins: [tailwindcss()],
  },
  typescript: {
    strict: true,
    typeCheck: true,
  },
  runtimeConfig: {
    public: {
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || 'http://localhost:3000',
      adsenseEnabled: process.env.NUXT_PUBLIC_ADSENSE_ENABLED || 'false',
      adsenseClient: process.env.NUXT_PUBLIC_ADSENSE_CLIENT || '',
      adsenseSlot: process.env.NUXT_PUBLIC_ADSENSE_SLOT || '',
    },
  },
  nitro: {
    prerender: {
      routes: [
        '/',
        '/herramientas/unir-pdf',
        '/herramientas/comprimir-pdf',
        '/herramientas/dividir-pdf',
        '/herramientas/rotar-pdf',
        '/privacidad',
        '/terminos',
        '/cookies',
        '/guias',
        '/guias/unir-pdf',
        '/guias/comprimir-pdf',
        '/guias/dividir-pdf',
        '/sitemap.xml',
        '/robots.txt',
      ],
    },
  },
  app: {
    head: {
      htmlAttrs: { lang: 'es-MX' },
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
      title: 'DocuFácil | Herramientas PDF gratis y seguras',
      meta: [
        {
          name: 'description',
          content:
            'Organiza y combina tus documentos PDF gratis. Tus archivos se procesan localmente y nunca se suben a un servidor.',
        },
        {
          name: 'google-site-verification',
          content: 'u1eeeU8dJ5K-gDBtjRS4rRghztHmvsEafYv7UqYO-eU',
        },
        { name: 'theme-color', content: '#f8fafc' },
      ],
    },
  },
})
