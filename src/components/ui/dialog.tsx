import { Dialog as DialogPrimitive } from 'radix-ui'
import type { ComponentProps } from 'react'
import { useDialogFocus } from '@/lib/focus'
import { cn } from '@/lib/utils'

/*
 * Dialog do shadcn/ui (Radix). O Radix cuida do foco preso, do fundo inerte,
 * do Esc, do clique fora e de devolver o foco a quem abriu; modais empilhados
 * fecham um de cada vez. Aparência e animação ficam no CSS (.scrim, .sheet).
 */

function Dialog(props: ComponentProps<typeof DialogPrimitive.Root>) {
  return <DialogPrimitive.Root data-slot="dialog" {...props} />
}

function DialogPortal(props: ComponentProps<typeof DialogPrimitive.Portal>) {
  return <DialogPrimitive.Portal data-slot="dialog-portal" {...props} />
}

function DialogClose(props: ComponentProps<typeof DialogPrimitive.Close>) {
  return <DialogPrimitive.Close data-slot="dialog-close" {...props} />
}

function DialogOverlay({ className, ...props }: ComponentProps<typeof DialogPrimitive.Overlay>) {
  return <DialogPrimitive.Overlay data-slot="dialog-overlay" className={cn('scrim', className)} {...props} />
}

/** Modal de detalhes centralizado (classe .sheet). */
function DialogContent({ className, children, ...props }: ComponentProps<typeof DialogPrimitive.Content>) {
  const focus = useDialogFocus()
  return (
    <DialogPortal>
      <DialogOverlay />
      <DialogPrimitive.Content {...focus} data-slot="dialog-content" aria-describedby={undefined} className={cn('sheet', className)} {...props}>
        {children}
      </DialogPrimitive.Content>
    </DialogPortal>
  )
}

function DialogTitle(props: ComponentProps<typeof DialogPrimitive.Title>) {
  return <DialogPrimitive.Title data-slot="dialog-title" {...props} />
}

function DialogDescription(props: ComponentProps<typeof DialogPrimitive.Description>) {
  return <DialogPrimitive.Description data-slot="dialog-description" {...props} />
}

export { Dialog, DialogClose, DialogContent, DialogDescription, DialogOverlay, DialogPortal, DialogTitle }
