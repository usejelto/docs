import '@testing-library/jest-dom/vitest'
import { afterAll } from 'vitest'

const finishCleanup = globalThis.setTimeout
afterAll(async () => {
  // Menus and dialogs release the page's scroll lock on a timer after unmount.
  if (typeof document !== 'undefined') await new Promise((resolve) => finishCleanup(resolve, 32))
})

// Browser APIs jsdom lacks, each with the truthful answer for a page without
// layout: no media query matches, nothing is resized or scrolled. Application
// code never branches on them.

const noop = (): void => {}

// The menus scroll the highlighted select option into view during keyboard
// navigation. jsdom has no layout or scrolling; real-browser QA covers it.
if (typeof Element !== 'undefined' && typeof Element.prototype.scrollIntoView !== 'function') {
  Object.defineProperty(Element.prototype, 'scrollIntoView', { configurable: true, value: noop })
}

// Torph's injected sheet ends with one nested rule used only by `debug=true`.
// Browsers in the support matrix parse CSS nesting; jsdom 26 does not. Strip
// that unused debug tail in jsdom before its stylesheet parser sees it, while
// leaving all runtime Torph styles and all application styles untouched.
if (typeof HTMLHeadElement !== 'undefined' && typeof HTMLStyleElement !== 'undefined') {
  const appendToHead = HTMLHeadElement.prototype.appendChild
  HTMLHeadElement.prototype.appendChild = function <T extends Node>(node: T): T {
    if (node instanceof HTMLStyleElement && node.dataset.torph === 'true' && node.textContent !== null) {
      const debugRule = node.textContent.indexOf('[torph-root][torph-debug]')
      if (debugRule >= 0) node.textContent = node.textContent.slice(0, debugRule)
    }
    return appendToHead.call(this, node) as T
  }
}

// jsdom reports scrollTo as not implemented; navigation starts a new path at
// the top of the page (navigationSettle.ts), so give it a silent no-op.
if (typeof window !== 'undefined') {
  Object.defineProperty(window, 'scrollTo', { configurable: true, writable: true, value: () => {} })
}

if (typeof globalThis.matchMedia !== 'function') {
  Object.defineProperty(globalThis, 'matchMedia', {
    configurable: true,
    value: (media: string) => ({
      media,
      matches: false,
      onchange: null,
      addEventListener: noop,
      removeEventListener: noop,
      addListener: noop,
      removeListener: noop,
      dispatchEvent: () => false,
    }),
  })
}

if (typeof (globalThis as { ResizeObserver?: unknown }).ResizeObserver !== 'function') {
  class ResizeObserverStub {
    observe(): void {}
    unobserve(): void {}
    disconnect(): void {}
  }
  Object.defineProperty(globalThis, 'ResizeObserver', { configurable: true, value: ResizeObserverStub })
}

// Motion uses Element.animate(). jsdom has no Web
// Animations API, so every animation finishes on the next microtask and tests
// observe the settled DOM.
if (typeof Element !== 'undefined' && typeof Element.prototype.animate !== 'function') {
  class AnimationStub extends EventTarget {
    finished = Promise.resolve()
    currentTime = 0
    effect = {} as AnimationEffect | null
    playState: AnimationPlayState = 'running'
    onfinish: (() => void) | null = null
    oncancel: (() => void) | null = null

    constructor() {
      super()
      this.play()
    }

    play() {
      this.playState = 'running'
      queueMicrotask(() => {
        if (this.playState !== 'running') return
        this.playState = 'finished'
        this.onfinish?.()
        this.dispatchEvent(new Event('finish'))
      })
    }

    cancel() {
      if (this.playState === 'idle') return
      this.playState = 'idle'
      this.oncancel?.()
      this.dispatchEvent(new Event('cancel'))
    }
  }
  Object.defineProperty(Element.prototype, 'animate', {
    configurable: true,
    value: () => new AnimationStub() as unknown as Animation,
  })
}

// The counterpart of the animate() stub: nothing is left running.
if (typeof Element !== 'undefined' && typeof Element.prototype.getAnimations !== 'function') {
  Object.defineProperty(Element.prototype, 'getAnimations', {
    configurable: true,
    value: () => [],
  })
}

// dnd-kit finishes document animations before measuring sortable items.
// jsdom has no animation timeline at either the element or document level.
if (typeof Document !== 'undefined' && typeof Document.prototype.getAnimations !== 'function') {
  Object.defineProperty(Document.prototype, 'getAnimations', { configurable: true, value: () => [] })
}

// Floating UI asks whether its anchor is in the browser's top layer. jsdom
// implements none of these APIs. Its NWSAPI selector engine instead delegates
// :modal/:fullscreen back to Element.matches, recursively (confirmed by a CPU
// profile of the crawler popover test). Answer only those unavailable native
// states; ordinary selector matching and all application code remain unchanged.
if (typeof Element !== 'undefined' && typeof HTMLElement !== 'undefined') {
  const unavailableTopLayer = new Set<string>()
  if (typeof HTMLElement.prototype.showPopover !== 'function') unavailableTopLayer.add(':popover-open')
  if (typeof HTMLDialogElement.prototype.showModal !== 'function') unavailableTopLayer.add(':modal')
  if (typeof Element.prototype.requestFullscreen !== 'function') unavailableTopLayer.add(':fullscreen')
  const nativeMatches = Element.prototype.matches
  Element.prototype.matches = function (selector: string): boolean {
    return unavailableTopLayer.has(selector) ? false : nativeMatches.call(this, selector)
  }
}
