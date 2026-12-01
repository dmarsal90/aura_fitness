export const statusLabels: Record<string, string> = { draft: 'Borrador', published: 'Publicado', archived: 'Archivado' }
export const audienceLabels: Record<string, string> = { women: 'Mujer', men: 'Hombre', unisex: 'Unisex' }

export const movementReasons = { restock: 'Entrada de mercancía', sale: 'Venta confirmada', return: 'Devolución', damage: 'Daño o pérdida', correction: 'Corrección de conteo', other: 'Otro' }

/** What went wrong and what to do about it, for a failed panel request. */
export function adminError(failure: unknown): string {
  const { statusCode, data } = failure as { statusCode?: number, data?: { data?: { reason?: string } } }
  if (statusCode === 401) return 'Tu sesión terminó. Vuelve a entrar para continuar.'
  const reason = data?.data?.reason
  if (reason === 'duplicate') return 'Ya existe otro con esa dirección (slug) o ese SKU. Cámbialo.'
  if (reason === 'combination') return 'Ya hay una variante con esa talla y color.'
  if (reason === 'insufficient-stock') return 'No hay unidades suficientes para ese movimiento.'
  if (reason === 'last-variant') return 'Un producto publicado necesita una variante activa con precio. Pásalo a borrador primero.'
  if (reason === 'in-use') return 'No se puede eliminar: tiene productos. Muévelos primero o archívala.'
  if (reason === 'changed') return 'Alguien lo cambió mientras editabas. Recarga la página y repite tu cambio.'
  if (reason === 'too-many-photos') return 'Máximo 10 fotos por producto.'
  if (reason === 'storage-full') return 'No queda espacio para más fotos.'
  if (reason === 'needs-variants') return 'Para publicar hace falta al menos una variante activa con precio.'
  if (statusCode === 400) return 'Revisa los campos: hay un valor que no es válido.'
  return 'No pudimos completar la operación. Inténtalo de nuevo.'
}
