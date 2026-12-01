/** Resizes and re-encodes in the browser, which also drops camera metadata such as GPS. */
export async function toWebPhoto(file: File): Promise<Blob> {
  if (!/^image\/(jpeg|png|webp|avif|heic|heif)$/.test(file.type) || file.size > 20_000_000) throw new Error(`${file.name}: usa una foto JPG, PNG o WebP de hasta 20 MB.`)
  const bitmap = await createImageBitmap(file).catch(() => { throw new Error(`${file.name}: este navegador no puede abrir esa foto.`) })
  const edge = Math.max(bitmap.width, bitmap.height)
  if (edge > 12000 || bitmap.width * bitmap.height > 40_000_000) throw new Error(`${file.name}: la foto tiene demasiada resolución.`)

  const scale = Math.min(1, 1280 / edge)
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(bitmap.width * scale)
  canvas.height = Math.round(bitmap.height * scale)
  const context = canvas.getContext('2d')!
  context.imageSmoothingQuality = 'high'
  const draw = () => context.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
  const encode = (type: string, quality: number) => new Promise<Blob | null>(resolve => canvas.toBlob(resolve, type, quality))

  draw()
  let blob = await encode('image/webp', 0.9)
  // Safari answers with PNG instead: use JPEG, on white so transparency does not turn black.
  const type = blob?.type === 'image/webp' ? 'image/webp' : 'image/jpeg'
  if (type === 'image/jpeg') {
    context.fillStyle = '#fff'
    context.fillRect(0, 0, canvas.width, canvas.height)
    draw()
    blob = await encode(type, 0.9)
  }
  if (blob && blob.size > 2_000_000) blob = await encode(type, 0.75)
  bitmap.close()
  if (!blob || blob.size > 2_000_000) throw new Error(`${file.name}: no pudimos reducirla lo suficiente.`)
  return blob
}
