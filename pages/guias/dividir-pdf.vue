<script setup lang="ts">
const runtimeConfig = useRuntimeConfig()
const siteUrl = (runtimeConfig.public.siteUrl as string).replace(/\/$/, '')
const canonicalUrl = `${siteUrl}/guias/dividir-pdf`

useHead({
  link: [{ rel: 'canonical', href: canonicalUrl }],
})

useSeoMeta({
  title: 'Cómo dividir un PDF | Guía DocuFácil',
  description: 'Separa todas las páginas de un PDF y descarga cada página dentro de un archivo ZIP.',
  robots: 'index, follow',
})
</script>

<template>
  <GuideArticleLayout
    title="Cómo dividir un PDF"
    description="Separa todas las páginas de un documento y descarga cada página como un PDF independiente dentro de un ZIP."
    updated="7 de diciembre de 2026"
    tool-name="Dividir PDF"
    tool-path="/herramientas/dividir-pdf"
  >
    <section>
      <h2>Qué genera la división</h2>
      <p>Por cada página del documento original se crea un PDF nuevo. Los archivos se incluyen en un ZIP con nombres numerados de forma consecutiva.</p>
    </section>
    <section>
      <h2>Pasos para dividir el documento</h2>
      <ol>
        <li>Abre la herramienta <strong>Dividir PDF</strong>.</li>
        <li>Selecciona el archivo PDF que quieres separar.</li>
        <li>Verifica el número de páginas mostrado.</li>
        <li>Selecciona <strong>Dividir y descargar ZIP</strong>.</li>
        <li>Abre el ZIP y usa los archivos <code>pagina-1.pdf</code>, <code>pagina-2.pdf</code> y siguientes.</li>
      </ol>
    </section>
    <section>
      <h2>Privacidad</h2>
      <p>El documento y todos los PDF derivados se crean en el navegador. No son enviados a una API ni almacenados en un servidor de DocuFácil.</p>
    </section>
  </GuideArticleLayout>
</template>
