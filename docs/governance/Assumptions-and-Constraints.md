# Supuestos y restricciones

**Versión:** 0.1.0 · **Fecha:** 2026-11-28 · **Estado:** Fase 0 / documentación

## Hechos inspeccionados
- Raíz contenía prompt v2 (20,327 bytes; SHA-256 `db9cd7368e3cce77d192a3badce600d5ded2ce513be71728dd31a813a1f2f978`) y ZIP (4,014,354 bytes; SHA-256 `27a4f473daef17af75d19f54ae4ccac99de1c2b070efddc26cbf2cc97c5f070a`).
- ZIP trae prompt, README, 7 assets de marca, 2 mockups, contrato TS/JSON demo, tokens, diseño, infraestructura, pipeline y presets; copia extraída íntegra en `reference/aura-web/`.
- El checkout Git está en el subdirectorio `aura_fitness/`, rama `main`, commit inicial; solo tenía un README antes del trabajo. La carpeta contenedora aporta el prompt y el ZIP. No hay manifest/lockfile/app/migraciones/workflows.
- Contrato demo incluye USD y producto ficticio; no son valores de tienda.
- Logo provisional aportado por el propietario en `public/brand/aura-logo.png`: PNG RGBA 719×1483, SHA-256 `185f4816a5580f6b589e19954d1fbce7599ef9cc9c137a9814d60055c72f21d9`; conservar sus bytes originales. La leyenda rasterizada “Fitness & sportswear” difiere del descriptor textual aprobado `FITNESSPORTWEAR`; no sustituirlo hasta resolver OQ-015.

## Restricciones explícitas
Fase 1 autorizada el 2026-11-28. Sin CMS, checkout, pago, auth visitantes, migraciones remotas, servicios activados/facturables, deployment o DNS. No descargar fuente propietaria. No inventar dominio/teléfono/moneda/stock/producto.

## Supuestos a confirmar
Cifras oficiales son una fotografía y cambian. Retención 90 días para eventos es propuesta, no decisión. No inferir jurisdicción/moneda. Versiones exactas se fijarán al crear package y hacer matriz de compatibilidad.
