<script setup lang="ts">
import { ChevronRight, Files } from '@lucide/vue'

const runtimeConfig = useRuntimeConfig()
const siteUrl = (runtimeConfig.public.siteUrl as string).replace(/\/$/, '')
const canonicalUrl = `${siteUrl}/herramientas/unir-pdf`

useHead({
  link: [{ rel: 'canonical', href: canonicalUrl }],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: 'Unir PDF gratis',
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'Navegador web',
        url: canonicalUrl,
        description:
          'Combina archivos PDF gratis y de forma privada directamente en el navegador.',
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
  title: 'Unir PDF gratis y en línea | DocuFácil',
  description:
    'Combina varios archivos PDF en uno gratis. Ordena tus documentos y procésalos de forma privada directamente en tu navegador.',
  ogTitle: 'Unir PDF gratis y en línea | DocuFácil',
  ogDescription:
    'Combina varios archivos PDF gratis y sin subirlos a un servidor.',
  ogType: 'website',
  ogUrl: canonicalUrl,
  twitterCard: 'summary',
  robots: 'index, follow',
})

useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: '¿Es gratis unir archivos PDF?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Sí. DocuFácil permite unir archivos PDF sin registro ni pago.',
            },
          },
          {
            '@type': 'Question',
            name: '¿Mis archivos PDF se suben a un servidor?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'No. Los archivos se procesan localmente en el navegador del usuario.',
            },
          },
        ],
      }),
    },
  ],
})
</script>

<template>
  <div>
    <section class="px-5 pb-8 pt-12 text-center sm:px-8 sm:pt-16">
      <div class="mx-auto mb-4 grid size-12 place-items-center rounded-2xl bg-teal-100 text-teal-800">
        <Files :size="23" aria-hidden="true" />
      </div>
      <nav class="mb-5 flex items-center justify-center gap-1 text-sm text-slate-500" aria-label="Ruta de navegación">
        <NuxtLink to="/" class="hover:text-teal-700">Inicio</NuxtLink>
        <ChevronRight :size="15" aria-hidden="true" />
        <span class="text-slate-700">Unir PDF</span>
      </nav>
      <h1 class="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Unir archivos PDF</h1>
      <p class="mx-auto mt-3 max-w-xl leading-7 text-slate-600">
        Combina documentos en el orden que elijas y descarga un solo archivo. Gratis, sin registro
        y sin enviar tus PDF a ningún servidor.
      </p>
    </section>

    <PdfMergeTool />
    <AdSlot aria-label="Espacio publicitario de DocuFácil" />
  </div>
</template>
