<script setup lang="ts">
const runtimeConfig = useRuntimeConfig()
const siteUrl = (runtimeConfig.public.siteUrl as string).replace(/\/$/, '')
const canonicalUrl = `${siteUrl}/privacidad`

useHead({
  link: [{ rel: 'canonical', href: canonicalUrl }],
})

useSeoMeta({
  title: 'Aviso de privacidad | DocuFácil',
  description:
    'Conoce cómo DocuFácil procesa los documentos exclusivamente en tu navegador y qué datos técnicos podrían usar los servicios de hosting.',
  robots: 'index, follow',
})
</script>

<template>
  <LegalPageLayout
    title="Aviso de privacidad"
    description="Esta política explica cómo se maneja la información al utilizar las herramientas gratuitas de DocuFácil."
    updated="7 de diciembre de 2026"
  >
    <section>
      <h2>Procesamiento de documentos</h2>
      <p>
        Los archivos PDF seleccionados se procesan localmente en el navegador de cada usuario.
        DocuFácil no recibe, guarda, analiza ni almacena el contenido de esos documentos en un
        servidor.
      </p>
    </section>

    <section>
      <h2>Información que no se solicita</h2>
      <p>
        Las herramientas no requieren crear una cuenta, proporcionar nombre, correo electrónico
        ni subir los documentos a una plataforma remota.
      </p>
    </section>

    <section>
      <h2>Datos técnicos</h2>
      <p>
        El proveedor de hosting, CDN o plataforma de despliegue puede procesar información técnica
        mínima, como dirección IP, tipo de navegador, rutas solicitadas y registros de errores,
        según su propia configuración y políticas de seguridad.
      </p>
    </section>

    <section>
      <h2>Publicidad y medición futura</h2>
      <p>
        Actualmente DocuFácil no muestra anuncios ni utiliza analítica publicitaria. El proyecto
        incluye la estructura técnica necesaria para Google AdSense, pero la integración permanece
        desactivada hasta que se configure un editor aprobado y se activen los controles legales
        correspondientes.
      </p>
    </section>

    <section>
      <h2>Enlaces externos</h2>
      <p>
        Las páginas pueden contener enlaces a sitios externos. Cada sitio externo aplica su propia
        política de privacidad.
      </p>
    </section>

    <section>
      <h2>Control del usuario</h2>
      <p>
        Puedes cerrar la página o borrar manualmente las descargas desde tu dispositivo. También
        puedes administrar permisos y datos temporales desde la configuración de tu navegador.
      </p>
    </section>

    <section>
      <h2>Actualizaciones</h2>
      <p>
        Esta política podrá actualizarse cuando cambien las funciones, proveedores de hosting o
        requisitos legales del servicio.
      </p>
    </section>
  </LegalPageLayout>
</template>
