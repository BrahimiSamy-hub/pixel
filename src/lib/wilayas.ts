// Delivery wilayas as the cart uses them. The list and its fees come from the Pixel API
// (lib/delivery.ts, managed in the dashboard: Boutique → Livraison); this file is client-safe.

export type DeliveryMethod = 'desk' | 'home'

export type Wilaya = {
  /** 1–58 */
  id: number
  name: string
  /** Fee in DA; null = that method is not offered there. */
  deliveryMethods: Record<DeliveryMethod, number | null>
}

export function findWilaya(wilayas: readonly Wilaya[], id: number) {
  return wilayas.find((w) => w.id === id)
}

export function wilayaLabel(w: Wilaya) {
  return `${String(w.id).padStart(2, '0')} — ${w.name}`
}
