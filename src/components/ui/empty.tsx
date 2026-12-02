import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

/** Empty do shadcn/ui: estado vazio com borda tracejada. */
function Empty({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      data-slot="empty"
      className={cn('rounded-2xl border border-dashed border-line-strong bg-surface px-6 py-10 text-center', className)}
      {...props}
    />
  )
}

function EmptyTitle({ className, ...props }: ComponentProps<'p'>) {
  return <p data-slot="empty-title" className={cn('font-display text-lg font-semibold', className)} {...props} />
}

function EmptyDescription({ className, ...props }: ComponentProps<'div'>) {
  return <div data-slot="empty-description" className={cn('mx-auto mt-2 max-w-[48ch] text-sm text-ink-muted', className)} {...props} />
}

export { Empty, EmptyDescription, EmptyTitle }
