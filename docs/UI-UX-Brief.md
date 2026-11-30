# Brief UI/UX

**Versión:** 0.1.0 · **Fecha:** 2026-11-28 · **Estado:** Fase 0 — documentación

## Dirección artística
Editorial Depth: claridad/composición y producto protagonista inspirados en Apple; dirección editorial y calidez de Oura; controles de talla/color/filtros comerciales observados en Nike. AURA decide marca, paleta y composición propia. No copiar interfaces, logos, fuentes ni activos. Shopify/Linear solo CMS futuro.

## Bocetos y fuentes
`01-aura-light-dark-mobile.png`: comparativa desktop/móvil y demo hover. Se descartan Cuenta, MXN, halos/brillos; el prompt manda. `02-editorial-depth-concept.png`: home clara/oscura, categorías, cards, ficha y hover, referencia conceptual. Ropa, textos y precios no son inventario. Imagen de marca original crop es 96×96; ampliaciones no ganan detalle. Pedir master autorizado. `design/tokens.css` y `design/DESIGN.md` son fuente visual base. El propietario aportó `public/brand/aura-logo.png` (PNG RGBA con transparencia, 719×1483) para usar desde F1. No modificar el asset. Su leyenda integrada dice “Fitness & sportswear”, distinta del descriptor textual aprobado `FITNESSPORTWEAR`; preservar el archivo y revisar OQ-015 antes de publicación. Referencias consultadas: [Apple](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/apple/DESIGN.md), [Oura](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/oura/DESIGN.md), [Nike](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/nike/DESIGN.md).

Apple aporta jerarquía limpia/producto protagonista y tarjetas; Oura serif editorial/paleta cálida; Nike controles comerciales. Original AURA: identidad, tonos, combinación serif/sans, cutout/overflow, tema y flujo WhatsApp. No adoptar fuentes ni colores de marcas externas.

## Mobile-first y arquitectura
Desde 320 px; header compacto; hero sin ocultar catálogo; categorías, novedades, destacados, colecciones y footer. Catálogo filtros/results/orden; bottom sheet móvil, panel desktop. Ficha prioriza galería/atributos/stock/WA. Nav Inicio/Catálogo/Favoritos/Selección; sin Cuenta. Grid 1 columna muy estrecho, 2 cuando tarjeta legible, 3–4 escritorio. CTA sticky con safe-area.

## Tipografía, color e interacción
Arista Pro bajo licencia; fallback Nunito/system-ui; Cormorant Garamond editorial; Inter UI. Tokens fuente en paquete. 60/30/10 orienta superficie, no acentos semánticos. Verificar AA, no declararlo medido aún. Lucide 20–24px, controles táctiles 44px recomendado. Etiquetas swatch, focus-visible, reduced motion, errores/loading/vacío/agotado accesibles. Fotos únicamente autorizadas, sin claims de salud.

## Cards overflow
Superficie, cutout y pie en capas. Radio 20–24px desktop /16–20 móvil; salida 8–16px reposo; hover añade 18–32px, scale 1.04–1.07, 250–350ms. Wrapper visible con espacio reservado, sin mover vecinos ni scroll horizontal. Solo superficie/pie puede recortar. Z local. Hover con pointer fino; touch tiene salida base/feedback; focus-visible equivalente sin tapar control. Reduced motion quita escala/traslación. Foto opaca queda dentro sin fingir alfa. Preservar colores/proporción. Sin clipping padre.

Pendientes: licencias/fuentes, fotos/cutouts de catálogo y texto comercial. Ver OQ.

## Fase 2 — CMS (2026-11-30)
El CMS toma la composición del boceto aprobado y la identidad de la web. La referencia Shopify/Linear es de claridad y densidad, no de colores ni marcas. Detalle en [CMS-DESIGN.md](CMS-DESIGN.md).
