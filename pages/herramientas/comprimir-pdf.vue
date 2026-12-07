<script setup lang="ts">
import { ChevronRight, Gauge } from '@lucide/vue'

const runtimeConfig = useRuntimeConfig()
const siteUrl = (runtimeConfig.public.siteUrl as string).replace(/\/$/, '')
const canonicalUrl = `${siteUrl}/herramientas/comprimir-pdf`

useHead({
  link: [{ rel: 'canonical', href: canonicalUrl }],
})

useSeoMeta({
  title: 'Comprimir PDF gratis | DocuFácil',
  description:
    'Optimiza un PDF gratis desde tu navegador. El procesamiento ocurre localmente y tus documentos no se suben a ningún servidor.',
  ogType: 'website',
  ogUrl: canonicalUrl,
  robots: 'index, follow',
})
</script>

<template>
  <div>
    <section class="px-5 pb-8 pt-12 text-center sm:px-8 sm:pt-16">
      <div class="mx-auto mb-4 grid size-12 place-items-center rounded-2xl bg-teal-100 text-teal-800">
        <Gauge :size="23" aria-hidden="true" />
      </div>
      <nav class="mb-5 flex items-center justify-center gap-1 text-sm text-slate-500" aria-label="Ruta de navegación">
        <NuxtLink to="/" class="hover:text-teal-700">Inicio</NuxtLink>
        <ChevronRight :size="15" aria-hidden="true" />
        <span class="text-slate-700">Comprimir PDF</span>
      </nav>
      <h1 class="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Comprimir PDF</h1>
      <p class="mx-auto mt-3 max-w-xl leading-7 text-slate-600">
        Reorganiza y optimiza internamente tu documento PDF en el navegador.
      </p>
    </section>
    <SinglePdfTool action="compress" button-label="Optimizar y descargar PDF" />
    <AdSlot aria-label="Espacio publicitario de DocuFácil" />
  </div>
</template>
