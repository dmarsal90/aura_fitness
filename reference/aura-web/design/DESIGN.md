# AURA — Editorial Depth

Diseño del escaparate público, fase 1. Apple: composición limpia, producto protagonista, tarjetas redondeadas y microinteracciones. Oura: dirección editorial cálida y combinación serif/sans. Nike: controles de variantes y filtros comerciales. Referencias: [Apple](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/apple/DESIGN.md), [Oura](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/oura/DESIGN.md), [Nike](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/nike/DESIGN.md). No copiar identidades ni tipografías propietarias.

## Marca
AURA / FITNESSPORTWEAR, Arista Pro Bold / Regular bajo licencia web; fallback Nunito. Icono monocromático original provisional extraído de captura; fondo blanco, sin anillo de Instagram. Cormorant Garamond para titulares editoriales; Inter para UI. Usar logotipo original de alta resolución cuando esté disponible.

## Tokens
Ver tokens.css. Light: marfil cálido, blanco, arena, espresso y arcilla. Dark: carbón cálido, grafito, beige para CTA. 60/30/10 orientativo; el dorado del botón de WhatsApp es semántico (decisión del propietario, 2026-12-01). No gradientes cromáticos ni acento lima. Contraste AA verificado durante implementación. Tipos: cuerpo 16px, metadata 13–14px, títulos 24–40px móvil / 40–64px desktop mediante clamp. Espaciado 4/8/12/16/24/32/48/64. Radio cards 20–24px desktop, 16–20px móvil. Botones cápsula, altura recomendada 44–52px. Iconos Lucide 20–24px.

## Tarjetas
Capa fondo redondeado, capa recortada transparente del producto, capa de información inferior independiente. Overflow exterior visible con margen reservado; reposo 8–16px fuera del borde, hover 18–32px adicionales, escala leve 1.04–1.07, 250–350ms. En touch reposo visible sin hover. No cortar contenido, no layout shift, respetar focus y reduced-motion. Foto rectangular sin máscara utiliza fallback contenido. No usar fotografías de las maquetas como inventario real.

## Flujo
Hero breve, categorías, recién llegados, destacados y colecciones. Grid de dos columnas móvil cuando quepa, 3–4 desktop; ficha con galería, color, talla, cantidad, stock y CTA WhatsApp. Navegación inferior Inicio/Catálogo/Favoritos/Selección. Sin cuenta, registro ni checkout. Tema claro/oscuro/sistema persistente. CMS diferido.

Los mockups son referencias conceptuales; ignora el icono de Cuenta, los importes MXN, el halo coloreado residual y las decoraciones multicolor. El prompt y los tokens prevalecen.

## Medios responsive
Consumir variantes optimizadas de R2 mediante contrato de catálogo; conservar alfa del cutout, anclaje, color real y fallback rectangular. Ver `../media/IMAGE-PIPELINE.md`. No modificar la identidad visual aprobada.
