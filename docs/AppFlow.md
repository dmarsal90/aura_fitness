# Flujos de aplicación

**Versión:** 0.1.0 · **Fecha:** 2026-11-28 · **Estado:** Fase 0 — documentación

## Navegación general
```mermaid
flowchart TD
 Social[Instagram/Facebook/WhatsApp] --> Home[/Inicio/]
 Home --> Cat[/Catálogo/]
 Home --> Col[/Colección/]
 Home --> Category[/Categoría/]
 Cat --> Search[Búsqueda/filtro/orden]
 Search --> Product[/Ficha/]
 Product --> Fav[Favoritos local]
 Product --> Selection[Cesta consulta local]
 Product --> WA[Revalidar y abrir wa.me]
 Selection --> WA
 Fav --> Product
 Theme[Selector de tema] --> Persist[Preferencia local]
```

## Casos y estados
Entrada social carga URL compartible; slug desconocido/no publicado devuelve 404 seguro. Home y listados distinguen skeleton, vacío, red caída y error, con reintento. Búsqueda/filtros en URL, validar server-side; talla/color/stock deben coincidir en una variante. Paging no duplica.

Ficha muestra galería y variante. Al elegir color actualiza imágenes/variantes sin autoseleccionar agotado. Combinación inválida bloquea consulta; cantidad se revalida al cambiar variante y nunca supera stock observado. Precio/stock desconocido no significa disponible. Agotado puede tener «Consultar reposición» separado.

Favoritos/cesta: localStorage versionado validado; corrupción se recupera con aviso; al reabrir producto o preparar WA revalidar. Producto retirado queda claro y se puede quitar. No reserva ni descuenta.

WhatsApp: sin teléfono/moneda/config válida, CTA informativo y sin URL ficticia. Registrar intento best-effort, enviar enlace sólo a `wa.me` real; persona revisa y decide enviar. Error telemetry no bloquea contacto. Mensaje largo: mostrar alternativa/advertencia; no truncar. Eventos `visit`, `interest`, `click`, `conversation`, `sale agreed`, `sale confirmed` no se equiparan; web conoce como máximo intent/click.

Tema persiste light/dark/system, maneja fallo local y escucha preferencia del sistema. Futuro CMS: requiere auth/permisos, flujos en contrato CMS; no rutas admin F1.

## Secuencia consulta
```mermaid
sequenceDiagram
 actor V as Visitante
 participant UI as Nuxt
 participant API as Nitro
 participant DB as PostgreSQL
 participant W as WhatsApp
 V->>UI: elige variante/cantidad
 UI->>API: revalidar precio y stock
 API->>DB: leer producto publicado
 DB-->>API: estado vigente
 API-->>UI: disponibilidad o error
 V->>UI: confirma abrir WhatsApp
 UI->>API: evento anónimo best-effort
 UI->>W: wa.me con texto codificado
 W-->>V: mensaje editable; visitante confirma envío
```

## Fase 2 — CMS (2026-11-30)
```mermaid
flowchart TD
 Login[/admin/login] --> MFA[/admin/mfa]
 MFA --> Dash[/admin]
 Dash --> Productos --> Editor[Editor de producto] --> Preview[Vista previa] --> Publicar --> Tienda[Catálogo público]
 Dash --> Inventario --> Ajuste[Movimiento con motivo]
 Dash --> Multimedia --> Staging[Staging privado] --> Validar --> Publicar
 Dash --> Apariencia --> Borrador --> Preview
```
Sin sesión o sin AAL2 se vuelve a login/MFA. Guardados concurrentes devuelven conflicto y no sobrescriben. Salir con cambios sin guardar pide confirmación. El tema es claro/oscuro; la mención anterior a «system» como opción queda sustituida.
