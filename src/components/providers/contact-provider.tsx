'use client'

import { createContext, useContext, type ReactNode } from 'react'
import { defaultContact, type Contact } from '@/lib/contact'

const ContactContext = createContext<Contact>(defaultContact)

/** Gives client components the email and phone set in the ERP (the layout loads them). */
export function ContactProvider({ value, children }: { value: Contact; children: ReactNode }) {
  return <ContactContext value={value}>{children}</ContactContext>
}

export function useContact() {
  return useContext(ContactContext)
}
