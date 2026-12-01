'use server'

import { z } from 'zod'
import { getProduct } from '@/lib/api'
import { PixelApiError, pixelApi, visitorIp } from '@/lib/pixel-api'
import { algerianPhone, fieldErrorsOf, formValues, type FormState } from '@/lib/validation'

const orderFields = ['name', 'phone', 'wilaya', 'method', 'items'] as const
export type OrderField = (typeof orderFields)[number]

const lineSchema = z.object({
  // The product's URL id: the former shop's id or the API's (carts saved before the move work).
  productId: z.string().regex(/^[a-z0-9-]{1,64}$/i),
  variant: z.string().max(120).optional(),
  size: z.string().max(40).optional(),
  quantity: z.number().int().min(1).max(20),
})

const orderSchema = z.object({
  name: z.string().trim().min(2, 'nameMin').max(100, 'nameMin'),
  phone: algerianPhone,
  wilaya: z.coerce.number({ error: 'wilaya' }).int('wilaya').min(1, 'wilaya').max(58, 'wilaya'),
  method: z.enum(['desk', 'home'], 'method'),
  items: z
    .string()
    .transform((s, ctx) => {
      try {
        return JSON.parse(s) as unknown
      } catch {
        ctx.addIssue({ code: 'custom', message: 'cart' })
        return z.NEVER
      }
    })
    .pipe(z.array(lineSchema, 'cart').min(1, 'cart').max(50, 'cart')),
})

/**
 * The cart says what the visitor wants (product, design and size names, quantities); the Pixel
 * API prices it from the shop and the delivery rates, and stores it in the ERP (Commandes).
 */
export async function placeOrder(_prev: FormState<OrderField>, formData: FormData): Promise<FormState<OrderField>> {
  const values = formValues(formData, orderFields)
  const parsed = orderSchema.safeParse(values)
  if (!parsed.success) return { status: 'error', fieldErrors: fieldErrorsOf<OrderField>(parsed.error), values }

  const { name, phone, wilaya, method, items } = parsed.data
  const lines = []
  for (const line of items) {
    const product = await getProduct(line.productId)
    if (!product) return { status: 'error', fieldErrors: { items: 'cart' }, values }
    const size = line.size !== undefined ? product.sizes.find((s) => s.name === line.size && s.isAvailable) : undefined
    const design = line.variant ? product.heroes.find((h) => h.name === line.variant) : undefined
    if ((line.size && !size) || (line.variant && !design)) return { status: 'error', fieldErrors: { items: 'cart' }, values }
    lines.push({ productId: product.apiId, sizeId: size?._id, designId: design?._id, quantity: line.quantity })
  }

  try {
    const order = await pixelApi<{ reference: string | null }>('/v1/public/orders', {
      method: 'POST',
      cache: 'no-store',
      clientIp: await visitorIp(),
      body: JSON.stringify({
        fullName: name,
        phone,
        wilayaCode: String(wilaya).padStart(2, '0'),
        method: method === 'home' ? 'HOME' : 'DESK',
        items: lines,
      }),
    })
    return { status: 'success', reference: order.reference ?? undefined }
  } catch (error) {
    // 422: an item is no longer available, or no delivery with this method to this wilaya.
    if (error instanceof PixelApiError && error.status === 422) return { status: 'error', fieldErrors: { items: 'cart' }, values }
    console.error('placeOrder failed', error)
    return { status: 'error', values }
  }
}
