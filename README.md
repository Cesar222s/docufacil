# DocuFácil

Plataforma web de herramientas PDF gratuitas, creada con Nuxt 3 y Vue 3. Los archivos se leen y procesan en el navegador; el proyecto no incluye API, base de datos ni almacenamiento de documentos.

## Requisitos

- Node.js `>=22.12.0` (recomendado: una versión LTS par compatible).
- npm.

## Instalación y desarrollo

```bash
npm install
Copy-Item .env.example .env
npm run dev
```

El servidor local queda disponible en `http://127.0.0.1:3000`.

## Comandos

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Inicia Nuxt en modo desarrollo. |
| `npm run lint` | Ejecuta ESLint. |
| `npm run typecheck` | Comprueba los tipos de Nuxt y TypeScript. |
| `npm test` | Ejecuta las pruebas unitarias con Vitest. |
| `npm run test:e2e` | Compila la aplicación y ejecuta las pruebas de navegador con Playwright en Chromium. |
| `npm run build` | Compila la aplicación para producción. |
| `npm run generate` | Genera el sitio estático y prerenderiza las rutas configuradas. |

Para Playwright, instala Chromium una vez con `npx playwright install chromium`. Las pruebas de navegador se ejecutan contra la compilación de producción para evitar efectos de recarga del servidor de desarrollo.

### Despliegue estático

1. Configura `NUXT_PUBLIC_SITE_URL` con el dominio definitivo, por ejemplo `https://docufacil.mx`.
2. Ejecuta `npm run generate`.
3. Publica el contenido de `.output/public/` en Netlify, Cloudflare Pages, Vercel u otro servicio de hosting estático.

La generación crea el HTML prerenderizado, `/sitemap.xml` y `/robots.txt`. Antes de publicar un dominio, verifica que ambos archivos apunten a la URL definitiva.
La propiedad de Search Console de `https://docufacil-ivory.vercel.app/` se verifica mediante la etiqueta meta configurada en `nuxt.config.ts`. Después de desplegar, completa la verificación en Search Console y envía `https://docufacil-ivory.vercel.app/sitemap.xml`.

## Estructura

- `pages/`: rutas con contenido SEO prerenderizable.
- `components/`: interfaz reutilizable y herramientas.
- `composables/`: estado y coordinación de interacciones de la interfaz.
- `utils/pdf/`: procesamiento de PDF separado de la presentación.
- `utils/*.client.ts`: código que requiere APIs del navegador; Nuxt lo excluye del renderizado de servidor.
- `types/`: tipos compartidos.
- `tests/unit/` y `tests/e2e/`: pruebas Vitest y Playwright.

Tailwind CSS 4 se integra mediante `@tailwindcss/vite`. El módulo `@nuxt/eslint` genera la configuración ESLint de Nuxt.

## Privacidad y alcance

La herramienta inicial une archivos PDF y permite descargar los originales como ZIP. PDF.js inspecciona el número de páginas; PDF-LIB une documentos y JSZip crea el archivo ZIP. Estas operaciones se ejecutan localmente. No se incluyen servicios de pago, anuncios, APIs, cuentas ni persistencia en servidor.

El proyecto también incluye utilidades locales para optimizar, dividir y rotar PDF. Estas operaciones reutilizan PDF-LIB y JSZip sin cargar documentos a ningún servidor.

## Contenido SEO

La sección `/guias` incluye artículos informativos sobre unión, compresión y división de PDF. Las páginas de herramientas incluyen títulos, descripciones, canonical y datos estructurados compatibles con resultados informativos.

## Páginas legales

El proyecto incluye:

- `/privacidad`: aviso sobre el procesamiento local y los datos técnicos.
- `/terminos`: condiciones básicas de uso.
- `/cookies`: información sobre cookies y almacenamiento temporal.

Antes de publicar, revisa y adapta estas páginas a la razón social, domicilio y canal de contacto reales del responsable del sitio.

## Google AdSense

La integración está desactivada por defecto en desarrollo local. En producción, configúrala
únicamente después de que Google apruebe el sitio y de revisar los requisitos de consentimiento
aplicables. La página principal y las herramientas muestran espacios publicitarios cuando la
variable de activación está habilitada.

Variables públicas disponibles:

- `NUXT_PUBLIC_ADSENSE_ENABLED`: usa `true` únicamente después de revisar autorización y cumplimiento aplicable.
- `NUXT_PUBLIC_ADSENSE_CLIENT`: ID de editor con formato `ca-pub-xxxxxxxxxxxxxxxx`.
- `NUXT_PUBLIC_ADSENSE_SLOT`: identificador numérico de la unidad publicitaria.

Antes de activar AdSense:

1. Sustituye el dominio local por el dominio definitivo.
2. Completa razón social, contacto y páginas legales reales.
3. Registra y aprueba el dominio en la cuenta de AdSense.
4. Publica el registro de `public/ads.txt` y verifica su estado en AdSense.
5. Configura una CMP certificada por Google e integrada con TCF para anuncios personalizados en el EEE, Reino Unido y Suiza.
6. Ejecuta compilación y pruebas en producción.
7. Verifica que los anuncios no interfieran con los controles PDF ni cubran contenido esencial.
