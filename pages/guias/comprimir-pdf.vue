<script setup lang="ts">
const runtimeConfig = useRuntimeConfig()
const siteUrl = (runtimeConfig.public.siteUrl as string).replace(/\/$/, '')
const canonicalUrl = `${siteUrl}/guias/comprimir-pdf`

useHead({
  link: [{ rel: 'canonical', href: canonicalUrl }],
})

useSeoMeta({
  title: 'Cómo comprimir un PDF | Guía DocuFácil',
  description: 'Aprende a optimizar la estructura de un PDF gratis desde tu navegador.',
  robots: 'index, follow',
})
</script>

<template>
  <GuideArticleLayout
    title="Cómo comprimir un PDF"
    description="Optimiza internamente un documento PDF y descarga una nueva copia sin enviar el archivo a un servidor."
    updated="7 de diciembre de 2026"
    tool-name="Comprimir PDF"
    tool-path="/herramientas/comprimir-pdf"
  >
    <section>
      <h2>Qué significa optimizar un PDF</h2>
      <p>Esta herramienta reorganiza el PDF con PDF-LIB y puede reconstruir la estructura interna del documento. No garantiza una reducción de tamaño en todos los casos, especialmente si el PDF ya contiene imágenes o fuentes altamente optimizadas.</p>
    </section>
    <section>
      <h2>Pasos para optimizar el archivo</h2>
      <ol>
        <li>Abre <strong>Comprimir PDF</strong>.</li>
        <li>Selecciona el PDF que quieres procesar.</li>
        <li>Espera a que el navegador confirme el número de páginas.</li>
        <li>Pulsa <strong>Optimizar y descargar PDF</strong>.</li>
        <li>Compara el tamaño del archivo descargado con el original.</li>
      </ol>
    </section>
    <section>
      <h2>Recomendación</h2>
      <p>Si necesitas conservar la resolución visual exacta o reducir imágenes específicas, revisa primero el PDF original. Conserva una copia antes de reemplazar el archivo optimizado.</p>
    </section>
  </GuideArticleLayout>
</template>
