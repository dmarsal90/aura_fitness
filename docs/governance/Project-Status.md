# Estado del proyecto

**Versión:** 0.1.4 · **Fecha:** 2026-12-01 · **Estado:** Web pública y CMS en curso, en local

## Estado actual (2026-12-01)
- Web pública: portada, catálogo, ficha, favoritos, selección, consulta por WhatsApp y registro anónimo de clics, leyendo de la base local.
- Panel: solicitudes de acceso aprobadas por un admin (ADR 0016, sin probar de extremo a extremo), acceso con segundo factor, dashboard, categorías, productos, variantes, stock, inventario, fotos y campana de stock.
- Sin construir: colecciones, atributos, subcategorías, biblioteca multimedia, apariencia, actividad, configuración, seguridad y correos.
- Antes de abrir la tienda: WhatsApp confirmado, recuperación de acceso, almacenamiento de fotos, datos y fotos reales (borrar los inventados), límite de peticiones, SEO, accesibilidad, legal y entorno remoto.
- Git: PR #5, #6 y #7 abiertos; `feat/cms-muestras-inventario` sin push.
- Verificado el 2026-12-01 en `feat/cms-muestras-inventario`: `pnpm lint`, `pnpm typecheck`, `pnpm test` (19/19), `pnpm test:db` y `pnpm build` terminan sin errores. No se repitió la revisión en navegador, `preview` ni dispositivo real.

**Próximo paso propuesto (pendiente de aprobación):** fusionar #5–#7; después configuración (WhatsApp) y recuperación de acceso.

Lo que sigue es histórico.

## Estado al 2026-11-29
- Objetivo actual: desarrollar paso a paso la web pública local, empezando por la experiencia de catálogo, y conservar los cambios visuales del propietario.
- El propietario informa que Nuxt inició localmente, el build funciona tras instalar `vue-tsc` aparte y la web está abierta en Chrome. El agente no observó esa sesión de navegador.
- PR #1, #2 y #3 están mergeados. PR #3 se integró en `main` como `0e92e05b92178ea419d22703f9e8362b846d029e`. El commit `8c35be4` del catálogo se subió después del merge y se publicó como PR #4: https://github.com/dmarsal90/aura_fitness/pull/4. No se agregó coautoría.
- La rama de trabajo es `codex/task-002-workers-runtime`. El propietario añadió cambios visuales en commits previos: home orientada a outfits, Tailwind, layout compartido, tema claro/oscuro, emblema, hero con foto, carrusel de categorías e inicio de `/catalogo`.
- En `/catalogo`, el buscador y los controles son redondeados; Enter envía la consulta. El fixture local permite filtrar por talla, color y disponibilidad, persiste estos filtros en la URL y comprueba que coincidan en la misma variante. Los datos demo siguen marcados como ficticios y solo se muestran en desarrollo; producción muestra el estado de catálogo en preparación.
- `pnpm typecheck` terminó sin errores después de alinear el fixture con `Product`. El primer intento encontró inferencia `never[]` para las imágenes vacías; quedó resuelto. No se ejecutaron suites de pruebas.
- TASK-002: build y servidor local informados funcionando por el propietario; `pnpm typecheck` exitoso en el cambio actual. `pnpm preview` en Workers sigue pendiente.
- TASK-003: configuración, migración y seed locales escritos; ninguna migración se ha ejecutado. No hay base remota vinculada.
- TASK-005: home revisada por el propietario; faltan revisión a11y completa, flash inicial y comprobaciones táctiles/teclado.
- TASK-007: interfaz de catálogo iniciada con fixture local. Consulta real, paginación y filtros combinados dependen de TASK-003/004/006 y siguen pendientes.
- TASK-008: ficha demo enlazada desde la tarjeta, con atributos de variante disponibles y opción agotada deshabilitada. Fotos reales, galería completa, consulta PostgreSQL y pruebas siguen pendientes.
- No hay fotos comerciales de producto. La foto de hero existe en `public/hero/model.webp`; autorización de publicación pendiente. No se han activado servicios ni desplegado.
- Sin porcentaje de avance: no existe fórmula acordada.

## Próximo paso (2026-11-29)
Continuar el catálogo por partes. Acordar con datos locales los slugs reales de categorías y después conectar el listado únicamente cuando el esquema y las políticas públicas de lectura estén preparados. Mantener cualquier fixture demo fuera de producción y sin indexación. No migrar una base remota ni desplegar.

## Estado al 2026-11-30
- CMS autorizado por fases; aprobadas la 0 (documentación) y la 1 (base local), en la rama `feat/cms`.
- PR #4 mergeado en `main` (`1d8833f`).
- Hecho: documentación del CMS, migración de lectura pública y `pnpm test:db`.
- No hay panel, autenticación ni conexión de la tienda con la base. Sin recursos remotos.
- Próximo paso: aprobar la fase 2 (Auth, MFA, roles y estructura del panel).

**2026-11-30:** fase 2 del CMS funcionando en local (acceso con segundo factor y panel base). Nada remoto ni desplegado.

**2026-11-30 (más tarde):** en local, el panel edita categorías, productos, variantes y stock, y la tienda muestra lo publicado. Faltan fotos. Nada remoto ni desplegado.
