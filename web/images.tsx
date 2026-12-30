import type { Root } from 'react-dom/client'
import { ImagePreview } from '@jelto/ui/ImagePreview'
import { mount } from './mount'

// Keep the original linked PNG and caption intact until enhancement succeeds.
export function enhanceImages() {
  const previews: Root[] = []
  for (const paragraph of document.querySelectorAll<HTMLParagraphElement>('.docs-prose > p')) {
    if (paragraph.children.length !== 1 || paragraph.textContent?.trim()) continue
    const link = paragraph.firstElementChild
    if (!(link instanceof HTMLAnchorElement) || link.children.length !== 1) continue
    const image = link.firstElementChild
    if (!(image instanceof HTMLImageElement)) continue
    const next = paragraph.nextElementSibling
    const caption = next?.matches('p') && next.children.length === 1 && next.firstElementChild?.matches('em') && !next.firstElementChild.children.length ? next : null
    const target = document.createElement('div')
    paragraph.before(target)
    const preview = mount(target, <ImagePreview src={link.href} thumbnailSrc={image.src} alt={image.alt} caption={caption?.textContent?.trim()} />)
    if (preview) {
      previews.push(preview)
      paragraph.remove()
      caption?.remove()
    } else target.remove()
  }
  return () => {
    for (const preview of previews) preview.unmount()
  }
}
