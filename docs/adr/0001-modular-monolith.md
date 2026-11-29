# ADR 0001 — Monolito modular

**Fecha:** 2026-11-28 · **Estado:** Accepted

## Contexto
El catálogo es un único escaparate; el prompt excluye microservicios.

## Problema
Cómo preservar límites para CMS futuro sin distribuir lógica.

## Alternativas consideradas
Microservicios; monolito sin límites.

## Decisión
Monolito modular Nuxt con dominio/adaptadores separados.

## Consecuencias positivas
Menos complejidad operativa; límites explícitos.

## Consecuencias negativas y riesgos
Puede crecer acoplamiento; disciplina y tests necesarios.

## Dependencias
TASK-001/002 y módulo design.

## Condición de revisión
Si escala/equipos independientes requieren separar.
