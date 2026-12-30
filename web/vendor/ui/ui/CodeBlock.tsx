import { useEffect, useState, type KeyboardEvent } from 'react'
import type { CodeLanguage, CodeToken } from './highlightCode'

export interface CodeBlockProps {
  text: string
  /** Accessible name of the scrolling region. */
  label: string
  language?: CodeLanguage
  /** Long lines wrap by default; `false` scrolls them sideways. */
  wrap?: boolean
}

export function CodeBlock({ text, label, language = 'text', wrap = true }: CodeBlockProps) {
  const [highlighted, setHighlighted] = useState<{ text: string; language: CodeLanguage; tokens: CodeToken[] } | null>(null)
  useEffect(() => {
    if (language === 'text' || !text) return
    let cancelled = false
    import('./highlightCode')
      .then(({ highlightCode }) => highlightCode(text, language))
      .then((tokens) => {
        if (!cancelled) setHighlighted({ text, language, tokens })
      })
      // Without its colours the code still reads and copies.
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [text, language])
  const tokens = highlighted?.text === text && highlighted.language === language ? highlighted.tokens : null

  return (
    <div className="ui-code-block" data-wrap={wrap}>
      <pre tabIndex={0} aria-label={label} onKeyDown={selectCode}>
        <code data-language={language} data-highlighted={tokens ? true : undefined}>
          {tokens
            ? tokens.map((token, index) => (
                <span key={index} className={token.color ? `ui-code-syntax-${token.color.slice('var(--'.length, -1)}` : undefined}>
                  {token.content}
                </span>
              ))
            : text}
        </code>
      </pre>
    </div>
  )
}

/** Select-all inside the code takes the code, not the page. */
function selectCode(event: KeyboardEvent<HTMLPreElement>) {
  if (!(event.metaKey || event.ctrlKey) || event.altKey || event.shiftKey || event.key.toLowerCase() !== 'a') return
  const selection = window.getSelection()
  const code = event.currentTarget.querySelector('code')
  if (!selection || !code) return
  event.preventDefault()
  const range = document.createRange()
  range.selectNodeContents(code)
  selection.removeAllRanges()
  selection.addRange(range)
}
