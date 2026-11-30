import type { Variant } from '../../reference/aura-web/contracts/catalog-contract'

export const attributeRecord = (variant?: Variant): Record<string, string> =>
  Object.fromEntries((variant?.attributes ?? []).map(attribute => [attribute.key, attribute.value]))

/** In-stock variant with `key = value` that keeps most of the current selection, so no combination is unreachable. */
export function closestVariant(variants: Variant[], selected: Record<string, string>, key: string, value: string) {
  const kept = (variant: Variant) => variant.attributes.filter(attribute => selected[attribute.key] === attribute.value).length
  return variants
    .filter(variant => variant.active && variant.stock > 0 && attributeRecord(variant)[key] === value)
    .sort((a, b) => kept(b) - kept(a))[0]
}
