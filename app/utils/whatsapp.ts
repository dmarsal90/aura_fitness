export type InquiryLine = { name: string, sku: string, attributes: string, quantity: number, minor: number, currency: string, url: string }

const money = (minor: number, currency: string) => new Intl.NumberFormat('es', { style: 'currency', currency }).format(minor / 100)

/** The message the shopper sends. Nothing is reserved or sold by opening it. */
export function inquiryMessage(lines: InquiryLine[], restock = false) {
  const body = lines.map(line => [
    `• ${line.name}${line.attributes ? ` (${line.attributes})` : ''}`,
    `  Referencia: ${line.sku}`,
    restock ? null : `  Cantidad: ${line.quantity} × ${money(line.minor, line.currency)} = ${money(line.minor * line.quantity, line.currency)}`,
    `  ${line.url}`,
  ].filter(Boolean).join('\n')).join('\n\n')
  const total = !restock && lines.length > 1 && lines.every(line => line.currency === lines[0]!.currency)
    ? `\n\nTotal orientativo: ${money(lines.reduce((sum, line) => sum + line.minor * line.quantity, 0), lines[0]!.currency)}`
    : ''
  return `Hola, ${restock ? '¿van a reponer' : 'me interesa'}:\n\n${body}${total}\n\n${restock ? 'Gracias.' : '¿Está disponible?'}`
}

export const whatsappLink = (phone: string, message: string) => `https://wa.me/${phone.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`
