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
      <h2>Uso actual</h2>
      <p>
        Las herramientas no utilizan cookies para leer, subir o almacenar documentos. El procesamiento
        ocurre en memoria dentro del navegador durante la sesión de uso.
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
      <h2>Cookies de terceros futuras</h2>
      <p>
        Actualmente no usamos Google AdSense ni analítica publicitaria. Si dichas tecnologías se
        activan posteriormente, se actualizará esta política y se presentará el aviso correspondiente
        antes de su uso.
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
