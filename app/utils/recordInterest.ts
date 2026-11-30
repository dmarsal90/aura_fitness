/** Best effort: the link to WhatsApp must work even if this fails. */
export function recordInterest(source: 'product' | 'selection', kind: 'interest' | 'restock', items: { variant_id: string, quantity: number }[]) {
  void fetch('/api/tienda/interes', {
    method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ key: crypto.randomUUID(), source, kind, items }),
  }).catch(() => {})
}
