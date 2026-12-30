import type { ComponentProps } from 'react'
import { Search } from 'lucide-react'

export function SearchField({ label, className = '', ...rest }: Omit<ComponentProps<'input'>, 'type'> & { label: string }) {
  return (
    <div className={`ui-search-field ${className}`.trim()}>
      <Search size={14} aria-hidden="true" />
      <input {...rest} type="search" aria-label={label} className="ui-field" />
    </div>
  )
}
