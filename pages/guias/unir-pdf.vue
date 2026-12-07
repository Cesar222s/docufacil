<script setup lang="ts">
const runtimeConfig = useRuntimeConfig()
const siteUrl = (runtimeConfig.public.siteUrl as string).replace(/\/$/, '')
const canonicalUrl = `${siteUrl}/guias/unir-pdf`

useHead({
  link: [{ rel: 'canonical', href: canonicalUrl }],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        name: 'Cómo unir archivos PDF',
        description: 'Une varios archivos PDF en un solo documento desde el navegador.',
        step: [
          { '@type': 'HowToStep', name: 'Selecciona los PDF', text: 'Abre la herramienta Unir PDF y selecciona al menos dos archivos.' },
          { '@type': 'HowToStep', name: 'Ordena los documentos', text: 'Usa los controles de subir y bajar para definir el orden.' },
          { '@type': 'HowToStep', name: 'Descarga el resultado', text: 'Pulsa Unir y descargar PDF para guardar el documento combinado.' },
        ],
      }),
    },
  ],
})

useSeoMeta({
  title: 'Cómo unir archivos PDF gratis | Guía DocuFácil',
  description: 'Guía paso a paso para combinar varios PDF en uno, mantener el orden y descargar el resultado.',
  robots: 'index, follow',
})
</script>

<template>
  <GuideArticleLayout
    title="Cómo unir archivos PDF"
    description="Combina varios documentos PDF en un solo archivo sin instalar software ni subir tus documentos a un servidor."
    updated="7 de diciembre de 2026"
    tool-name="Unir PDF"
    tool-path="/herramientas/unir-pdf"
  >
    <section>
      <h2>Antes de empezar</h2>
      <p>Prepara los archivos PDF que deseas combinar y decide qué documento debe aparecer primero. Conserva una copia de los originales por si necesitas modificar la selección.</p>
    </section>
    <section>
      <h2>Pasos para unir PDF</h2>
      <ol>
        <li>Abre la herramienta <strong>Unir PDF</strong>.</li>
        <li>Selecciona al menos dos archivos desde el selector o arrástralos al área de carga.</li>
        <li>Usa las flechas para cambiar el orden de cada documento.</li>
        <li>Selecciona <strong>Unir y descargar PDF</strong>.</li>
        <li>El navegador descargará el archivo combinado como <code>docufacil-pdf-unido.pdf</code>.</li>
      </ol>
    </section>
    <section>
      <h2>Consejos</h2>
      <p>Si necesitas eliminar una página específica antes de unir el documento, separa primero las páginas o revisa el PDF original. El orden de los archivos determina el orden de las páginas en el resultado.</p>
    </section>
  </GuideArticleLayout>
</template>
