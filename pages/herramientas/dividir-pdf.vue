<script setup lang="ts">
import { ChevronRight, Split } from '@lucide/vue'

const runtimeConfig = useRuntimeConfig()
const siteUrl = (runtimeConfig.public.siteUrl as string).replace(/\/$/, '')
const canonicalUrl = `${siteUrl}/herramientas/dividir-pdf`

useHead({
  link: [{ rel: 'canonical', href: canonicalUrl }],
})

useSeoMeta({
  title: 'Dividir PDF gratis | DocuFácil',
  description:
    'Separa las páginas de un PDF gratis y descarga un ZIP con un documento por página. Procesamiento privado en el navegador.',
  ogType: 'website',
  ogUrl: canonicalUrl,
  robots: 'index, follow',
})
</script>

<template>
  <div>
    <section class="px-5 pb-8 pt-12 text-center sm:px-8 sm:pt-16">
      <div class="mx-auto mb-4 grid size-12 place-items-center rounded-2xl bg-teal-100 text-teal-800">
        <Split :size="23" aria-hidden="true" />
      </div>
      <nav class="mb-5 flex items-center justify-center gap-1 text-sm text-slate-500" aria-label="Ruta de navegación">
        <NuxtLink to="/" class="hover:text-teal-700">Inicio</NuxtLink>
        <ChevronRight :size="15" aria-hidden="true" />
        <span class="text-slate-700">Dividir PDF</span>
      </nav>
      <h1 class="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Dividir PDF</h1>
      <p class="mx-auto mt-3 max-w-xl leading-7 text-slate-600">
        Obtén un PDF independiente por cada página dentro de un archivo ZIP.
      </p>
    </section>
    <SinglePdfTool action="split" button-label="Dividir y descargar ZIP" />
    <AdSlot aria-label="Espacio publicitario de DocuFácil" />
  </div>
</template>
