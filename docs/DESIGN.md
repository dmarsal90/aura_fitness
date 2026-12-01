# Especificación DESIGN

**Versión:** 0.1.0 · **Fecha:** 2026-11-28 · **Estado:** Fase 0 — documentación

## Fuente de tokens
Tokens aprobados en `reference/aura-web/design/tokens.css`; no duplicar HEX por componente. Prompt y tokens prevalecen sobre elementos de mockups.

| Semántico | Claro | Oscuro |
|---|---|---|
| bg/card/surface | #F7F1E8 / #FFFFFF / #E1D5C7 | #141312 / #22201E / #302B27 |
| ink/muted/border | #39221E / #6B5B53 / #D2C4B6 | #F7F1E8 / #C4B7AA / #51463E |
| action/on-action/focus | #6B443D / #FFFFFF / #6B443D | #D8BFA7 / #241B16 / #D8BFA7 |
| WhatsApp | #11783F (token); medir contraste con texto | propuesta requiere medición en dark |
| success/error | #17683D / #A12626 | #8AD5A6 / #FFB5B5 |

Selector claro/oscuro de un clic; sin elección guardada manda la preferencia del dispositivo (decisión del propietario, 2026-11-29; sustituye al selector claro/oscuro/sistema). 60/30/10 orientativo. Estados semánticos fuera de regla decorativa. AA debe medirse.

## Tipografía/escalas
El PNG transparente `public/brand/aura-logo.png` se usa provisionalmente como asset de marca, sin retoques. Su tagline embebido es inglés y no sustituye el descriptor textual aprobado `FITNESSPORTWEAR`. Arista Pro Bold/Regular condicional; Nunito/system-ui fallback. Cormorant Garamond editorial, Inter UI. Base 16px; metadata 13–14; headings clamp 24–40 móvil /40–64 desktop. Escala propuesta 12/14/16/20/24/32/40/48/64. Body line-height 1.5, labels 1.3, editorial 1.05–1.2; pesos 400/500/600/700 solo si family licencia disponible. No distribuir fuentes propietarias.

## Espaciado y forma
Spacing 4/8/12/16/24/32/48/64px. Cards 24px desktop, 18px mobile; controls 12px; pill 999px; border 1px semántico. Breakpoints propuesta 360/640/768/1024/1280, ajustar por contenido. Sombra/elevación base sutil, hover local sin reflow. Z-index propuesta: base0/media1/control2/sticky10/scrim20/sheet30/toast40.

## Motion y estados
Tokens existentes fast150ms/card300ms/ease `cubic-bezier(.2,.7,.2,1)`. Animación 150–350ms, reduced motion elimina traslación/escala. Focus-visible >=2px y contraste medido; hover/active/disabled/loading distintos por forma/texto y tono. Icono Lucide 20–24px.

## Componentes
Botones principales/secundarios/WhatsApp con alto 44–52px; inputs con label/hint/error anunciado; filtros/chips con estado textual/reset; badges stock/agotado/descuento solo dato verificado; diálogo/sheet con focus trap/Escape/retorno; galería con controles teclado/alt/swipe opcional; skeleton aria-hidden/región busy; vacío/error con recuperación; selector tema con modo activo; WhatsApp explica salida a externo y no funciona sin teléfono.

## Card overflow obligatorio
Capas independientes superficie, imagen, pie. Radio 20–24px (16–20 móvil), overflow inicial 8–16px, elevación adicional 18–32px, escala 1.04–1.07, 250–350ms. Wrapper visible y espacio reservado; no mover vecinos. Sin clipping accidental padre/scroll horizontal. Stacking local, no ocultar botones/focus. Touch feedback y reposo visible sin hover. `(hover:hover) and (pointer:fine)` para elevación. Focus-visible visible. Reduced motion elimina escala/traslación. Imagen opaca fallback contenido; no fingir transparencia. Mantener color/proporción real.

Sombras, foco, green contrast y layouts concretos son propuesta a validar en implementación contra tokens y AA.

## Fase 2 — CMS (2026-11-30)
El panel de administración usa los mismos tokens, tipografías y tema que la tienda. Sus reglas propias están en [CMS-DESIGN.md](CMS-DESIGN.md); la parte pública no cambia.
