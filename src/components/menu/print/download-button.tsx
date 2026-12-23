'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { makePdf } from './make-pdf'
import type { PrintFormat } from './table-cards'

type Props = { format: PrintFormat; bleed: number; name: string; /** Start by itself: opened from the dashboard's download button. */ auto: boolean }

/** Saves the cards on this page as a PDF file. */
export function DownloadButton({ format, bleed, name, auto }: Props) {
  const [text, setText] = useState<string | null>(null)
  const [failed, setFailed] = useState(false)
  const started = useRef(false)

  const download = useCallback(async () => {
    if (started.current) return
    started.current = true
    setFailed(false)
    setText('Préparation du PDF…')
    try {
      const file = await makePdf(format, bleed, name, (done, total) => setText(`Préparation du PDF… ${done}/${total}`))
      const link = document.createElement('a')
      link.href = URL.createObjectURL(file)
      link.download = `${name}.pdf`
      link.click()
      setTimeout(() => URL.revokeObjectURL(link.href), 60_000)
    } catch (error) {
      console.error(error)
      setFailed(true)
    }
    setText(null)
    started.current = false
  }, [format, bleed, name])

  useEffect(() => {
    if (!auto) return
    const timer = setTimeout(() => {
      // Once: a refresh of the page should not save the file again.
      const url = new URL(location.href)
      if (!url.searchParams.has('download')) return
      url.searchParams.delete('download')
      history.replaceState(history.state, '', url)
      void download()
    })
    return () => clearTimeout(timer)
  }, [auto, download])

  return (
    <>
      <button type="button" data-main disabled={text !== null} onClick={() => void download()}>
        {text ?? 'Télécharger le PDF'}
      </button>
      <span role="status" style={{ color: '#ffb4a8' }}>
        {failed && 'Le PDF n’a pas pu être créé. Réessayez, ou utilisez « Imprimer ».'}
      </span>
    </>
  )
}
