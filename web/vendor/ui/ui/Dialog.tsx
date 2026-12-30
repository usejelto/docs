import { useEffect, useId, useRef, type KeyboardEvent, type MouseEvent, type ReactNode } from 'react'
import { X } from 'lucide-react'
import { IconButton } from './IconButton'

export interface DialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  hideTitle?: boolean
  headerActions?: ReactNode
  size?: 'default' | 'image'
  dismissOnBackdrop?: boolean
  children: ReactNode
}

/** A native modal. Its first input takes focus, and closing returns focus to where it was. */
export function Dialog({ open, onOpenChange, title, hideTitle = false, headerActions, size = 'default', dismissOnBackdrop = false, children }: DialogProps) {
  const id = useId()
  const dialog = useRef<HTMLDialogElement>(null)
  const opener = useRef<HTMLElement | null>(null)
  const pressedOutside = useRef(false)

  useEffect(() => {
    const element = dialog.current
    if (!element) return
    if (open && !element.open) {
      opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
      element.showModal()
      element.querySelector('input')?.focus()
    } else if (!open && element.open) element.close()
  }, [open])

  function closed() {
    onOpenChange(false)
    opener.current?.focus()
  }

  return (
    <dialog
      ref={dialog}
      className="ui-modal"
      data-size={size}
      aria-labelledby={`${id}-title`}
      onClose={closed}
      onCancel={() => onOpenChange(false)}
      onKeyDown={containFocus}
      onPointerDown={(event) => {
        pressedOutside.current = event.button === 0 && isOutside(event)
      }}
      onClick={(event) => {
        if (dismissOnBackdrop && pressedOutside.current && isOutside(event)) onOpenChange(false)
        pressedOutside.current = false
      }}
    >
      <div className="ui-modal__header">
        <h2 id={`${id}-title`} className={hideTitle ? 'sr-only' : undefined}>
          {title}
        </h2>
        {headerActions}
        <IconButton label="Close dialog" onClick={() => onOpenChange(false)}>
          <X size={18} aria-hidden="true" />
        </IconButton>
      </div>
      {children}
    </dialog>
  )
}

function isOutside(event: MouseEvent<HTMLDialogElement>) {
  const bounds = event.currentTarget.getBoundingClientRect()
  return event.target === event.currentTarget && (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom)
}

function containFocus(event: KeyboardEvent<HTMLDialogElement>) {
  if (event.key !== 'Tab') return
  const focusable = [...event.currentTarget.querySelectorAll<HTMLElement>('button, a[href], input, select, textarea, [tabindex]')].filter(
    (target) => target.tabIndex >= 0 && !target.matches(':disabled') && target.getClientRects().length > 0,
  )
  const first = focusable[0]
  const last = focusable.at(-1)
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault()
    last?.focus()
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault()
    first?.focus()
  }
}
