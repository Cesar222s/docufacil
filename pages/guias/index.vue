<script setup lang="ts">
import { ArrowRight, BookOpen } from '@lucide/vue'

const runtimeConfig = useRuntimeConfig()
const siteUrl = (runtimeConfig.public.siteUrl as string).replace(/\/$/, '')
const canonicalUrl = `${siteUrl}/guias`

useHead({
  link: [{ rel: 'canonical', href: canonicalUrl }],
})

useSeoMeta({
  title: 'Guías para trabajar con PDF | DocuFácil',
  description:
    'Aprende a unir, comprimir y dividir archivos PDF gratis con instrucciones claras y procesamiento local.',
  robots: 'index, follow',
})

const guides = [
  {
    title: 'Cómo unir archivos PDF',
    description: 'Reúne varios documentos en un solo archivo y conserva el orden que prefieras.',
    to: '/guias/unir-pdf',
  },
  {
    title: 'Cómo comprimir un PDF',
    description: 'Optimiza la estructura interna de un documento desde tu navegador.',
    to: '/guias/comprimir-pdf',
  },
  {
    title: 'Cómo dividir un PDF',
    description: 'Separa todas las páginas y descarga cada documento dentro de un ZIP.',
    to: '/guias/dividir-pdf',
  },
]
</script>

<template>
  <section class="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
    <div class="max-w-2xl">
      <span class="inline-flex items-center gap-2 rounded-full bg-teal-50 px-3 py-1.5 text-xs font-semibold text-teal-800">
        <BookOpen :size="14" aria-hidden="true" />
        Centro de ayuda
      </span>
      <h1 class="mt-5 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Guías para trabajar con PDF</h1>
      <p class="mt-4 leading-7 text-slate-600">
        Instrucciones sencillas para organizar documentos PDF sin instalar programas ni subir archivos a servidores externos.
      </p>
    </div>

    <div class="mt-8 grid gap-5 md:grid-cols-3">
      <NuxtLink
        v-for="guide in guides"
        :key="guide.to"
        :to="guide.to"
        class="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-0.5 hover:border-teal-300 hover:shadow-md"
      >
        <h2 class="font-bold text-slate-900">{{ guide.title }}</h2>
        <p class="mt-2 text-sm leading-6 text-slate-600">{{ guide.description }}</p>
        <span class="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-teal-700">
          Leer guía
          <ArrowRight :size="16" class="transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </span>
      </NuxtLink>
    </div>
  </section>
</template>
