import { useEffect, useRef } from 'react'

export function YarnCursor() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const cursor = ref.current
    if (!cursor) return

    const preference = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
    let frame = 0
    let x = 0
    let y = 0
    let targetX = 0
    let targetY = 0
    let magnetic: HTMLElement | null = null

    const resetMagnet = () => {
      magnetic?.style.removeProperty('--magnet-x')
      magnetic?.style.removeProperty('--magnet-y')
      magnetic = null
    }

    const hide = () => {
      cancelAnimationFrame(frame)
      frame = 0
      delete cursor.dataset.mode
      resetMagnet()
    }

    const follow = () => {
      const moving = Math.abs(targetX - x) + Math.abs(targetY - y) > .5
      x = moving ? x + (targetX - x) * .28 : targetX
      y = moving ? y + (targetY - y) * .28 : targetY
      cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`
      frame = moving ? requestAnimationFrame(follow) : 0
    }

    const move = (event: PointerEvent) => {
      const target = event.target
      if (event.pointerType !== 'mouse' || !(target instanceof Element) || target.closest('iframe, dialog')) {
        hide()
        return
      }

      targetX = event.clientX + (event.clientX + 32 < window.innerWidth ? 16 : -24)
      targetY = event.clientY + (event.clientY + 32 < window.innerHeight ? 15 : -24)
      if (!cursor.dataset.mode) {
        x = targetX
        y = targetY
      }
      cursor.dataset.mode = target.closest('a, button:not([disabled]):not([aria-disabled="true"])')
        ? 'link' : target.closest('.showcase-slide') ? 'stitch' : 'trail'
      if (!frame) frame = requestAnimationFrame(follow)

      const button = target.closest<HTMLElement>('.magnetic-button')
      if (button !== magnetic) {
        resetMagnet()
        magnetic = button
      }
      if (magnetic) {
        const bounds = magnetic.getBoundingClientRect()
        magnetic.style.setProperty('--magnet-x', `${(event.clientX - bounds.left - bounds.width / 2) / bounds.width * 12}px`)
        magnetic.style.setProperty('--magnet-y', `${(event.clientY - bounds.top - bounds.height / 2) / bounds.height * 8}px`)
      }
    }

    const leave = (event: PointerEvent) => {
      if (!event.relatedTarget || event.relatedTarget instanceof HTMLIFrameElement) hide()
    }

    const stop = () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerout', leave)
      window.removeEventListener('blur', hide)
      window.removeEventListener('keydown', hide)
      window.removeEventListener('scroll', hide, true)
      hide()
    }

    const sync = () => {
      stop()
      if (!preference.matches) return
      window.addEventListener('pointermove', move, { passive: true })
      window.addEventListener('pointerout', leave)
      window.addEventListener('blur', hide)
      window.addEventListener('keydown', hide)
      window.addEventListener('scroll', hide, { capture: true, passive: true })
    }

    sync()
    preference.addEventListener('change', sync)
    return () => {
      preference.removeEventListener('change', sync)
      stop()
    }
  }, [])

  return <div className="yarn-cursor" ref={ref} aria-hidden="true" />
}
