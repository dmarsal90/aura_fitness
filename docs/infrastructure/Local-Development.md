# Desarrollo local

**Versión:** 0.1.2 · **Fecha:** 2026-11-28 · **Estado:** TASK-002/TASK-003/TASK-005 en curso

## Requisitos fijados
Node 22.22.2 (`.nvmrc`) y pnpm 12.11.2 (`packageManager` en `package.json`). Ejecutar comandos desde el directorio que contiene el `package.json` Nuxt. En el workspace actual es `~/Proyectos/aura_fitness/aura_fitness`; la carpeta exterior `~/Proyectos/aura_fitness` tiene otro `package.json` ajeno al checkout que solo declara `test`.

Instalación reproducible: `pnpm install --frozen-lockfile`. Scripts: `pnpm run dev`, `pnpm build`, `pnpm preview`, `pnpm typecheck` y `pnpm lint`. `preview` genera build Nuxt y abre Wrangler local con workerd; no despliega. Nuxt genera tipos mediante `postinstall`. La home inicial está en progreso; el build necesita `vue-tsc`, y el servidor local aún no se verificó en la ruta correcta.

TASK-003 añadió `supabase/config.toml` y una migración/seed local. Con Supabase CLI y Docker instalados, el flujo previsto es `supabase start`, `supabase db reset` y `supabase status`, siempre local y desde el directorio del checkout. No ejecutar `--linked`, `--remote`, `db push` ni enlazar un proyecto hosted en esta fase. La migración no se ha ejecutado. CLI/Docker permanecen pendientes de instalación/verificación.

## Flujo objetivo reproducible
1. Clonar repo y revisar AGENTS/status/handoff.
2. Instalar exactamente desde lockfile (`pnpm install --frozen-lockfile`).
3. Copiar `.env.example` a env local sin usar datos reales ni commitear secretos.
4. Iniciar Supabase local, aplicar migraciones locales y seed demo claramente ficticio.
5. Ejecutar Nuxt con emulación Workers/bindings y R2 local de Wrangler.
6. lint/typecheck/unit/integration; `pnpm exec playwright test` solo con infra local; build y preview local Workers.
7. Verificar logs y eliminar datos demo de contexto comercial.

Los comandos exactos deben actualizarse luego de probar; no fingir que están disponibles actualmente.

## Fase 2 — CMS (2026-11-30)
`pnpm test:db` aplica migraciones y seed sobre un contenedor `postgres:17.11-alpine` desechable y sin red, y ejecuta `tests/db/rls.sql`. Requiere Docker. `tests/db/bootstrap.sql` crea los roles que Supabase trae de serie.

Con Docker instalado por snap, AppArmor puede impedir `docker stop`/`rm`; el script detiene PostgreSQL desde dentro del contenedor.

`pnpm db:start` levanta Supabase local (CLI 3.4.0, PostgreSQL 17, Auth, API, Mailpit) en la red `aura-local`, publicado solo en `127.0.0.1` (API 54321, base 54322, correo 54324). No usar `supabase start` a secas: abre los puertos a toda la red. `pnpm db:stop` lo detiene sin borrar datos. La primera descarga son unos 830 MB (el CLI baja también realtime y storage aunque se excluyan).

## Entrar al panel en local
1. `pnpm db:start` y, la primera vez, `DO_NOT_TRACK=1 pnpm exec supabase migration up`.
2. `pnpm admin:create [correo]`: crea la cuenta, muestra la contraseña una sola vez y completa `.env`.
3. `pnpm dev` y abrir `http://127.0.0.1:3000/catalogo/login`; la primera vez hay que registrar el código QR en una app de autenticación.

Contraseña olvidada: «¿Olvidaste tu contraseña?» en el acceso envía un enlace (en local llega a `http://127.0.0.1:54324`); si hay segundo factor, pide su código antes de cambiarla. Tras cambiar `supabase/config.toml` o la plantilla, reiniciar con `pnpm db:stop && pnpm db:start`. `pnpm test:access` necesita además `pnpm dev --host 127.0.0.1`.

Si se pierde la app de autenticación: `pnpm admin:reset <correo>` pone una contraseña nueva, borra el segundo factor, cierra las sesiones abiertas y lo anota en `audit_log`. Solo para cuentas administradoras y, por ahora, solo en local. `pnpm test:access` lo comprueba.

`pnpm db:demo` carga categorías, productos, variantes y clics inventados (`supabase/seed-demo.sql`) en la base local. Se puede repetir; no borra ni cambia lo que ya existe. No ejecutarlo contra un proyecto remoto.

## Pruebas de calidad
- `pnpm test:e2e`: recorrido de la tienda en Chrome (consulta por WhatsApp, favoritos, privacidad, 404, acceso al panel y sin scroll horizontal a 360 px). Usa el servidor de desarrollo en `127.0.0.1:3000` y la base local.
- `tests/e2e/a11y.spec.ts` y `admin.spec.ts` (dentro de `pnpm test:e2e`): axe con WCAG 2.2 AA en las páginas públicas, el acceso y el panel, en tema claro y oscuro. Axe no detecta todo: sigue haciendo falta revisión manual con lector de pantalla.
- `pnpm test:perf`: LCP y CLS en un móvil emulado (CPU ×4, red lenta) sobre el build con `pnpm preview`, mediana de tres pasadas. Objetivo LCP ≤ 2,5 s y CLS ≤ 0,1; en la última medición la portada dio 2,4 s, el catálogo 0,5 s y la ficha 1,4 s.
- `pnpm test:stock`: 20 ventas a la vez contra 10 unidades (deben pasar exactamente 10) y una clave repetida (se aplica una vez). Crea y borra sus propios datos.
- `pnpm test:hardening`: cabeceras, CSP y límite de peticiones; necesita `pnpm preview` en marcha.
- CI (`.github/workflows/ci.yml`): lint, typecheck, pruebas unitarias, build y `pnpm audit --prod`. Las pruebas con base de datos y navegador solo corren en local.
- Avisos de `pnpm audit` que quedan: dos de `minimatch` dentro de `nitropack` (herramienta de build, no viaja al Worker); se quitarán al actualizar Nuxt.
- `pnpm test:photos`: sube una foto y su copia, comprueba que un borrador solo lo ve la administradora, que al publicar se abre a todos con caché larga, y que al quitarla se borran las dos. `tests/e2e/photos.spec.ts` sube desde el panel una foto de 2400 × 1800 llena de ruido y comprueba que queda en 1280 px y 2 MB como máximo.

## Fotos en local
Las fotos viven en el bucket R2 emulado de `nuxt dev` (`.wrangler/state`, fuera del repositorio). `pnpm photos:upload --from <carpeta>` copia a ese bucket las fotos ya preparadas de una carpeta (por ejemplo `../fotos-de-muestra/images/products`).
