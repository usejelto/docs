import type { ReactNode } from 'react'
import { flushSync } from 'react-dom'
import { createRoot, type Root } from 'react-dom/client'

/** Draws at once, so the caller can swap out the server's markup without a gap. Null when nothing could be drawn. */
export function mount(target: HTMLElement, content: ReactNode): Root | null {
  const root = createRoot(target)
  flushSync(() => root.render(content))
  if (target.hasChildNodes()) return root
  root.unmount()
  return null
}
