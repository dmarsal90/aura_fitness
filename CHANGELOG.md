# Registro de cambios

**Versión:** 0.1.6 · **Fecha:** 2026-11-29 · **Estado:** Fase 1 — catálogo en curso


## 2026-12-14 — PWA
- La web se puede instalar en el móvil o el ordenador: manifiesto, iconos generados del emblema y color de la barra según el tema.
- Sin conexión, al cargar una página se muestra un aviso con «Reintentar». El service worker no guarda nada en caché: ni panel, ni sesión, ni stock.

## 2026-12-03 — Solicitudes de acceso y logs
- Registro cerrado con solicitudes: formulario público, aviso por correo a los admins y aprobación en el panel con segundo factor (ADR 0016). Migración `20261203000000_aura_access_requests.sql` solo aplicada en local.
- Plantillas en español para los avisos de seguridad de Supabase (cambio de contraseña, alta y baja de método de verificación).
- Logs JSON de intentos de entrada y errores del servidor; `observability` activado en `wrangler.jsonc`.
- Migración `aura_access_requests` aplicada en el Supabase remoto y verificada (RLS, permisos y `check` de `audit_log`). Worker desplegado (versión `8cfacd3c`).
- Pendiente en remoto: `NUXT_SUPABASE_SERVICE_KEY`, `NUXT_RESEND_KEY`, `NUXT_MAIL_FROM`, `NUXT_PUBLIC_SITE_URL` y plantillas pegadas en el dashboard de Supabase. Hasta entonces el formulario de solicitud responde 503.

## 2026-12-02 — Primer despliegue
- Worker desplegado en `workers.dev` con las fotos en R2 y la base en Supabase; sigue sin indexarse.

## 2026-12-01 — Cloudflare
- Bucket R2 `aura-fitnessportwear-media` creado; `wrangler.jsonc` lo usa. Fotos de muestra fuera del repositorio.
- `pnpm photos:upload` ahora pide la carpeta con `--from`.

## 2026-12-01 — Supabase remoto
- Proyecto creado y migraciones aplicadas; esquema remoto verificado igual que el local.
- Migración nueva: las funciones de trigger dejan de poder llamarse por la API y una política evalúa `auth.uid()` una vez por consulta.

## 2026-12-01 — Fotos en R2
- Las fotos se guardan y se sirven desde R2 (emulado en local), no desde `public/images`; los borradores solo los ve la administradora con sesión.
- Cada foto lleva una copia de 480 px para las tarjetas y la selección; la foto grande queda para la ficha.
- Si una foto pesa de más, el navegador baja la calidad y luego el tamaño antes de rendirse.
- `pnpm photos:upload [--remote]` copia las fotos locales al bucket; `pnpm test:photos` y una prueba de navegador cubren el flujo.

## 2026-12-01 — Catálogo paginado
- El catálogo muestra 10 productos por página, con «Anterior» y «Siguiente»; buscar, filtrar u ordenar vuelve a la primera.

## 2026-12-01 — Calidad
- Pruebas de extremo a extremo con Playwright, accesibilidad con axe (tienda y panel, claro y oscuro), prueba de stock concurrente, medición de rendimiento y CI en GitHub.
- Cabecera: copia del emblema de 15 kB en vez de 135 kB (la portada bajó de 2,6 a 2,4 s de LCP); el archivo original no se toca.
- Texto atenuado un poco más oscuro (4,76:1 sobre arena) y nombre accesible del logotipo igual que el texto visible.
- Parches de `cross-spawn` y `ws` en herramientas de desarrollo; sin avisos en lo que viaja al Worker.

## 2026-12-01 — Umbral de stock
- El aviso de stock bajo se configura por producto o por categoría (vacío: el de la categoría, y si no, 3).
- El botón de WhatsApp pasa del verde a un dorado que combina con la paleta, en claro y oscuro, y lleva el logo de WhatsApp.

## 2026-12-01 — Sistema de diseño
- Contraste medido y documentado; borde de campos más visible (3:1) y verde de WhatsApp desde el token.
- Etiquetas de navegación de 12 px.

## 2026-12-01 — Contacto y privacidad
- Pie de página con Instagram, WhatsApp (si hay número en la base) y Privacidad.
- Página `/privacidad` con texto base, pendiente de revisión.

## 2026-12-01 — Buscadores y enlaces compartidos
- `robots.txt`, `sitemap.xml`, URL canónica y datos Open Graph.
- El sitio sigue sin indexarse hasta definir `NUXT_PUBLIC_SITE_URL`.

## 2026-12-01 — Límites y cabeceras
- Límite de 10 peticiones por minuto y cliente (binding de Cloudflare) en acceso, código, recuperación y consultas.
- CSP con nonce y cabeceras de seguridad en la versión compilada; `pnpm test:hardening` contra `pnpm preview`.

## 2026-12-01 — Recuperación de acceso
- «¿Olvidaste tu contraseña?»: enlace por correo de un solo uso; con segundo factor, pide el código.
- `pnpm admin:reset <correo>`: contraseña nueva, segundo factor borrado y sesiones cerradas.

## 2026-11-30 — Publicar con un check
- «Publicado» es una casilla, también al crear: un solo Guardar crea y publica.

## 2026-11-30 — Favoritos y selección
- `/favoritos` y `/seleccion`, guardados solo en el navegador; la selección consulta varias prendas en un mensaje y vuelve a leer precio y stock.
- Barra inferior en móvil.

## 2026-11-30 — Consulta por WhatsApp
- La ficha tiene «Me interesa · WhatsApp» (o «Consultar reposición») con cantidad y mensaje preparado; el clic se registra de forma anónima.
- `pnpm store:whatsapp <número>` guarda el número en la base local.

## 2026-11-30 — Precio al crear el producto
- El formulario de producto nuevo pide precio, tallas, colores y unidades, y crea las variantes al guardar.

## 2026-11-30 — Datos de prueba sin marcas
- Se quitan los rótulos y sufijos «demo» de la tienda, el panel y los datos de prueba; las fotos de muestra pasan a ser fotos normales del producto. Los datos siguen siendo inventados: borrarlos antes de publicar.

## 2026-11-30 — Portada con el catálogo
- La portada muestra recién llegados, destacados y colecciones desde la base.
- La fila de categorías muestra las publicadas en el panel.
- `pnpm db:demo` añade dos colecciones y marca cuatro destacados.

## 2026-11-30 — Menú del panel y campana
- El menú solo muestra las secciones que existen.
- Campana en la cabecera con las variantes activas agotadas o con stock bajo.

## 2026-11-30 — Fotos de producto
- Las fotos se añaden en la propia ficha, también al crear el producto: principal, descripción y quitar; máximo 10.
- El navegador las reduce a 1280 px (WebP, o JPEG si no puede) y el servidor las valida; se guardan en `public/images/products/` (fuera del repositorio) hasta decidir el almacenamiento.
- La lista de productos del panel muestra la miniatura. «Multimedia» sale del menú.

## 2026-11-30 — Inventario y fotos de muestra
- Panel: `/catalogo/panel/inventario` con stock por variante, filtros, ajuste con motivo y últimos 50 movimientos.
- Los productos demo de mujer y unisex muestran fotos de muestra si existen en `public/images/demo/` (local, fuera del repositorio).

## 2026-11-30 — Variantes, stock, publicación y tienda
- Panel: variantes (talla, color, SKU, precio, stock inicial, activa) y ajustes de stock con motivo.
- Publicar exige una variante activa con precio.
- `/catalogo` y `/producto/:slug` leen los productos publicados de la base.

## 2026-11-30 — CMS, categorías y productos
- Panel: categorías (crear, editar, publicar, archivar, eliminar vacías) y productos (lista con búsqueda y filtros, datos generales). Aún sin variantes, fotos ni publicación.
- Dashboard con cifras de la base; datos ficticios con `pnpm db:demo` (solo local).

## 2026-11-30 — CMS, acceso y panel
- `/catalogo/login` y `/catalogo/panel`: correo, contraseña y segundo factor obligatorio; sesión en cookies HttpOnly; el catálogo sigue público.
- Rol `admin`, registro de actividad (alta de TOTP, entradas y salidas) y límite de 5 intentos cada 15 minutos.
- Panel sin cifras: cada indicador dice «No disponible» hasta tener su fuente.

## 2026-11-30 — Tema sin parpadeo
- Al recargar o abrir una dirección directa en modo oscuro ya no se muestra primero el claro.

## 2026-11-30 — CMS, fases 0 y 1
- Documentación, requisitos y ADR del CMS; diseño adaptado a la paleta de la web.
- Políticas de lectura pública (solo contenido publicado, sin escritura) y pruebas de base de datos con `pnpm test:db`.
- Supabase local (CLI 3.4.0, PostgreSQL 17) solo en `127.0.0.1`; registro público desactivado y segundo factor TOTP activo.
- Rol único `admin`, tema claro/oscuro y público por producto (mujer, hombre, unisex).
## 2026-11-29 — Revisión responsive
- Catálogo: el texto del buscador ya no se corta en móvil y «Ordenar por» no se parte ni se sale en tablet.
- Inicio: modelo más grande y enlaces del hero en una línea entre 768 y 1023 px.
- 404: en pantallas bajas (móvil en horizontal) el botón al catálogo se ve sin desplazar.

## 2026-11-29 — Página 404
- Vista de error propia (`app/error.vue`) con la escena «Outfit no encontrado» y acceso al catálogo; sin accesos rápidos ni favoritas.
- Ficha: «Agotado» más legible y sin repetirse en lector de pantalla. Catálogo: precio de tarjeta y orden cuentan las mismas variantes.

## 2026-11-29 — Correcciones de ficha y catálogo
- Ficha: no anuncia disponibilidad sin stock, toda variante con existencias es alcanzable, productos no publicados dan 404 y el aviso de disponible usa el color de éxito.
- Catálogo: corregido el error de lint al limpiar parámetros de la URL.
- Añadido `pnpm test` (runner de Node) para la selección de variantes.

## 2026-11-29 — Ficha demo de producto
- Añadida ruta compartible `/producto/[slug]` para el fixture de desarrollo y enlazada desde la tarjeta del catálogo.
- Selector de atributos dinámicos por variante; combinaciones agotadas no seleccionables. Sin foto sustituta ni CTA comercial para datos demo.
- `pnpm typecheck` pasó; suites de prueba no ejecutadas. Datos PostgreSQL y galería real siguen pendientes.

## 2026-11-29 — Filtros de catálogo
- Añadidos filtros demo de talla, color y disponibilidad, con estado en la URL y coincidencia sobre una misma variante.
- Actualizada la trazabilidad, el backlog y el handoff. API/paginación y datos reales siguen pendientes.

## 2026-11-29 — Buscador responsive
- Buscador con forma pill, foco visible, botón táctil de 44 px y acción de teclado móvil `Buscar`.
- Enter envía la consulta tanto en teclado físico como desde el teclado móvil; se respeta la composición de texto.
- Actualizada la trazabilidad y la memoria operativa. No se añadió ni ejecutó suite de pruebas.

## 2026-11-29 — Inicio de la ruta de catálogo
- `/catalogo` incorpora una vista de desarrollo conectada al fixture contractual marcado demo, con búsqueda, orden por precio, filtros reflejados en URL y estado sin resultados.
- La demo avisa que producto, precio y stock son ficticios, no habilita consultas comerciales y no se muestra en build de producción. La ruta permanece `noindex`.
- `pnpm typecheck` pasó tras corregir el tipo de las imágenes vacías del fixture. No se ejecutaron suites de pruebas.
- PR #2 y PR #3 se integraron en `main`. El commit del catálogo se subió después del merge de PR #3 y se abrió como PR #4 en borrador. TASK-003 sigue sin ejecutarse y catálogo real/API aún pendiente.

## 2026-11-29 — Cabecera, hero y categorías
- Zoom en la foto del hero: al pasar el cursor y, en pantallas táctiles, al tocar. Sin animación con movimiento reducido.
- Selector de tema de un clic (claro/oscuro), sin opción «Sistema». Sombra de los iconos reforzada en modo oscuro.
- Emblema del logo junto a «AURA» en la cabecera (recorte por CSS, asset sin modificar).
- Hero con modelo recortada que sobresale del fondo y carrusel de 12 categorías con iconos en volumen redibujados a partir del tablero de `AURA_MODELOS_E_ICONOS_FINAL.zip`. La foto del hero es la aportada por el propietario (WebP 960 px con transparencia).

## 2026-11-29 — Textos de la home
- Por indicación del propietario (público principalmente femenino), los textos pasan de un enfoque de movimiento a outfits deportivos. Eliminada la leyenda del hero que se solapaba con el logo.
- Público principal femenino, preparado para ambos sexos: textos y títulos sin restringir a mujer (la separación puede hacerse con la jerarquía de categorías existente).
- Hero sin óvalos ni etiquetas decorativas. UI migrada a utilidades Tailwind con layout compartido, sin cambios en `tokens.css`; tamaños ajustados a la escala de DESIGN.
- Cormorant Garamond, Inter y Nunito autoalojadas (`@fontsource`, sin peticiones a terceros). Añadida `/catalogo` con estado vacío.

## 2026-11-28 — TASK-003, esquema PostgreSQL local
- Añadidos config local Supabase, migración inicial para catálogo/variantes/media/stock/config/banners/intenciones y seed sintético exclusivamente draft.
- La migración deja RLS activado y privilegios anon/authenticated revocados hasta la tarea de políticas públicas. No se ha ejecutado localmente ni contra una base remota.
- PR #1 se mergeó en `main`: `926336aed001c210ae30fedcd65d5c25deca930b`.

## 2026-11-28 — Inicio de la web pública
- Preparada la configuración Nuxt/Nitro para Workers y binding local de medios, aún sin validar mediante build/preview.
- Creada primera home Editorial Depth responsive usando el logo entregado y los tokens existentes; incluye navegación a secciones, estado vacío de catálogo y selector persistente de tema.
- Se marca la preview `noindex,nofollow`; no se agregan artículos, precios ni fotografías de muestra.
- Validación bloqueada: no se pudo descargar `vue-tsc` por fallo DNS y el entorno tampoco permite reservar el puerto para el servidor local. No se declara la entrega funcional/terminada.
- Publicado PR #2 en borrador bajo `dmarsal90`, sin coautoría: https://github.com/dmarsal90/aura_fitness/pull/2. Sigue abierto y no mergeado.

## 2026-11-28 — Documentación Fase 0
- Leídos prompt v2 y paquete; preservados recursos extraídos.
- Añadidos requisitos, trazabilidad, plan, arquitectura, seguridad, infraestructura, pruebas, gobernanza y ADR.
- No se implementó aplicación ni se crearon o activaron servicios remotos.

## 2026-11-28 — TASK-001 Foundation
- Fase 1 autorizada por el propietario; se inicializaron scripts Nuxt, configuración TypeScript strict, ESLint, `.nvmrc`, `.gitignore` y política pnpm para permitir únicamente el script de instalación requerido por `esbuild`.
- Fijadas Nuxt 4.7.0, ESLint 10.16.0, `@nuxt/eslint` 1.16.0, TypeScript 5.9.3, Node 22.22.2 y pnpm 12.11.2; generado el lockfile.
- `pnpm install --frozen-lockfile --store-dir=.pnpm-store` completó correctamente; `pnpm peers check` no encontró peer dependencies pendientes. No se ejecutaron lint, typecheck ni build.
- Logo aportado copiado intacto a `public/brand/aura-logo.png`; la diferencia de tagline queda registrada en OQ-015.
- Sin UI de catálogo, migraciones remotas, servicios activados ni despliegue.
- PR #1 abierto bajo `dmarsal90`: https://github.com/dmarsal90/aura_fitness/pull/1. Commits y PR quedan asociados a la cuenta del propietario, sin coautoría.
- Auditoría de fuentes Cloudflare: se registró en OQ-016 la diferencia entre Workers Assets actual y la ruta de migración Nitro `cloudflare_module`; TASK-002 validará la ruta actual localmente.
