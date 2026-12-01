<script setup lang="ts">
const title = 'Privacidad — AURA Fitnessportwear'
const description = 'Qué datos usa esta tienda y qué no guarda.'
useSeoMeta({ title, description, ogTitle: title, ogDescription: description })
</script>

<template>
  <article class="max-w-2xl py-10 md:py-16">
    <h1 class="text-[clamp(2.5rem,6vw,4rem)]">Privacidad</h1>
    <p class="mt-4 text-muted">Esta tienda no tiene cuentas, pagos ni formularios. Aquí está lo poco que usa.</p>

    <h2 class="mt-10 text-3xl">Lo que se queda en tu navegador</h2>
    <p class="mt-3">Tus favoritos, tu selección y el tema claro u oscuro se guardan solo en tu dispositivo. No los recibimos. Puedes borrarlos desde los ajustes de tu navegador.</p>

    <h2 class="mt-10 text-3xl">Cuando pulsas «Me interesa»</h2>
    <p class="mt-3">Antes de abrir WhatsApp anotamos, sin nombre, teléfono ni dirección IP, qué prenda y cuántas unidades miraste. Solo sirve para saber qué prendas interesan y cuáles reponer.</p>

    <h2 class="mt-10 text-3xl">WhatsApp</h2>
    <p class="mt-3">El mensaje que envías llega a nuestro número a través de WhatsApp, con sus propias condiciones. Usamos tu número y tu mensaje solo para responderte.</p>

    <h2 class="mt-10 text-3xl">Servicios que usamos</h2>
    <p class="mt-3">La web funciona sobre Cloudflare y el catálogo se guarda en Supabase. Por seguridad, el servidor puede registrar de forma técnica la dirección IP y el navegador para frenar abusos. No usamos publicidad ni analítica de seguimiento, y la web no pone cookies a quien la visita.</p>

    <h2 class="mt-10 text-3xl">Tus datos y cómo contactarnos</h2>
    <p class="mt-3">Si nos escribiste y quieres que borremos la conversación o resolver cualquier duda, escríbenos por WhatsApp o por Instagram <a class="font-semibold text-action underline-offset-4 hover:underline" href="https://www.instagram.com/aura_fitnessportwear/" target="_blank" rel="noopener noreferrer">@aura_fitnessportwear</a>.</p>
  </article>
</template>
