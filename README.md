# AURA Fitnessportwear

**Versión:** 0.1.1 · **Fecha:** 2026-11-28 · **Estado:** Fase 1 — primera home en curso

## Estado
Fase 1 está autorizada. El proyecto ya tiene una primera home responsive con la identidad AURA y un estado vacío para el catálogo; todavía no hay catálogo conectado a datos ni funciones comerciales. Consulta `docs/README.md` y el estado real en `docs/governance/Project-Status.md`.

## Fuentes disponibles
- `AURA_PROMPT_CODEX_WEB_v2.md`: requisito de implementación F1.
- `AURA_WEB_RECURSOS_v2.zip`: paquete original.
- `reference/aura-web/`: copia extraída de los recursos, mockups, contratos, tokens, marca e infraestructura.

Alcance F1: escaparate mobile-first con catálogo persistente y contacto WhatsApp; sin cuenta visitante, checkout/pagos ni CMS. Los avances se entregarán por tareas mediante ramas y pull requests pequeños.

## Desarrollo local

Requisitos fijados: Node 22.22.2 y pnpm 12.11.2. Instala con `pnpm install --frozen-lockfile` y ejecuta `pnpm dev --host 127.0.0.1`. Para validar Workers localmente: `pnpm preview`. La configuración de runtime todavía está en validación; revisa `docs/infrastructure/Local-Development.md` y el estado del proyecto antes de interpretar estos comandos como verificados.
