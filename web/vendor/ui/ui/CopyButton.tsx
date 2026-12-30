import { useEffect, useRef, useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { Button } from './Button'
import { StatusMessage } from './StatusMessage'

export interface CopyButtonProps {
  text: string
  label: string
  copiedLabel: string
  failureLabel: string
  /** Milliseconds until "copied" returns to the first label; 0 keeps it until the text changes. */
  resetAfter?: number
}

export function CopyButton({ text, label, copiedLabel, failureLabel, resetAfter = 0 }: CopyButtonProps) {
  const [settled, setSettled] = useState<{ text: string; copied: boolean } | null>(null)
  const [pending, setPending] = useState(false)
  const outcome = settled?.text === text ? settled : null
  const mounted = useRef(true)
  useEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
    }
  }, [])
  useEffect(() => {
    if (!settled?.copied || resetAfter <= 0) return
    const timer = setTimeout(() => setSettled(null), resetAfter)
    return () => clearTimeout(timer)
  }, [settled, resetAfter])

  async function copy() {
    setPending(true)
    setSettled(null)
    let copied = true
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      copied = false
    }
    if (!mounted.current) return
    setPending(false)
    setSettled({ text, copied })
  }

  return (
    <div className="ui-copy-action">
      <Button size="compact" loading={pending} onClick={() => void copy()}>
        <span className="ui-icon-swap" aria-hidden="true">
          <span data-hidden={outcome?.copied || undefined}>
            <Copy size={14} />
          </span>
          <span data-hidden={!outcome?.copied || undefined}>
            <Check size={14} />
          </span>
        </span>
        {outcome?.copied ? copiedLabel : label}
      </Button>
      <StatusMessage live tone={outcome?.copied === false ? 'danger' : 'success'} className={outcome?.copied === false ? '' : 'sr-only'}>
        {outcome && (outcome.copied ? copiedLabel : failureLabel)}
      </StatusMessage>
    </div>
  )
}
