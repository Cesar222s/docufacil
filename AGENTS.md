# DocuFácil: reglas del proyecto

## Arquitectura

- Aplicación Nuxt 3 con Vue 3, Composition API y `<script setup lang="ts">`.
- Mantén las rutas en `pages/`, los componentes visuales en `components/`, la coordinación reactiva en `composables/`, la lógica pura en `utils/` y los contratos compartidos en `types/`.
- Separa el procesamiento de documentos de los componentes. No coloques algoritmos PDF o ZIP dentro de plantillas.
- Usa componentes reutilizables para elementos de interfaz repetidos y conserva los nombres de rutas en español.

## SSR, navegador y privacidad

- Mantén SSR habilitado y las páginas aptas para prerenderizado; no dependas de estado de sesión del servidor.
- No accedas a `window`, `document`, `File`, `URL.createObjectURL` ni a otras APIs exclusivas del navegador durante la evaluación SSR. Aísla código de navegador en módulos `.client.ts` y cárgalo bajo demanda desde interacciones del usuario.
- Procesa los documentos exclusivamente en el navegador. No agregues cargas a servidores, APIs de procesamiento, bases de datos, cuentas ni almacenamiento remoto.
- No registres nombres, contenido ni metadatos de documentos en analítica o logs.

## Calidad y dependencias

- No añadas dependencias sin una necesidad funcional clara; prefiere las herramientas ya instaladas.
- Mantén TypeScript estricto. Evita `any`, conversiones inseguras y fallos silenciosos.
- Muestra errores de lectura/procesamiento de forma clara al usuario; no presentes resultados de éxito ante fallos.
- Añade pruebas unitarias para lógica de procesamiento y pruebas Playwright para flujos importantes de usuario.
- Antes de entregar cambios, ejecuta las comprobaciones pertinentes: `npm run lint`, `npm run typecheck`, `npm test` y, cuando corresponda, `npm run test:e2e`.
- Actualiza README y estas reglas cuando cambien los comandos, la estructura o las garantías de privacidad.

## Interfaz y SEO

- Mantén el contenido público en español y accesible mediante etiquetas, estados y nombres accesibles.
- Define títulos y descripciones por página, conserva `lang="es-MX"` y evita rutas que dependan de renderizado exclusivo del cliente.
- No añadas anuncios reales hasta que se solicite explícitamente.
- Mantén las herramientas PDF locales en utilidades separadas y expón cada flujo mediante una ruta en español.
- Las páginas legales deben reflejar garantías reales: no afirmes la ausencia de servicios de terceros si se añade analítica o publicidad.
- La integración publicitaria debe permanecer desactivada por configuración salvo que el usuario confirme los identificadores reales y el cumplimiento legal correspondiente.
