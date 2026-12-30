import type { ReactNode } from 'react'
import type { StatusTone } from './types'

export interface StatusMessageProps {
  tone?: StatusTone
  /** Announced when it changes. */
  live?: boolean
  className?: string
  children: ReactNode
}

export function StatusMessage({ tone = 'neutral', live = false, className = '', children }: StatusMessageProps) {
  return (
    <p className={`ui-status-message ${className}`.trim()} data-tone={tone} role={live ? 'status' : undefined}>
      {children}
    </p>
  )
}
