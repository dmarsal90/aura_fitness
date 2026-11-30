# PRD — AURA Fitnessportwear

**Versión:** 0.1.0 · **Fecha:** 2026-11-28 · **Estado:** Fase 0 — documentación

## Visión
Identidad comercial: AURA Fitnessportwear, usuario de Instagram exacto `aura_fitnessportwear`. Escaparate público mobile-first para personas que llegan desde Instagram, Facebook, WhatsApp o navegador: descubrir prendas/accesorios, revisar variante y disponibilidad y preparar consulta directa por WhatsApp. La negociación y cualquier venta ocurren fuera de la web.

## Problema, objetivo y propuesta
La tienda necesita presentar catálogo y detalles de variantes de forma editorial y confiable sin obligar a crear cuenta o checkout. Objetivos: que el catálogo real sea fácil de descubrir, compartir y consultar; evitar mensajes sin contexto; mantener precio/inventario correctos. Métricas: visitas a ficha, consultas de búsqueda sin resultados, selecciones/clics de intención, errores y CWV medidos. No inferir conversación o venta de clic; no trackers por defecto.

## Personas
Visitante social sin cuenta; persona que compara color/talla; operador que responde en WhatsApp; futuro operador de catálogo vía CMS (fuera F1). Público principal femenino, con el catálogo preparado para ambos sexos (decisión del propietario, 2026-11-29; ropa de hombre sin confirmar). No asumir país, escalas universales o beneficios de salud.

## Alcance
Inicio, colecciones, categorías/subcategorías, catálogo, buscador, filtros y orden; ficha y galería; atributos, color, talla, cantidades, precio/descuento, disponibilidad/inventario por variante; favoritos y cesta local; consulta individual/múltiple WhatsApp; evento anónimo de interés; SEO/OG; responsive, accesibilidad, temas, estados de carga/vacío/error/agotado; PostgreSQL y R2 reales F1; contratos de CMS futuro.

## Exclusiones
Login/registro/perfiles/contraseñas de clientes, checkout, pasarelas de pago, suscripciones, reserva/descuento automático, multi-tenant, microservicios, CMS UI/CRUD/Auth/MFA en F1, WhatsApp Business API, Resend F1, upload público. Consulta no es compra confirmada.

## Historias y aceptación
- Como visitante, exploro catálogo sin login: rutas públicas sin cuenta.
- Filtro atributos: coincidencia talla/color/stock de una misma variante.
- Selecciono variante/cantidad: stock/precio revalidados y cantidad no superior al inventario publicado.
- Guardo favoritos/cesta: estado local versionado, validado, sin PII y no autoritativo.
- Consulto por WA: mensaje con producto/SKU/atributos/cantidad/precio/total/URL; confirmo envío en WhatsApp.
- Operador prepara catálogo: DB/R2 con datos reales en producción, medios verificados y sin fallback a fixtures.
Criterios específicos en `testing/Acceptance-Criteria.md` y pruebas enlazadas RTM.

## Reglas
IDs/slug/SKU estables; precio en unidad menor entera, moneda ISO configurada; stock entero >=0 por variante. Descuento exige dato/regla válida. No asumir tallas. Cantidad no puede exceder stock conocido y servidor revalida. Sin teléfono/moneda/dominio/fotos reales, no publicar comercialmente. Agotado puede tener CTA separado de reposición. Ninguna interacción descuenta stock.

## MoSCoW
**Must:** catálogo sin login, DB/R2, variantes/filtros, WA, persistencia local, intent anónimo, SEO/OG, responsive, accesibilidad, pipeline y seguridad. **Should:** paging cursor, sitemap/robots, estados completos. **Could:** zoom no intrusivo/carga progresiva si aporta valor. **Won't F1:** pago, cuenta, CMS, correo, WA API.

## Restricciones, dependencias y futuras capacidades
Dependencias: número autorizado, moneda/locale, dominio, fotos/derechos, logo master, licencias de fuentes, datos reales, política legal/privacidad y decisión de coste. CMS futuro gestiona catálogo/stock/media/config/publicación/eventos/admin. Catálogo de requisitos individualizados en RTM (148 IDs al corte de esta versión).

## Fase 2 — CMS (2026-11-30)
El propietario autoriza por fases un CMS privado «Commerce Studio» para una sola tienda, utilizable por una persona no técnica, integrado en esta aplicación. Reemplaza la exclusión de CMS de la fase 1; el resto de exclusiones (cuentas de visitante, checkout, pagos, multi-tenant) se mantiene.

Módulos: dashboard, productos y variantes, categorías, colecciones, atributos, inventario, multimedia, apariencia, actividad, notificaciones, configuración y seguridad (CMS-005..015). Público principal femenino y también ropa de hombre (confirmado el 2026-11-30): cada producto indica mujer, hombre o unisex (CMS-016). Las ventas manuales son movimientos de stock, no pagos. No se muestran métricas inventadas.
