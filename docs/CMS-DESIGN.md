# Diseño del CMS

**Versión:** 0.1.0 · **Fecha:** 2026-11-30 · **Estado:** Aprobado como dirección; sin implementar

## Fuentes y decisiones del propietario
- Especificación: [`reference/cms/SPEC-CMS.md`](../reference/cms/SPEC-CMS.md).
- Composición: [`reference/cms/dashboard-boceto.webp`](../reference/cms/dashboard-boceto.webp). Sus cifras, nombres, SKU y fotos son ficticios.
- 2026-11-30: no se entregó el paquete `design/CMS-DESIGN.md` citado por la especificación. Se diseña desde la web actual y el boceto, como un panel de administración con métricas.
- El boceto se adapta a la paleta de la web: mismos tokens, tipografías y botones. No se añaden tokens.
- Tema claro y oscuro con un clic, como la web. Sustituye el «claro/oscuro/sistema» de la especificación.
- Un solo rol: `admin` (decisión del 2026-11-30; sustituye `owner`/`admin`/`editor`).
- La tienda vende principalmente ropa de mujer y también de hombre: cada producto indica público (mujer, hombre o unisex), sin valor por defecto. Las categorías son comunes y el panel permite filtrar por público.

## Adaptación del boceto

| Boceto | En el CMS |
|---|---|
| Amarillo de acento | `--aura-action` / `--aura-on-action` |
| Fondo y tarjetas negros | `--aura-bg` y `--aura-card` del tema activo |
| Sidebar oscuro | tokens oscuros en ambos temas (`data-theme="dark"` sobre el sidebar) |
| Verde «Publicado» | `--aura-success` con punto y texto |
| «Stock bajo» ámbar | borde y texto `--aura-action` con icono; «Agotado» usa `--aura-error` |
| Gráficos | `action`, `muted`, `border`, `surface`, siempre con etiqueta además del color |
| Titulares serif | Cormorant Garamond; UI en Inter; marca igual que el header público |
| Tarjeta «Nueva Colección» | vista de la portada actual con acceso a Apariencia; sin campañas inventadas |
| Menú «Marketing» y botón de ayuda | fuera: no están en la especificación |
| Variaciones «+8,5 %» y visitas | solo con datos reales suficientes; si no, «No disponible» |

## Estructura
- Layout `admin` separado del público. El catálogo no enlaza al panel.
- Sidebar 248 px, plegado 72 px; en móvil, drawer con foco atrapado.
- Navegación: Dashboard; Productos (todos, nuevo, categorías, colecciones, atributos); Inventario; Multimedia; Apariencia; Actividad; Notificaciones; Configuración; Seguridad.
- Header: buscador (Ctrl/⌘ K), tema, notificaciones, perfil y salida. Enlace «Ver catálogo».
- Dashboard: cuatro indicadores (publicados, unidades, clics de WhatsApp, stock bajo/agotado), tendencia, distribución por categoría, acciones rápidas, productos recientes y portada actual. En móvil se apilan en ese orden.

## Componentes y accesibilidad
Cards de radio 18 px; controles con `--aura-radius-control`; botón primario `btn-primary`. Transiciones 150–250 ms. WCAG 2.2 AA como objetivo, foco visible, objetivos táctiles de 44 px, reduced motion, estados vacío, carga, error y confirmación. Tablas con paginación, filtros y orden en servidor; en móvil, listas compactas sin desbordar la página.
