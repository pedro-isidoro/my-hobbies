import type { ComponentProps, ReactNode } from 'react'
import { Button } from './button'
import { Tooltip, TooltipContent, TooltipTrigger } from './tooltip'

interface IconButtonProps extends Omit<ComponentProps<'button'>, 'children'> {
  /** Rótulo verbo-primeiro: vira o nome acessível e o texto do tooltip. */
  label: string
  children: ReactNode
  tooltipSide?: 'below' | 'left'
}

/** Botão redondo 44×44 (Button do shadcn/ui) com tooltip abaixo ou à esquerda. */
export function IconButton({ label, children, tooltipSide = 'below', ...rest }: IconButtonProps) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button type="button" variant="outline" size="icon" aria-label={label} {...rest}>
          {children}
        </Button>
      </TooltipTrigger>
      <TooltipContent {...(tooltipSide === 'below' ? { side: 'bottom', align: 'end' } : { side: 'left' })}>{label}</TooltipContent>
    </Tooltip>
  )
}
