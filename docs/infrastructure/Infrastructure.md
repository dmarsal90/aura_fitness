# Infraestructura propuesta

**Versión:** 0.1.0 · **Fecha:** 2026-11-28 · **Estado:** Documentación Fase 0

## Componentes
IONOS registra dominio; Cloudflare DNS/CDN/Workers Static Assets; Nuxt SSR en Workers; Supabase PostgreSQL; R2 Standard para medios; GitHub y Actions. Resend y Supabase Auth se reservan para CMS futuro. Nada se activó ni contrató en esta fase.

## Compatibilidad consultada 2026-11-28
Cloudflare guía oficial de Nuxt describe Workers Assets y binding setup; migración indica Nitro `cloudflare_module`, Nuxt 3/4 Nitro v2, compatibility date >=2025-07-17 para emulación local. Es evidencia de plataforma, no un build verificado para este repo. Workers Free: 100,000 requests/día, CPU 10 ms/request, RAM 128 MB, 50 external subrequests/request; superar límite falla/puede requerir pago. R2 Standard free: 10 GB-month, 1M Class A, 10M Class B y egreso sin cargo; excedente tarifado. Supabase Free: DB 500 MB, 5 GB egress, 1 GB storage y proyecto puede pausarse tras una semana de baja actividad; backups descargables no incluidos según production checklist. Resend futuro: Free 3,000 emails/mes, 100/día al consultar; Pro $20/mes y overage si se activa. Precios cambian, confirmar con enlaces oficiales de Cost-Control.

## Red y datos
Worker habla con DB mediante adaptador/driver edge compatible (pendiente prueba), filtra solo publicados. R2 binding para lectura/escritura autorizada desde import/worker; host público custom media requiere dominio/cuenta. R2 público separado de staging privado. DNS change preservar MX/TXT existentes.

## Restricción operativa
No remoto setup, deployments, billing, DNS, proyecto Supabase, auth, R2 bucket ni Resend activados. Configurar únicamente tras permiso expreso y verificación de coste/propietario.

## Fase 2 — CMS (2026-11-30)
Entornos local, staging y producción separados, con secretos fuera de git. Hasta ahora solo existe local. Fase 2 necesitará Supabase local (Auth) mediante Docker.
