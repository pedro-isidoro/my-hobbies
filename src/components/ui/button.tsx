import { cva, type VariantProps } from 'class-variance-authority'
import { Slot } from 'radix-ui'
import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

/** Botão do shadcn/ui com as variantes do tema (pílula, terracota como acento). */
const buttonVariants = cva('inline-flex items-center justify-center rounded-full transition-colors duration-150', {
  variants: {
    variant: {
      default: 'bg-accent px-5 text-on-accent hover:opacity-90',
      outline: 'border border-line-strong bg-surface px-5 text-ink hover:border-ink-muted',
      ghost: 'px-3 text-ink-muted hover:bg-surface-2 hover:text-ink',
    },
    size: {
      default: 'min-h-11 gap-2 text-sm font-medium disabled:pointer-events-none disabled:opacity-50',
      icon: 'size-11 shrink-0',
    },
  },
  compoundVariants: [
    // Botão redondo de ícone: borda leve, fundo um passo acima no hover.
    { variant: 'outline', size: 'icon', className: 'border-line px-0 hover:border-line-strong hover:bg-surface-2' },
  ],
  defaultVariants: { variant: 'default', size: 'default' },
})

function Button({
  className,
  variant = 'default',
  size = 'default',
  asChild = false,
  ...props
}: ComponentProps<'button'> & VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : 'button'
  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
