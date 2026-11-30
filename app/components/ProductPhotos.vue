<script setup lang="ts">
/** With a product, every change is saved at once. Without one, photos wait until upload(id). */
const props = defineProps<{ productId?: string }>()

type Photo = { id: string, alt: string, url: string, blob?: Blob, sample?: boolean }

const photos = ref<Photo[]>([])
const sample = ref<Photo>()
// Survives the move from "new product" to its edit page.
const error = useState('photo-error', () => '')
const busy = ref(false)
const pending = computed(() => props.productId ? 0 : photos.value.length)

const send = (productId: string, blob: Blob) => $fetch(`/api/catalogo/admin/productos/${productId}/fotos`, { method: 'POST', body: blob, headers: { 'Content-Type': blob.type } })
const arrange = (productId: string, list: Photo[]) => $fetch(`/api/catalogo/admin/productos/${productId}/fotos`, { method: 'PUT', body: { images: list.map(({ id, alt }) => ({ id, alt })) } })
const message = (failure: unknown) => (failure as { statusCode?: number }).statusCode ? adminError(failure) : (failure as Error).message

async function reload() {
  const list = await $fetch<Photo[]>(`/api/catalogo/admin/productos/${props.productId}/fotos`)
  photos.value = list.filter(photo => !photo.sample)
  sample.value = list.find(photo => photo.sample)
}

async function run(action: () => Promise<unknown>) {
  busy.value = true
  error.value = ''
  try {
    await action()
  }
  catch (failure) {
    error.value = message(failure)
  }
  if (props.productId) await reload().catch(failure => { error.value = message(failure) })
  busy.value = false
}

async function add(event: Event) {
  const input = event.target as HTMLInputElement
  const files = [...input.files ?? []]
  input.value = ''
  await run(async () => {
    if (photos.value.length + files.length > 10) throw new Error('Máximo 10 fotos por producto.')
    for (const file of files) {
      const blob = await toWebPhoto(file)
      if (props.productId) await send(props.productId, blob)
      else photos.value.push({ id: crypto.randomUUID(), alt: '', url: URL.createObjectURL(blob), blob })
    }
  })
}

function makeMain(index: number) {
  const next = [...photos.value]
  next.unshift(...next.splice(index, 1))
  if (!props.productId) return void (photos.value = next)
  void run(() => arrange(props.productId!, next))
}

function remove(photo: Photo) {
  if (!props.productId) {
    URL.revokeObjectURL(photo.url)
    photos.value = photos.value.filter(item => item !== photo)
    return
  }
  if (window.confirm('¿Quitar esta foto?')) void run(() => $fetch(`/api/catalogo/admin/fotos/${photo.id}`, { method: 'DELETE' }))
}

function saveAlt() {
  if (props.productId) void run(() => arrange(props.productId!, photos.value))
}

/** Sends the waiting photos to a product just created. Failures are reported on its page. */
async function upload(productId: string) {
  error.value = ''
  let failed = 0
  const sent: Photo[] = []
  for (const photo of photos.value) {
    try {
      const { id } = await send(productId, photo.blob!)
      sent.push({ ...photo, id })
    }
    catch {
      failed++
    }
  }
  const unique = sent.filter((photo, index) => sent.findIndex(item => item.id === photo.id) === index)
  if (unique.some(photo => photo.alt)) await arrange(productId, unique).catch(() => { failed++ })
  if (failed) error.value = 'El producto se creó, pero alguna foto o su descripción no se guardó. Revísalas aquí.'
}

defineExpose({ upload, pending })

if (props.productId) await reload().catch(failure => { error.value = message(failure) })
else error.value = ''
onBeforeUnmount(() => photos.value.forEach(photo => { if (photo.blob) URL.revokeObjectURL(photo.url) }))
</script>

<template>
  <fieldset class="grid min-w-0 gap-3" :disabled="busy">
    <legend class="mb-2 text-sm font-semibold">Fotos</legend>
    <p class="text-sm text-muted">La primera es la principal. {{ productId ? 'Los cambios en las fotos se guardan al momento.' : 'Se suben al pulsar Guardar.' }}</p>
    <figure v-if="sample" class="grid w-40 gap-2">
      <img class="aspect-[4/5] w-full rounded-control object-cover" :src="sample.url" :alt="sample.alt">
      <figcaption class="text-sm text-muted">Foto de muestra. Al subir una tuya, la reemplaza.</figcaption>
    </figure>
    <ul v-if="photos.length" class="grid grid-cols-2 gap-3 sm:grid-cols-3">
      <li v-for="(photo, index) in photos" :key="photo.id" class="grid min-w-0 content-start gap-2 rounded-control border border-line p-2">
        <img class="aspect-[4/5] w-full rounded-control object-cover" :src="photo.url" :alt="photo.alt || `Foto ${index + 1}`">
        <input v-model.trim="photo.alt" class="field text-sm" maxlength="200" placeholder="Descripción" :aria-label="`Descripción de la foto ${index + 1}`" @change="saveAlt" @keydown.enter.prevent="saveAlt">
        <p v-if="index === 0" class="flex min-h-11 items-center justify-center text-sm font-semibold">Principal</p>
        <button v-else class="min-h-11 rounded-full border border-line text-sm hover:bg-surface" type="button" :aria-label="`Usar la foto ${index + 1} como principal`" @click="makeMain(index)">Hacer principal</button>
        <button class="min-h-11 rounded-full border border-line text-sm hover:bg-surface" type="button" :aria-label="`Quitar la foto ${index + 1}`" @click="remove(photo)">Quitar</button>
      </li>
    </ul>
    <label class="inline-flex min-h-11 cursor-pointer items-center justify-self-start rounded-full border border-line px-5 text-sm font-semibold hover:bg-surface focus-within:outline-2 focus-within:outline-focus">
      {{ busy ? 'Procesando…' : 'Añadir fotos' }}
      <input class="sr-only" type="file" accept="image/jpeg,image/png,image/webp,image/avif,image/heic,image/heif" multiple @change="add">
    </label>
    <p v-if="error" class="text-sm text-[var(--aura-error)]" role="alert">{{ error }}</p>
  </fieldset>
</template>
