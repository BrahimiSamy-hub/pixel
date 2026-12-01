'use client'

import { useEffect } from 'react'
import { Toaster } from 'sonner'
import { CartDrawer } from '@/components/shop/cart-drawer'
import { useCart } from '@/lib/cart-store'
import type { Wilaya } from '@/lib/wilayas'

/** Client-only bits of the shell: cart rehydration, the cart sidebar and the toast host. */
export function ClientProviders({ dir, wilayas }: { dir: 'ltr' | 'rtl'; wilayas: Wilaya[] }) {
  useEffect(() => {
    void useCart.persist.rehydrate()
  }, [])

  return (
    <>
      <CartDrawer wilayas={wilayas} />
      <Toaster
        dir={dir}
        theme="dark"
        position={dir === 'rtl' ? 'bottom-left' : 'bottom-right'}
        toastOptions={{
          classNames: {
            toast: 'rounded-2xl! border! border-line! bg-ink-2! text-white! font-sans!',
            actionButton: 'bg-orange! text-ink! font-semibold!',
          },
        }}
      />
    </>
  )
}
