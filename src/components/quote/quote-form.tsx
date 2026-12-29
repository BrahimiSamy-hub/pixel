'use client'

import { ArrowRight } from 'lucide-react'
import { useLocale, useTranslations } from 'next-intl'
import { type FormEvent, useState } from 'react'
import { l, type Lang } from '@/shared/catalog/core'
import { sendLead } from '@/app/actions/lead'
import { describedBy, Field, FormStatusMessage, inputClass, TextInput } from '@/components/forms/field'
import { Button } from '@/components/ui/button'
import { Link } from '@/i18n/navigation'
import { trackLead } from '@/lib/analytics'
import { cn } from '@/lib/cn'
import { formOrigin, trackStat } from '@/lib/web-stats'

const saved = l('Demande envoyée ({reference}). Nous vous répondons sous 24 h.', 'Request sent ({reference}). We reply within 24 hours.', 'تم إرسال طلبك ({reference}). نرد عليك خلال 24 ساعة.')

type FieldName = 'name' | 'phone' | 'message'
type ErrorCode = 'nameMin' | 'phone' | 'messageMin'

/** Numbers from abroad are welcome here (weddings, shops): 8 to 15 digits, an optional +. */
const isPhone = (value: string) => /^\+?\d{8,15}$/.test(value.replace(/[\s.()-]/g, ''))

/**
 * The quote request of every service page: name, phone, message. Saved in the ERP ("Demandes")
 * with the page and the source of the visit.
 */
export function QuoteForm({ service, initialMessage = '' }: { service: string; initialMessage?: string }) {
  const lang = useLocale() as Lang
  const t = useTranslations('Contact')
  const [errors, setErrors] = useState<Partial<Record<FieldName, ErrorCode>>>({})
  const [sending, setSending] = useState(false)
  const [result, setResult] = useState<{ reference: string | null } | null>(null)
  const err = (field: FieldName) => (errors[field] ? t(`errors.${errors[field]}`) : undefined)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (sending) return
    const form = event.currentTarget
    const data = new FormData(form)
    const read = (field: FieldName) => String(data.get(field) ?? '').trim()
    const values = { name: read('name'), phone: read('phone'), message: read('message') }
    const found: Partial<Record<FieldName, ErrorCode>> = {}
    if (values.name.length < 2) found.name = 'nameMin'
    if (!isPhone(values.phone)) found.phone = 'phone'
    if (values.message.length < 10) found.message = 'messageMin'
    setErrors(found)
    setResult(null)
    const first = (['name', 'phone', 'message'] as const).find((field) => found[field])
    if (first) {
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      return
    }

    setSending(true)
    const { reference } = await sendLead({ service, lang, ...values, origin: formOrigin() }).catch(() => ({ reference: null }))
    setSending(false)
    setResult({ reference })
    if (reference) {
      trackStat('quote_sent')
      trackLead('quote')
      form.reset()
    }
  }

  return (
    <form data-stats-form="quote" onSubmit={submit} noValidate className="flex max-w-3xl flex-col gap-6 rounded-block border border-line bg-ink-2 p-6 sm:p-10">
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(15rem,100%),1fr))] gap-5">
        <Field id="q-name" label={t('fields.name')} required requiredLabel={t('required')} error={err('name')}>
          <TextInput id="q-name" name="name" autoComplete="name" required maxLength={100} placeholder={t('fields.namePlaceholder')} invalid={!!errors.name} aria-describedby={describedBy('q-name', err('name'))} />
        </Field>
        <Field id="q-phone" label={t('fields.phone')} required requiredLabel={t('required')} error={err('phone')}>
          <TextInput id="q-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" dir="ltr" required maxLength={40} placeholder={t('fields.phonePlaceholder')} invalid={!!errors.phone} aria-describedby={describedBy('q-phone', err('phone'))} className="rtl:text-end" />
        </Field>
      </div>
      <Field id="q-message" label={t('fields.message')} required requiredLabel={t('required')} error={err('message')}>
        <textarea
          id="q-message"
          name="message"
          rows={5}
          required
          maxLength={2000}
          defaultValue={initialMessage}
          placeholder={t('fields.messagePlaceholder')}
          aria-invalid={!!errors.message || undefined}
          aria-describedby={describedBy('q-message', err('message'))}
          className={cn(inputClass, 'resize-y py-4 leading-relaxed')}
        />
      </Field>

      {result?.reference ? <FormStatusMessage tone="success">{saved[lang].replace('{reference}', result.reference)}</FormStatusMessage> : null}
      {result && !result.reference ? <FormStatusMessage tone="error">{t('error')}</FormStatusMessage> : null}

      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="max-w-sm text-[0.8125rem] leading-normal text-mist">
          {t('privacyNote')}{' '}
          <Link href="/politique-de-confidentialite" className="text-lavender underline underline-offset-4">
            {t('privacyLink')}
          </Link>
        </p>
        <Button type="submit" disabled={sending} aria-busy={sending}>
          {sending ? t('sending') : t('submit')}
          <ArrowRight size={18} aria-hidden className="flip-rtl" />
        </Button>
      </div>
    </form>
  )
}
