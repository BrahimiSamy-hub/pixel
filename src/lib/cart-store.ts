import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'

export type CartItem = {
  /** productId + variant + size — the same product in another size is another line. */
  key: string
  productId: string
  name: string
  variant?: string
  size?: string
  price: number
  image?: string | null
  quantity: number
}

type CartState = {
  items: CartItem[]
  add: (item: Omit<CartItem, 'key' | 'quantity'>, quantity?: number) => void
  setQuantity: (key: string, quantity: number) => void
  remove: (key: string) => void
  clear: () => void
  /** The cart sidebar; not persisted. */
  drawerOpen: boolean
  setDrawerOpen: (open: boolean) => void
}

const MAX_QUANTITY = 20

export function cartKey(productId: string, variant?: string, size?: string) {
  return [productId, variant ?? '', size ?? ''].join('|')
}

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      add: (item, quantity = 1) =>
        set((state) => {
          const key = cartKey(item.productId, item.variant, item.size)
          const existing = state.items.find((i) => i.key === key)
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.key === key ? { ...i, quantity: Math.min(i.quantity + quantity, MAX_QUANTITY) } : i,
              ),
            }
          }
          return { items: [...state.items, { ...item, key, quantity: Math.min(quantity, MAX_QUANTITY) }] }
        }),
      setQuantity: (key, quantity) =>
        set((state) => ({
          items: state.items.map((i) =>
            i.key === key ? { ...i, quantity: Math.max(1, Math.min(quantity, MAX_QUANTITY)) } : i,
          ),
        })),
      remove: (key) => set((state) => ({ items: state.items.filter((i) => i.key !== key) })),
      clear: () => set({ items: [] }),
      drawerOpen: false,
      setDrawerOpen: (drawerOpen) => set({ drawerOpen }),
    }),
    {
      name: 'pixel-cart',
      // v2: the shop moved from api.pixeldz.store to the Pixel API. Saved items keep working (old
      // product ids still resolve), but their image URLs point at the former shop: dropped, the
      // cart shows a placeholder until the item is added again.
      version: 2,
      migrate: (persisted, version) => {
        const state = (persisted ?? {}) as { items?: CartItem[] }
        const items = state.items ?? []
        if (version < 2) {
          return { items: items.map((item) => (item.image?.includes('pixeldz.store') ? { ...item, image: null } : item)) }
        }
        return { items }
      },
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({ items: s.items }),
      // Rehydrated from <CartHydrator /> after mount so server and first client render match.
      skipHydration: true,
    },
  ),
)

/** Opens the cart sidebar from anywhere (cart icon, "View cart" toasts, links). */
export const openCart = () => useCart.getState().setDrawerOpen(true)

export const selectCount = (s: CartState) => s.items.reduce((n, i) => n + i.quantity, 0)
export const selectSubtotal = (s: CartState) => s.items.reduce((n, i) => n + i.price * i.quantity, 0)
