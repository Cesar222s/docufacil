<script setup lang="ts">
const runtimeConfig = useRuntimeConfig()
const siteUrl = (runtimeConfig.public.siteUrl as string).replace(/\/$/, '')
const canonicalUrl = `${siteUrl}/terminos`

useHead({
  link: [{ rel: 'canonical', href: canonicalUrl }],
})

useSeoMeta({
  title: 'Términos de uso | DocuFácil',
  description:
    'Condiciones de uso gratuitas para las herramientas PDF de DocuFácil.',
  robots: 'index, follow',
})
</script>

<template>
  <LegalPageLayout
    title="Términos de uso"
    description="Al utilizar DocuFácil aceptas estas condiciones de uso básicas."
    updated="7 de diciembre de 2026"
  >
    <section>
      <h2>Servicio gratuito</h2>
      <p>
        DocuFácil ofrece herramientas PDF para uso personal y profesional. El uso actual no requiere
        pago ni suscripción.
      </p>
    </section>

    <section>
      <h2>Responsabilidad sobre los documentos</h2>
      <p>
        El usuario debe contar con autorización para procesar los archivos que seleccione y conservar
        una copia original. Antes de eliminar o reemplazar un documento, revisa el resultado generado.
      </p>
    </section>

    <section>
      <h2>Uso permitido</h2>
      <p>No debes utilizar el servicio para actividades ilegales, abuso automatizado o intentos de afectar la disponibilidad del sitio.</p>
    </section>

    <section>
      <h2>Disponibilidad</h2>
      <p>
        Las funciones se proporcionan según disponibilidad y pueden modificarse, suspenderse o
        retirarse sin garantizar continuidad permanente.
      </p>
    </section>

    <section>
      <h2>Sin garantía</h2>
      <p>
        El servicio se ofrece tal como está disponible. DocuFácil no garantiza compatibilidad absoluta
        con todos los PDF, ni resultados comerciales específicos. No se debe confiar únicamente en
        una herramienta automatizada para documentos críticos sin revisión humana.
      </p>
    </section>

    <section>
      <h2>Limitación de responsabilidad</h2>
      <p>
        En la medida permitida por la ley aplicable, DocuFácil no será responsable por pérdidas
        derivadas del uso o indisponibilidad del sitio, incluidas pérdidas de archivos o decisiones
        tomadas con base en documentos procesados.
      </p>
    </section>

    <section>
      <h2>Actualizaciones</h2>
      <p>
        Estas condiciones pueden actualizarse para reflejar cambios funcionales o legales. La fecha
        de actualización aparecerá al inicio de esta página.
      </p>
    </section>
  </LegalPageLayout>
</template>
