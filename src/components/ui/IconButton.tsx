import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { buttonStyles } from './buttonStyles'

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Rótulo verbo-primeiro: vira o nome acessível e o texto do tooltip. */
  label: string
  children: ReactNode
  tooltipSide?: 'below' | 'left'
}

/** Botão redondo 44×44 com tooltip real (hover e foco de teclado). */
export function IconButton({ label, children, className = '', tooltipSide = 'below', ...rest }: IconButtonProps) {
  const position = tooltipSide === 'below' ? 'top-full right-0 mt-2' : 'right-full top-1/2 mr-2 -translate-y-1/2'
  return (
    <span className="group/tip relative inline-flex">
      <button type="button" aria-label={label} className={`${buttonStyles.icon} ${className}`} {...rest}>
        {children}
      </button>
      <span
        aria-hidden
        className={`pointer-events-none absolute z-50 rounded-md border border-line-strong bg-surface px-2 py-1 text-xs whitespace-nowrap text-ink opacity-0 shadow-[0_4px_12px_rgb(28_26_22/0.06)] transition-opacity duration-150 group-hover/tip:opacity-100 group-has-[:focus-visible]/tip:opacity-100 ${position}`}
      >
        {label}
      </span>
    </span>
  )
}
