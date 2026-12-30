import { Button, type ButtonProps } from './Button'

export function IconButton({ label, size = 'compact', variant = 'ghost', className = '', ...rest }: ButtonProps & { label: string }) {
  return <Button {...rest} size={size} variant={variant} aria-label={label} title={label} className={`ui-icon-btn ${className}`.trim()} />
}
