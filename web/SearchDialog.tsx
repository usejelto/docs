import { useEffect, useEffectEvent, useId, useRef, useState, type KeyboardEvent } from 'react'
import { ArrowRight, Search, X } from 'lucide-react'
import { Button, Dialog, IconButton, SearchField, StatusMessage } from '@jelto/ui'
import { parseIndex, searchSections, type SearchSection } from './search'

type Index = { state: 'idle' | 'loading' | 'failed' } | { state: 'ready'; sections: SearchSection[] }

const shortcutLabel = /Mac|iPhone|iPad/.test(navigator.platform) ? '⌘ K' : 'Ctrl K'

export function SearchDialog() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [index, setIndex] = useState<Index>({ state: 'idle' })
  const [selected, setSelected] = useState(0)
  const id = useId()
  const input = useRef<HTMLInputElement>(null)
  const list = useRef<HTMLUListElement>(null)
  const results = index.state === 'ready' ? searchSections(index.sections, query) : []
  const searching = query.trim().length > 0

  function change(next: string) {
    setQuery(next)
    setSelected(0)
  }

  async function load() {
    if (index.state === 'loading' || index.state === 'ready') return
    setIndex({ state: 'loading' })
    try {
      const response = await fetch('/docs/search-index.json', { credentials: 'omit', signal: AbortSignal.timeout(10000) })
      if (!response.ok) throw new Error('Index unavailable')
      setIndex({ state: 'ready', sections: parseIndex(await response.json()) })
    } catch {
      setIndex({ state: 'failed' })
    }
  }

  function toggle(next: boolean) {
    setOpen(next)
    if (next) void load()
  }

  const shortcut = useEffectEvent((event: globalThis.KeyboardEvent) => {
    if (!(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== 'k' || event.altKey) return
    event.preventDefault()
    toggle(!open)
  })
  useEffect(() => {
    const listen = (event: globalThis.KeyboardEvent) => shortcut(event)
    window.addEventListener('keydown', listen)
    return () => window.removeEventListener('keydown', listen)
  }, [])

  function navigate(event: KeyboardEvent) {
    if (event.key === 'Escape') {
      event.preventDefault()
      setOpen(false)
      return
    }
    if (!results.length) return
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      const next = (selected + (event.key === 'ArrowDown' ? 1 : -1) + results.length) % results.length
      setSelected(next)
      list.current?.children[next]?.scrollIntoView({ block: 'nearest' })
    } else if (event.key === 'Enter' && !event.nativeEvent.isComposing) {
      event.preventDefault()
      const result = results[selected]
      if (result) window.location.assign(result.url)
    }
  }

  return (
    <>
      <Button size="compact" className="docs-search-trigger" static aria-label="Search docs" aria-keyshortcuts="Meta+K Control+K" onClick={() => toggle(true)}>
        <Search size={16} strokeWidth={1.5} aria-hidden="true" />
        <span>
          Search<span className="docs-search-label"> docs</span>
        </span>
        <kbd className="docs-search-key" aria-hidden="true">
          {shortcutLabel}
        </kbd>
      </Button>
      <Dialog open={open} onOpenChange={setOpen} title="Search documentation">
        <div className="docs-search-input">
          <SearchField
            ref={input}
            label="Search documentation"
            placeholder="Find a guide…"
            value={query}
            onChange={(event) => change(event.target.value)}
            onKeyDown={navigate}
            role="combobox"
            aria-expanded={results.length > 0}
            aria-controls={`${id}-results`}
            aria-activedescendant={results.length ? `${id}-result-${selected}` : undefined}
            aria-autocomplete="list"
            aria-describedby={`${id}-status`}
            autoComplete="off"
          />
          {query && (
            <IconButton
              label="Clear search"
              onClick={() => {
                change('')
                input.current?.focus()
              }}
            >
              <X size={16} aria-hidden="true" />
            </IconButton>
          )}
        </div>
        <div id={`${id}-status`} className="docs-search-status">
          <StatusMessage live>{statusOf(index, searching, results.length)}</StatusMessage>
        </div>
        {index.state === 'failed' && <Button onClick={() => void load()}>Try again</Button>}
        {index.state === 'ready' && searching && !results.length && <p className="docs-search-empty">No guides found for “{query}”. Try a feature or integration name, or clear your search.</p>}
        <ul ref={list} id={`${id}-results`} className="docs-search-results" role="listbox" aria-label="Documentation results">
          {results.map((result, i) => (
            <li key={result.url} id={`${id}-result-${i}`} role="option" aria-selected={i === selected}>
              <a href={result.url} tabIndex={-1} onPointerEnter={() => setSelected(i)}>
                {searching && <span className="docs-result-category">{result.category}</span>}
                <strong>
                  {result.title}
                  <ArrowRight size={16} aria-hidden="true" />
                </strong>
                {result.heading && <span className="docs-result-heading">{result.heading}</span>}
                {searching && <span className="docs-result-excerpt">{result.excerpt}</span>}
              </a>
            </li>
          ))}
        </ul>
        <p className="docs-search-help">
          ↑ ↓ to navigate <span>↵ to open</span>
          <span>esc to close</span>
        </p>
      </Dialog>
    </>
  )
}

function statusOf(index: Index, searching: boolean, count: number): string {
  if (index.state === 'failed') return 'Search could not load. Check your connection and try again.'
  if (index.state !== 'ready') return 'Loading documentation…'
  if (!searching) return 'Suggested guides'
  return `${count}${count === 20 ? '+' : ''} ${count === 1 ? 'result' : 'results'}`
}
