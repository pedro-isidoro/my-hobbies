const base =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-full text-sm font-medium transition-colors duration-150 disabled:pointer-events-none disabled:opacity-50'

export const buttonStyles = {
  primary: `${base} bg-accent px-5 text-on-accent hover:opacity-90`,
  secondary: `${base} border border-line-strong bg-surface px-5 text-ink hover:border-ink-muted`,
  ghost: `${base} px-3 text-ink-muted hover:bg-surface-2 hover:text-ink`,
  icon: 'inline-flex size-11 items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors duration-150 hover:border-line-strong hover:bg-surface-2',
}

/** Chips de filtro (aria-pressed controla o estado). */
export const chipStyles =
  'inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors duration-150 border-line bg-surface text-ink-muted hover:border-line-strong hover:text-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-bg'
