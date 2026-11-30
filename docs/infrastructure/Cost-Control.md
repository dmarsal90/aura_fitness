# Control de costes y cuotas (consulta 2026-11-28)

**Versión:** 0.1.0 · **Fecha:** 2026-11-28 · **Estado:** Documentación Fase 0

| Servicio | Límite/precio oficial consultado | Riesgo | Control |
|---|---|---|---|
| Workers Free | 100k req/día, 10 ms CPU, 128 MB, 50 subrequests externos/request | exceso falla; Paid desde $5/mes si se activa; cuotas mutables | alertas/limites; no activar paid; perfil CPU |
| R2 Standard | free 10 GB-month, 1M A, 10M B, egress free; luego $0.015/GB-month, $4.50/M A, $0.36/M B | facturación por consumo; operaciones inesperadas | límite interno 9 GB, medir A/B de cuenta, alertas 70/85/95, budget si disponible |
| Supabase Free | DB 500 MB, egress 5 GB, archivos 1 GB, pausado tras una semana baja actividad | pausas, cuotas y ausencia de backups descargables | monitoreo, export/restore ensayado; plan producción no decidido |
| Resend futuro | Free 3k/mes y 100/día; Pro $20/mo, overage 0.90/1k | servicio fuera F1 y pagos automáticos | no activar en F1; autorización futura |
| Dominio IONOS | coste compra/renovación/impuestos no verificado | coste anual y renovación | propietario confirma precio/renovación antes de compra |

R2 cuota de 10 GB es GB-month compartida: operaciones A/B también cuentan; lectura CDN a través de R2 puede contar Class B y otros buckets/cargas de cuenta comparten consumo. 9 GB es control interno, no barrera absoluta de factura; reserva concurrencia y concilia diariamente. Alertas 95% pueden indicar discrepancia/uso externo dado bloqueo nominal a 9 GB. No activar recursos/cuentas billables. Revisar cuotas antes de launch. Sin garantía de coste cero.

**Fuentes oficiales consultadas:** [R2 pricing](https://developers.cloudflare.com/r2/pricing/) (actualizado 30 oct 2026); [Workers limits](https://developers.cloudflare.com/workers/platform/limits/) (25 nov 2026); [Workers pricing](https://developers.cloudflare.com/workers/platform/pricing/); [Supabase pricing](https://supabase.com/pricing); [Supabase pausing](https://supabase.com/kb/faqs/platform/free-project-pausing) (27 oct 2026); [Supabase production checklist](https://supabase.com/docs/guides/deployment/going-into-prod); [Resend pricing](https://resend.com/pricing); [Nuxt Workers guide](https://developers.cloudflare.com/workers/framework-guides/web-apps/more-web-frameworks/nuxt/). Fecha de esta consulta: 2026-11-28. Reconfirmar antes de decisión comercial.

## Fase 2 — CMS (2026-11-30)
Fase 1 no usa servicios remotos ni descarga imágenes nuevas. Las cifras de cuotas son las consultadas el 2026-11-28; deben reconfirmarse en las fuentes oficiales antes de activar cualquier servicio.
