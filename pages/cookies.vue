<script setup lang="ts">
const runtimeConfig = useRuntimeConfig()
const siteUrl = (runtimeConfig.public.siteUrl as string).replace(/\/$/, '')
const canonicalUrl = `${siteUrl}/cookies`

useHead({
  link: [{ rel: 'canonical', href: canonicalUrl }],
})

useSeoMeta({
  title: 'Política de cookies | DocuFácil',
  description:
    'Información sobre cookies y almacenamiento local utilizado por DocuFácil.',
  robots: 'index, follow',
})
</script>

<template>
  <LegalPageLayout
    title="Política de cookies"
    description="DocuFácil informa de forma clara qué tecnologías de almacenamiento utiliza."
    updated="7 de diciembre de 2026"
  >
    <section>
      <h2>Uso de cookies y publicidad</h2>
      <p>
        Las herramientas no utilizan cookies para leer, subir o almacenar documentos. El
        procesamiento ocurre en memoria dentro del navegador durante la sesión de uso. Google
        AdSense y sus partners pueden utilizar cookies o tecnologías similares para publicar y
        medir anuncios, prevenir fraude y, según la configuración de consentimiento y la región,
        personalizar la publicidad.
      </p>
      <p>
        Puedes administrar la personalización en
        <a
          href="https://myadcenter.google.com/"
          target="_blank"
          rel="noopener noreferrer"
        >Mi centro de anuncios de Google</a>
        y consultar cómo Google utiliza datos en su
        <a
          href="https://policies.google.com/technologies/ads"
          target="_blank"
          rel="noopener noreferrer"
        >información sobre publicidad</a>.
      </p>
    </section>

    <section>
      <h2>Almacenamiento del navegador</h2>
      <p>
        Algunas funciones pueden depender de almacenamiento temporal del navegador o cachés creadas
        por el sistema para cargar recursos de forma eficiente. Los documentos no se almacenan mediante
        una base de datos ni se sincronizan con un servidor.
      </p>
    </section>

    <section>
      <h2>Administración del navegador</h2>
      <p>
        Puedes bloquear cookies, borrar datos guardados o eliminar cachés desde la configuración de
        privacidad de tu navegador.
      </p>
    </section>
  </LegalPageLayout>
</template>
