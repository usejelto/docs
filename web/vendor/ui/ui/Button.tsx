import type { ComponentProps } from 'react'
import { LoaderCircle } from 'lucide-react'

export interface ButtonProps extends ComponentProps<'button'> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  size?: 'compact' | 'default'
  /** Blocks activation and keeps the label. */
  loading?: boolean
  pressed?: boolean
  /** No lift on hover, for a button that is a picture or a field. */
  static?: boolean
}

export function Button({
  variant = 'secondary',
  size = 'default',
  loading = false,
  pressed,
  static: stationary = false,
  disabled = false,
  type = 'button',
  className = '',
  children,
  ...rest
}: ButtonProps) {
  const classes = ['ui-btn', variant !== 'secondary' && `ui-btn--${variant}`, size === 'compact' && 'ui-btn--sm', className]
  return (
    <button
      {...rest}
      type={type}
      disabled={disabled || loading}
      aria-pressed={pressed}
      aria-busy={loading || undefined}
      data-static={stationary || undefined}
      className={classes.filter(Boolean).join(' ')}
    >
      {loading && <LoaderCircle className="ui-loading-icon" size={16} aria-hidden="true" />}
      {children}
    </button>
  )
}
