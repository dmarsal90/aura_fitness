# Especificación DESIGN

**Versión:** 0.1.0 · **Fecha:** 2026-11-28 · **Estado:** Fase 0 — documentación

## Fuente de tokens
Tokens aprobados en `reference/aura-web/design/tokens.css`; no duplicar HEX por componente. Prompt y tokens prevalecen sobre elementos de mockups.

| Semántico | Claro | Oscuro |
|---|---|---|
| bg/card/surface | #F7F1E8 / #FFFFFF / #E1D5C7 | #141312 / #22201E / #302B27 |
| ink/muted/border | #39221E / #6B5B53 / #D2C4B6 | #F7F1E8 / #C4B7AA / #51463E |
| action/on-action/focus | #6B443D / #FFFFFF / #6B443D | #D8BFA7 / #241B16 / #D8BFA7 |
| WhatsApp (dorado) / texto | #C8993A / #39221E: 5,7:1; al pasar el cursor #B8892B: 4,7:1 | #C9A24B / #241B16: 7,0:1; al pasar el cursor #B58B38: 5,4:1 |
| control-border (campos) | #8C7B6F | #7A6C62 |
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

## Sistema de diseño medido (2026-12-01)
Un sistema de diseño asistido por la herramienta UI UX Pro Max propuso «Liquid Glass» con oscuro y dorado; se descartó porque contradice la marca aprobada (marfil, espresso y arcilla, Cormorant e Inter). Se conserva la dirección «Editorial Depth» y se documenta y mide lo que ya existe.

**Contraste medido** (WCAG 2.2, texto normal 4,5:1; bordes de controles 3:1):

| Par | Claro | Oscuro |
|---|---|---|
| ink sobre fondo / tarjeta | 13,2 / 14,8 | 16,5 / 14,5 |
| muted sobre fondo / tarjeta | 5,8 / 6,5 | 9,5 / 8,3 |
| muted sobre surface | **4,48 (por debajo de AA; no usarlo para texto sobre surface)** | 7,1 |
| on-action sobre action | 8,3 | 9,6 |
| error sobre tarjeta | 7,5 | 9,7 |
| éxito sobre tarjeta | 6,8 | 9,4 |
| borde decorativo sobre fondo | 1,5 (solo divisores) | 2,0 |
| control-border sobre fondo / tarjeta | 3,6 / 4,1 | 3,7 / 3,2 |

**Reglas**
- Los campos, selectores y casillas usan `control-border`; el borde decorativo `border` solo separa secciones.
- Ningún HEX suelto en componentes: todo sale de `tokens.css` (el botón de WhatsApp es `bg-whatsapp text-on-whatsapp`, dorado en ambos temas por decisión del propietario (2026-12-01), no el verde de la marca WhatsApp).
- Texto funcional de al menos 12 px; contadores e insignias de 11 px; el 9 px es solo del logotipo.
- Táctiles de al menos 44 px; foco visible de 2 px; movimiento reducido respetado.
- Iconos Lucide de 20 a 24 px, nunca emojis.

**Escalas**: texto 12/14/16/20/24/32/40/48/64; espacio 4/8/12/16/24/32/48/64; radios 12 (controles), 18 a 24 (tarjetas), pill; movimiento 150 y 300 ms con la curva del token.

**Componentes en uso**: cabecera con navegación y accesos guardados, barra inferior móvil, pie con Instagram, WhatsApp y Privacidad, tarjeta de producto con salida de imagen, selector de talla y color, botón de WhatsApp, filtros y orden, pantallas de acceso y recuperación, y las del panel (ver [CMS-DESIGN.md](CMS-DESIGN.md)).

**Pendiente de medir**: aviso de stock bajo y estados de carga sobre `surface`, y la imagen de marca en tema oscuro.
