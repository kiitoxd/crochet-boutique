import { useEffect, useRef, type ReactNode } from 'react'

type DialogProps = { title: string; onClose: () => void; children: ReactNode; className?: string }

export function Dialog({ title, onClose, children, className = '' }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current
    dialog?.showModal()
    return () => { dialog?.close() }
  }, [])
  return <dialog ref={ref} className={`dialog ${className}`} aria-label={title} onCancel={(event) => {
    event.preventDefault()
    onClose()
  }}>
    <div className="dialog-heading"><p className="eyebrow">{title}</p><button className="close-button" onClick={onClose} aria-label="close dialog">×</button></div>
    {children}
  </dialog>
}
