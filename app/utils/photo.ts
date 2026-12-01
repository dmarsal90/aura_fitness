const LARGE = { edge: 1280, bytes: 2_000_000 }
const SMALL = { edge: 480, bytes: 300_000 }

/**
 * Draws the picture at most `edge` px on its long side and re-encodes it, which also drops camera metadata such as GPS.
 * If it is still too heavy it lowers the quality, then the size, and gives up only below half the size asked for.
 */
async function encode(bitmap: ImageBitmap, { edge, bytes }: typeof LARGE) {
  const canvas = document.createElement('canvas')
  const context = canvas.getContext('2d')!
  context.imageSmoothingQuality = 'high'
  let type = 'image/webp'

  const render = (scale: number, quality: number) => {
    canvas.width = Math.round(bitmap.width * scale)
    canvas.height = Math.round(bitmap.height * scale)
    // JPEG has no transparency: white behind it, so it does not turn black.
    if (type === 'image/jpeg') {
      context.fillStyle = '#fff'
      context.fillRect(0, 0, canvas.width, canvas.height)
    }
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
    return new Promise<Blob | null>(resolve => canvas.toBlob(resolve, type, quality))
  }

  const longSide = Math.max(bitmap.width, bitmap.height)
  for (let scale = Math.min(1, edge / longSide); scale * longSide >= Math.min(longSide, edge) / 2; scale *= 0.85) {
    for (const quality of [0.9, 0.75, 0.6, 0.5]) {
      let blob = await render(scale, quality)
      // Safari answers with PNG when it cannot write WebP: use JPEG.
      if (blob && type === 'image/webp' && blob.type !== 'image/webp') {
        type = 'image/jpeg'
        blob = await render(scale, quality)
      }
      if (blob && blob.size <= bytes) return blob
    }
  }
  return null
}

/** The photo for the product page and a 480 px copy for the cards, in the same format. */
export async function toWebPhotos(file: File): Promise<{ photo: Blob, thumb: Blob }> {
  if (!/^image\/(jpeg|png|webp|avif|heic|heif)$/.test(file.type) || file.size > 20_000_000) throw new Error(`${file.name}: usa una foto JPG, PNG o WebP de hasta 20 MB.`)
  const bitmap = await createImageBitmap(file).catch(() => { throw new Error(`${file.name}: este navegador no puede abrir esa foto.`) })
  try {
    if (Math.max(bitmap.width, bitmap.height) > 12000 || bitmap.width * bitmap.height > 40_000_000) throw new Error(`${file.name}: la foto tiene demasiada resolución.`)
    const photo = await encode(bitmap, LARGE)
    if (!photo) throw new Error(`${file.name}: no pudimos reducirla lo suficiente.`)
    const thumb = await encode(bitmap, SMALL)
    // The thumbnail must match the photo's format; if it cannot, the cards use the large one.
    if (!thumb || thumb.type !== photo.type) throw new Error(`${file.name}: no pudimos crear la miniatura.`)
    return { photo, thumb }
  }
  finally {
    bitmap.close()
  }
}
