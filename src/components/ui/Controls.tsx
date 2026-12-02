import { Search, X } from 'lucide-react'
import { useId, type ReactNode } from 'react'
import { chipStyles } from './buttonStyles'

/* ---------- Busca com rótulo visível ---------- */

interface SearchFieldProps {
  label: string
  value: string
  onChange: (value: string) => void
  hint?: string
}

export function SearchField({ label, value, onChange, hint }: SearchFieldProps) {
  const id = useId()
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      <div className="relative">
        <Search aria-hidden className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-ink-muted" />
        <input
          id={id}
          type="search"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={hint}
          autoComplete="off"
          className="h-11 w-full rounded-full border border-line-strong bg-surface pr-11 pl-10 text-base text-ink placeholder:text-ink-muted/80 focus-visible:border-accent [&::-webkit-search-cancel-button]:hidden"
        />
        {value && (
          <button
            type="button"
            onClick={() => onChange('')}
            aria-label="Limpar busca"
            className="absolute top-1/2 right-1 inline-flex size-9 -translate-y-1/2 items-center justify-center rounded-full text-ink-muted hover:bg-surface-2 hover:text-ink"
          >
            <X aria-hidden className="size-4" />
          </button>
        )}
      </div>
    </div>
  )
}

/* ---------- Seleção nativa com rótulo ---------- */

interface SelectFieldProps<T extends string> {
  label: string
  value: T
  onChange: (value: T) => void
  options: { value: T; label: string }[]
}

export function SelectField<T extends string>({ label, value, onChange, options }: SelectFieldProps<T>) {
  const id = useId()
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value as T)}
        className="h-11 rounded-full border border-line-strong bg-surface px-4 text-sm text-ink"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  )
}

/* ---------- Grupo de chips (filtro rápido) ---------- */

interface ChipGroupProps<T extends string> {
  label: string
  value: T
  onChange: (value: T) => void
  options: { value: T; label: string; count?: number }[]
  hideLabel?: boolean
}

export function ChipGroup<T extends string>({ label, value, onChange, options, hideLabel }: ChipGroupProps<T>) {
  const id = useId()
  return (
    <div role="group" aria-labelledby={id} className="flex min-w-0 flex-col gap-1.5">
      <span id={id} className={hideLabel ? 'sr-only' : 'text-sm font-medium'}>
        {label}
      </span>
      {/* Rolagem horizontal própria no celular, sem estourar a página. */}
      <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] md:mx-0 md:flex-wrap md:overflow-visible md:px-0">
        {options.map((o) => (
          <button
            key={o.value}
            type="button"
            aria-pressed={o.value === value}
            onClick={() => onChange(o.value)}
            className={chipStyles}
          >
            {o.label}
            {o.count !== undefined && <span className="text-xs tabular-nums">{o.count}</span>}
          </button>
        ))}
      </div>
    </div>
  )
}

/* ---------- Estado vazio ---------- */

export function EmptyState({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="rounded-2xl border border-dashed border-line-strong bg-surface px-6 py-10 text-center">
      <p className="font-display text-lg font-semibold">{title}</p>
      {children && <div className="mx-auto mt-2 max-w-[48ch] text-sm text-ink-muted">{children}</div>}
    </div>
  )
}

/* ---------- Pequenos pedaços ---------- */

export function SectionTitle({ children }: { children: ReactNode }) {
  return <h3 className="text-lg md:text-xl">{children}</h3>
}

export function ResultCount({ children }: { children: ReactNode }) {
  return (
    <p className="text-sm text-ink-muted" aria-live="polite">
      {children}
    </p>
  )
}
