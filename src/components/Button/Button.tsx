import { Icon, type IconName } from '../Icon/Icon'

/* ── Variant & Size ────────────────────────────────── */
export type ButtonVariant = 'primary' | 'secondary' | 'tertiary'
export type ButtonSize    = 'sm' | 'md' | 'lg'

/* ── Token-mapped style tables ─────────────────────── */
/* Tailwind scale: --spacing = 0.0625rem (Icon 컴포넌트 동일 기준) */
const SIZE: Record<ButtonSize, string> = {
  sm: 'h-24 px-8  py-4  gap-1 text-xs font-normal',
  md: 'h-32 px-12 py-6  gap-1 text-xs font-normal',
  lg: 'h-40 px-12 py-10 gap-2 text-sm font-medium',
}

/* Colors strictly from src/tokens/design-tokens.css */
const VARIANT: Record<ButtonVariant, string> = {
  primary:   'bg-primary text-on-primary hover:opacity-90',
  secondary: 'bg-content-muted text-on-primary hover:opacity-90',
  tertiary:  'bg-surface-elevated text-content border border-border hover:bg-surface-overlay',
}

/* ── Props ─────────────────────────────────────────── */
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?:      ButtonVariant
  size?:         ButtonSize
  leadingIcon?:  IconName
  trailingIcon?: IconName
  children:      React.ReactNode
}

/* ── Component ─────────────────────────────────────── */
export function Button({
  variant = 'primary',
  size    = 'md',
  leadingIcon,
  trailingIcon,
  children,
  className = '',
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      disabled={disabled}
      className={[
        'inline-flex items-center justify-center whitespace-nowrap',
        'font-sans rounded-sm transition',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        SIZE[size],
        VARIANT[variant],
        className,
      ].join(' ')}
      {...props}
    >
      {leadingIcon  && <Icon name={leadingIcon}  size="md" />}
      <span>{children}</span>
      {trailingIcon && <Icon name={trailingIcon} size="md" />}
    </button>
  )
}
