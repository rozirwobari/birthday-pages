import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Maximize2,
} from 'lucide-react'

export interface FullscreenPromptModalProps {
  readonly isModalVisible: boolean
  readonly recipientName: string
  readonly fullscreenErrorNotice: string | null
  readonly canBypassFallback: boolean
  readonly onRequestFullscreen: () => void
  readonly onUnlockFallback: () => void
}

export function FullscreenPromptModal({
  isModalVisible,
  recipientName,
  fullscreenErrorNotice,
  canBypassFallback,
  onRequestFullscreen,
  onUnlockFallback,
}: FullscreenPromptModalProps) {
  if (!isModalVisible) {
    return null
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="fullscreen-gate-heading"
      className="fixed inset-0 z-40 flex items-center justify-center p-5"
      style={{ backgroundColor: 'var(--modal-backdrop)' }}
    >
      <div className="clay-glass-modal w-full max-w-lg rounded-[32px] p-7 sm:p-9">
        <div className="mb-5 flex items-center gap-3.5">
          <div className="clay-amber-pill flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl">
            <Maximize2 className="h-6 w-6" aria-hidden="true" />
          </div>
          <div>
            <span
              className="inline-block rounded-full px-3 py-1 text-xs font-bold uppercase"
              style={{
                backgroundColor: 'var(--brand-amber)',
                color: 'var(--ink-on-amber)',
              }}
            >
              Mode Layar Penuh
            </span>
          </div>
        </div>

        <h2
          id="fullscreen-gate-heading"
          className="text-2xl leading-tight font-extrabold tracking-tight sm:text-3xl"
          style={{ color: 'var(--ink-primary)' }}
        >
          Masuk Fullscreen Sebelum Memulai Perjalanan
        </h2>

        <p
          className="mt-3 text-sm leading-relaxed sm:text-base"
          style={{ color: 'var(--ink-secondary)' }}
        >
          Kartu ucapan ulang tahun untuk {recipientName} dirancang sebagai
          perjalanan horizontal satu layar penuh. Aktifkan fullscreen browser
          terlebih dahulu untuk membuka scroll dan navigasi tombol arah.
        </p>

        <div className="mt-5 grid grid-cols-2 gap-2.5">
          <div className="clay-surface-pill flex items-center gap-2 rounded-2xl px-3.5 py-2.5 text-xs font-semibold sm:text-sm">
            <span className="clay-amber-pill inline-flex h-7 w-7 items-center justify-center rounded-lg">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="clay-amber-pill inline-flex h-7 w-7 items-center justify-center rounded-lg">
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </span>
            <span style={{ color: 'var(--ink-primary)' }}>Slide Kiri</span>
          </div>

          <div className="clay-surface-pill flex items-center gap-2 rounded-2xl px-3.5 py-2.5 text-xs font-semibold sm:text-sm">
            <span className="clay-amber-pill inline-flex h-7 w-7 items-center justify-center rounded-lg">
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="clay-amber-pill inline-flex h-7 w-7 items-center justify-center rounded-lg">
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </span>
            <span style={{ color: 'var(--ink-primary)' }}>Slide Kanan</span>
          </div>
        </div>

        {fullscreenErrorNotice ? (
          <p
            role="alert"
            className="mt-4 rounded-2xl px-4 py-3 text-xs font-medium sm:text-sm"
            style={{
              backgroundColor: 'var(--canvas-accent-warm)',
              color: 'var(--ink-primary)',
            }}
          >
            {fullscreenErrorNotice}
          </p>
        ) : null}

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={onRequestFullscreen}
            className="clay-amber-pill inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-2xl px-6 py-3.5 text-sm font-bold tracking-wide sm:text-base"
          >
            <Maximize2 className="h-4 w-4" aria-hidden="true" />
            <span>Aktifkan Fullscreen &amp; Mulai</span>
          </button>

          {canBypassFallback ? (
            <button
              type="button"
              onClick={onUnlockFallback}
              className="clay-surface-pill inline-flex w-full cursor-pointer items-center justify-center rounded-2xl px-5 py-3.5 text-xs font-semibold sm:w-auto sm:text-sm"
              style={{ color: 'var(--ink-primary)' }}
            >
              Lanjut Tanpa Fullscreen
            </button>
          ) : null}
        </div>
      </div>
    </div>
  )
}
