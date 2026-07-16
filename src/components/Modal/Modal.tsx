import { createPortal } from 'react-dom'
import { Icon } from '../Icon/Icon'

/* ── Props ─────────────────────────────────────────── */
export interface ModalProps {
  isOpen:    boolean
  onClose:   () => void
  title:     string
  children:  React.ReactNode
  footer?:   React.ReactNode
  className?: string
}

/* ── Component ─────────────────────────────────────── */
export function Modal({ isOpen, onClose, title, children, footer, className = '' }: ModalProps) {
  if (!isOpen) return null

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-content/50"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel — Tailwind scale: --spacing = 0.0625rem */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        className={[
          'relative flex flex-col bg-surface rounded-sm shadow-lg',
          'w-700',
          className,
        ].join(' ')}
      >
        {/* Header */}
        <div className="flex items-start px-40 pt-45 pb-30">
          <h2
            id="modal-title"
            className="font-sans font-bold text-xl text-content flex-1"
          >
            {title}
          </h2>
        </div>

        {/* Close button — absolute 20/20 from panel top-right */}
        <button
          onClick={onClose}
          aria-label="닫기"
          className="absolute top-20 right-40 text-content hover:text-content-muted transition-colors"
        >
          <Icon name="delete" size="md" />
        </button>

        {/* Body */}
        <div className="px-40">
          {children}
        </div>

        {/* Footer */}
        {footer && (
          <div className="flex items-center justify-end gap-xs px-40 py-30">
            {footer}
          </div>
        )}
      </div>
    </div>,
    document.body,
  )
}
