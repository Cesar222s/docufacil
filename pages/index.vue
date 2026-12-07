<script setup lang="ts">
import { ArrowRight, LockKeyhole, Sparkles } from '@lucide/vue'

const runtimeConfig = useRuntimeConfig()
const siteUrl = (runtimeConfig.public.siteUrl as string).replace(/\/$/, '')
const canonicalUrl = `${siteUrl}/`

useHead({
  link: [{ rel: 'canonical', href: canonicalUrl }],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: 'DocuFácil',
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'Navegador web',
        url: canonicalUrl,
        description:
          'Herramientas PDF gratuitas que procesan los documentos localmente en el navegador.',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'MXN',
        },
      }),
    },
  ],
})

useSeoMeta({
  title: 'DocuFácil | Herramientas PDF gratis y seguras',
  description:
    'Combina documentos PDF gratis desde tu navegador. Herramientas sencillas, privadas y sin subir tus archivos.',
  ogTitle: 'DocuFácil | Herramientas PDF gratis y seguras',
  ogDescription:
    'Combina documentos PDF gratis desde tu navegador, sin subirlos a un servidor.',
  ogType: 'website',
  ogUrl: canonicalUrl,
  twitterCard: 'summary',
  robots: 'index, follow',
})

const tools = [
  {
    title: 'Unir PDF',
    description:
      'Combina varios documentos en uno, cambia el orden de las páginas y descarga el resultado.',
    to: '/herramientas/unir-pdf',
  },
  {
    title: 'Comprimir PDF',
    description:
      'Optimiza la estructura interna del documento para obtener un archivo reorganizado y descargable.',
    to: '/herramientas/comprimir-pdf',
  },
  {
    title: 'Dividir PDF',
    description:
      'Separa todas las páginas de un documento y descarga cada una en un archivo ZIP.',
    to: '/herramientas/dividir-pdf',
  },
  {
    title: 'Rotar PDF',
    description:
      'Rota todas las páginas 90, 180 o 270 grados y descarga el documento actualizado.',
    to: '/herramientas/rotar-pdf',
  },
]
</script>

<template>
  <div>
    <section class="overflow-hidden bg-white">
      <div class="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-8 md:grid-cols-[1.15fr_0.85fr] md:items-center md:py-28">
        <div>
          <span
            class="inline-flex items-center gap-2 rounded-full bg-teal-50 px-3 py-1.5 text-xs font-semibold text-teal-800"
          >
            <Sparkles :size="14" aria-hidden="true" />
            Herramientas PDF gratuitas
          </span>
          <h1 class="mt-6 max-w-2xl text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
            Tus documentos, <span class="text-teal-700">fáciles de manejar.</span>
          </h1>
          <p class="mt-5 max-w-xl text-lg leading-8 text-slate-600">
            Organiza tus PDF en segundos con herramientas simples y seguras. Sin registro y sin
            subir tus archivos a internet.
          </p>
          <NuxtLink
            to="/herramientas/unir-pdf"
            class="mt-8 inline-flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-800"
          >
            Probar Unir PDF
            <ArrowRight :size="17" aria-hidden="true" />
          </NuxtLink>
          <div class="mt-6 flex items-center gap-2 text-sm text-slate-500">
            <LockKeyhole :size="16" class="text-teal-700" aria-hidden="true" />
            Tus archivos se quedan en tu dispositivo
          </div>
        </div>

        <div class="rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
          <div class="mb-5 flex items-center justify-between">
            <div>
              <p class="text-sm font-semibold text-slate-900">Unir documentos</p>
              <p class="mt-1 text-xs text-slate-500">Ordena y combina tus PDF</p>
            </div>
            <span class="grid size-11 place-items-center rounded-xl bg-teal-100 text-teal-800">
              <ArrowRight :size="20" aria-hidden="true" />
            </span>
          </div>
          <div class="space-y-3">
            <div
              v-for="(name, index) in ['contrato.pdf', 'anexos.pdf', 'identificacion.pdf']"
              :key="name"
              class="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3"
            >
              <span class="grid size-8 place-items-center rounded-lg bg-red-50 text-xs font-bold text-red-700">
                {{ index + 1 }}
              </span>
              <span class="text-sm font-medium text-slate-700">{{ name }}</span>
            </div>
          </div>
          <div class="mt-4 rounded-xl bg-teal-700 px-4 py-3 text-center text-sm font-semibold text-white">
            Un solo PDF, listo para compartir
          </div>
          <p class="mt-3 text-center text-xs text-slate-500">
            Vista ilustrativa · procesa tus propios archivos localmente
          </p>
        </div>
      </div>
    </section>

    <section class="mx-auto max-w-6xl px-5 py-16 sm:px-8">
      <div class="max-w-2xl">
        <p class="text-sm font-semibold uppercase tracking-wide text-teal-700">Empieza aquí</p>
        <h2 class="mt-2 text-3xl font-bold tracking-tight text-slate-950">Herramientas PDF</h2>
        <p class="mt-3 leading-7 text-slate-600">
          Resuelve tareas comunes con herramientas rápidas que funcionan directamente en tu
          navegador.
        </p>
      </div>
      <div class="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <ToolCard
          v-for="tool in tools"
          :key="tool.to"
          :title="tool.title"
          :description="tool.description"
          :to="tool.to"
        />
      </div>
    </section>

    <AdSlot aria-label="Publicidad de DocuFácil" />
  </div>
</template>
