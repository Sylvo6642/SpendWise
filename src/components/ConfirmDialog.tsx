import { Modal } from './Modal'

interface Props {
  open: boolean
  title: string
  description?: string
  confirmText?: string
  cancelText?: string
  destructive?: boolean
  onConfirm: () => void
  onClose: () => void
}

export function ConfirmDialog({
  open, title, description, confirmText = 'Confirm', cancelText = 'Cancel',
  destructive, onConfirm, onClose,
}: Props) {
  return (
    <Modal open={open} onClose={onClose} className="max-w-sm">
      <div className="p-6">
        <h3 className="font-display text-2xl text-walnut-900 dark:text-cream-50">{title}</h3>
        {description && (
          <p className="mt-2 text-walnut-700 dark:text-cream-100/75">{description}</p>
        )}
        <div className="mt-6 flex gap-2 justify-end">
          <button onClick={onClose} className="btn-ghost">{cancelText}</button>
          <button
            onClick={() => { onConfirm(); onClose() }}
            className={[
              'inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 font-medium tracking-tight transition-all duration-200 active:scale-[0.98] shadow-warm',
              destructive
                ? 'bg-terracotta-500 hover:bg-terracotta-700 text-cream-50'
                : 'bg-walnut-900 hover:bg-walnut-800 text-cream-50',
            ].join(' ')}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </Modal>
  )
}
