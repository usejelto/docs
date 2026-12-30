import { useState, type MouseEvent } from 'react'
import { Maximize2, ZoomIn, ZoomOut } from 'lucide-react'
import { Button } from './Button'
import { Dialog } from './Dialog'
import { StatusMessage } from './StatusMessage'

export interface ImagePreviewProps {
  src: string
  alt: string
  thumbnailSrc?: string
  caption?: string
}

const fresh = { zoomed: false, loaded: false, failed: false, attempt: 0 }

/** A page image that opens at full size in a dialog. */
export function ImagePreview({ src, alt, thumbnailSrc = src, caption = '' }: ImagePreviewProps) {
  const [open, setOpen] = useState(false)
  const [view, setView] = useState(fresh)
  const { zoomed, loaded, failed, attempt } = view

  function show(event: MouseEvent<HTMLButtonElement>) {
    // Safari does not focus buttons on pointer activation by default.
    event.currentTarget.focus({ preventScroll: true })
    setView(fresh)
    setOpen(true)
  }

  return (
    <>
      <figure className="ui-image-preview">
        <Button variant="ghost" static className="ui-image-preview__trigger" aria-label={`Enlarge image: ${alt}`} aria-haspopup="dialog" onClick={show}>
          <img src={thumbnailSrc} alt={alt} loading="lazy" />
        </Button>
        <figcaption className="ui-image-preview__footer">
          {caption && <span className="ui-image-preview__caption">{caption}</span>}
          <Button variant="ghost" size="compact" static className="ui-image-preview__enlarge" aria-haspopup="dialog" onClick={show}>
            <Maximize2 size={14} aria-hidden="true" />
            Enlarge image
          </Button>
        </figcaption>
      </figure>
      <Dialog
        open={open}
        onOpenChange={setOpen}
        title="Image preview"
        hideTitle
        size="image"
        dismissOnBackdrop
        headerActions={
          <Button size="compact" disabled={!loaded || failed} pressed={zoomed} onClick={() => setView({ ...view, zoomed: !zoomed })}>
            {zoomed ? <ZoomOut size={16} aria-hidden="true" /> : <ZoomIn size={16} aria-hidden="true" />}
            {zoomed ? 'Fit to screen' : 'Actual size'}
          </Button>
        }
      >
        {open && (
          <>
            <StatusMessage live>{failed ? 'Could not load this image.' : loaded ? '' : 'Loading image…'}</StatusMessage>
            {failed ? (
              <Button size="compact" onClick={() => setView({ ...fresh, attempt: attempt + 1 })}>
                Try again
              </Button>
            ) : (
              <div className="ui-image-viewer__viewport" data-zoomed={zoomed} {...(zoomed && { tabIndex: 0, role: 'region', 'aria-label': 'Full-size image. Scroll to explore.' })}>
                <img
                  key={attempt}
                  className="ui-image-viewer__image"
                  src={src}
                  alt={alt}
                  onLoad={() => setView((current) => ({ ...current, loaded: true }))}
                  onError={() => setView((current) => ({ ...current, failed: true }))}
                />
              </div>
            )}
            {caption && <p className="ui-image-viewer__caption">{caption}</p>}
          </>
        )}
      </Dialog>
    </>
  )
}
