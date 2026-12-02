import { useEffect, useRef, type ReactNode } from 'react'

interface DialogProps {
  open: boolean
  onClose: () => void
  /** id do título visível, usado como nome acessível. */
  labelledBy: string
  variant: 'drawer' | 'sheet'
  children: ReactNode
}

/**
 * <dialog> nativo em modo modal: o navegador cuida do foco preso dentro,
 * do fundo inerte e do Esc. Aqui ficam a sincronia com o estado do React,
 * o clique no fundo para fechar e a devolução do foco a quem abriu.
 */
export function Dialog({ open, onClose, labelledBy, variant, children }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const opener = useRef<HTMLElement | null>(null)
  const openRef = useRef(open)
  const onCloseRef = useRef(onClose)

  useEffect(() => {
    openRef.current = open
    onCloseRef.current = onClose
  })

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) {
      opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
      dialog.showModal()
    } else if (!open && dialog.open) {
      dialog.close()
    }
  }, [open])

  // Listeners nativos: "cancel" e "close" não borbulham, e assim um modal
  // aberto por cima da gaveta não fecha a gaveta junto.
  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    const onCancel = (event: Event) => {
      event.preventDefault()
      onCloseRef.current()
    }
    const onNativeClose = () => {
      // Fechado pelo navegador sem passar pelo React (ex.: Esc repetido).
      if (openRef.current) onCloseRef.current()
      const target = opener.current
      opener.current = null
      if (target?.isConnected) target.focus({ preventScroll: true })
    }
    dialog.addEventListener('cancel', onCancel)
    dialog.addEventListener('close', onNativeClose)
    return () => {
      dialog.removeEventListener('cancel', onCancel)
      dialog.removeEventListener('close', onNativeClose)
    }
  }, [])

  return (
    <dialog
      ref={ref}
      aria-labelledby={labelledBy}
      className={variant}
      onClick={(event) => {
        // O conteúdo preenche o <dialog>; um clique com alvo no próprio <dialog> é no fundo.
        if (event.target === event.currentTarget) onClose()
      }}
    >
      {children}
    </dialog>
  )
}
