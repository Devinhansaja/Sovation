import { useEffect } from 'react'
import { X } from 'lucide-react'

type LightboxProps = {
  onClose: () => void
  children: React.ReactNode
}

export default function Lightbox({ onClose, children }: LightboxProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm sm:p-8"
      onClick={onClose}
    >
      <button
        aria-label="Close"
        onClick={onClose}
        className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center border border-white/30 text-white transition hover:border-white/60 hover:bg-white/10 sm:right-8 sm:top-8"
      >
        <X className="h-5 w-5" />
      </button>
      <div className="max-h-full w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
        {children}
      </div>
    </div>
  )
}
