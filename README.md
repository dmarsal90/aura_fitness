# AURA Fitnessportwear

**Versión:** 0.1.2 · **Fecha:** 2026-12-01 · **Estado:** Web pública y CMS en curso, en local

## Estado
Catálogo conectado a la base local, consulta por WhatsApp y panel de administración en construcción. Nada desplegado. Estado real en `docs/governance/Project-Status.md`.

## Fuentes disponibles
- `AURA_PROMPT_CODEX_WEB_v2.md`: requisito de implementación F1.
- `AURA_WEB_RECURSOS_v2.zip`: paquete original.
- `reference/aura-web/`: copia extraída de los recursos, mockups, contratos, tokens, marca e infraestructura.

Alcance: escaparate mobile-first con catálogo y contacto WhatsApp, más CMS privado por fases; sin cuenta de visitante ni checkout/pagos.

## Desarrollo local

Requisitos fijados: Node 22.22.2 y pnpm 12.11.2. Instala con `pnpm install --frozen-lockfile` y levanta la base con `pnpm db:start` y ejecuta `pnpm dev --host 127.0.0.1` (variables en `.env.example`). Para validar Workers localmente: `pnpm preview`. La configuración de runtime todavía está en validación; revisa `docs/infrastructure/Local-Development.md` y el estado del proyecto antes de interpretar estos comandos como verificados.
