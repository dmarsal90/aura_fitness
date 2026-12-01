# Pipeline de imágenes

**Versión:** 0.1.0 · **Fecha:** 2026-11-28 · **Estado:** Documentación Fase 0

## Alcance y perfiles
Fase 1: módulo reutilizable e importador local autorizado; no UI de subida CMS, no endpoint anónimo. Ficheros fuente: `reference/aura-web/media/IMAGE-PIPELINE.md` y `image-presets.json`. Entrada inicial: max 20 MB, 40 MP, lado 12,000 px; validar bytes, firma/estructura antes de decodificar, orientación EXIF única, sRGB, stripping EXIF/GPS, no upscale, proporción, alfa. Rechazar SVG/animación; HEIC solo con codec comprobado.

| Perfil | Longitud máxima | Calidad inicial | Objetivo aproximado |
|---|---:|---:|---:|
| thumbnail | 320 | 80 | 20–50 KB |
| card | 640 | 85 | 60–120 KB |
| detail | 1280 | 90 | 150–300 KB |
| zoom | 1920 | 92 | 250–500 KB |
| cutout | 1024 | 90 adaptativa | 100–250 KB |
| hero | 1920 | 88 | 200–400 KB |
| category | 800 | 85 | 80–150 KB |

Peso no es hard cap ni licencia para degradar; WebP lossy no se llama lossless; WebP lossless cuando alfa/gráfico/color lo justifica, AVIF opcional con fallback y prueba de compatibilidad. Eliminar fondo es operación independiente, no efecto de codec. Validar color real y halos sobre ambos temas.

## Arquitectura
Browser future: Worker + createImageBitmap/OffscreenCanvas si disponible; Pica para resize, @jsquash/webp/avif WASM si compatibility/performance comprobada; SubtleCrypto SHA-256. Fallback importador local seguro (Sharp u otro evaluado) evita carga de WASM y cómputo pesado en Workers. Detección capability y fallback sin bloquear UI. Backend revalida firma, dimensiones y límites independientemente, redecodifica aislado según budget. Si imposible de validar de manera segura con Workers Free, solo import local autorizado; bloquear publicación de medios no verificados.

## R2 y consistencia
R2 Standard, staging/original privado, derivados públicos aprobados. Límite interno 9 GB y alertas 70/85/95% de cuota 10 GB-month; medición agregada de buckets y A/B, reserva bytes concurrentes. URLs versionadas, cache-control, dimensiones y alt, `srcset/sizes`; borrar huérfanos con dry-run y comprobar referencias. DB conserva metadatos/key, no blob. No facturación remota sin autorización.
## Compatibilidad consultada (2026-11-28)
Cloudflare Workers guía Nuxt y limitaciones constan en `Infrastructure.md`; no se procesarán archivos pesados en el Worker. Web APIs: WHATWG HTML indica OffscreenCanvas actual en Firefox 105+, Safari 16.4+, Chrome 69+ y Edge 79+; MDN señala que está disponible en Web Workers y es ampliamente disponible desde marzo 2023. Es compatibilidad del API, no de todos los encoders ni de WebViews antiguas. `createImageBitmap` en Worker tiene soporte en motores actuales según HTML/MDN; detectar en runtime y fallback a canvas main thread o import local. `SubtleCrypto.digest` requiere contexto seguro y no streaming; tamaño debe acotarse. Pica indica que WebWorkers/WASM/createImageBitmap son opcionales y cae a JS/canvas, pero versiones/límites actuales deben probarse antes de fijar. @jsquash usa WASM y carga de assets requiere bundler/paths; no se presume soporte de AVIF en todo móvil. Matriz Playwright en navegadores objetivo y prueba de dispositivo real para memoria, orientación, alfa y fallback son gate obligatorio.

Fuentes primarias/técnicas: [HTML Standard canvas](https://html.spec.whatwg.org/multipage/canvas.html), [MDN OffscreenCanvas](https://developer.mozilla.org/en-US/docs/Web/API/OffscreenCanvas), [Pica repo](https://github.com/nodeca/pica), [@jsquash/avif package](https://www.npmjs.com/package/@jsquash/avif). La lista de soporte cambia y no constituye QA móvil del proyecto.

## Fase 2 — CMS (2026-11-30)
El CMS reutiliza estos perfiles y límites (IMG-017..019, [ADR 0013](../adr/0013-cms-media.md)). El pipeline todavía no está implementado.
