"use client"

type GoogleFcWindow = Window & {
  googlefc?: {
    callbackQueue?: Array<() => void>
    showRevocationMessage?: () => void
  }
}

export function CookieSettingsLink({ enabled }: { enabled: boolean }) {
  if (!enabled) return null

  function handleOpenCookieSettings() {
    const fc = (window as GoogleFcWindow).googlefc
    if (fc?.showRevocationMessage) {
      fc.showRevocationMessage()
      return
    }
    if (Array.isArray(fc?.callbackQueue)) {
      fc.callbackQueue.push(() => {
        const readyFc = (window as GoogleFcWindow).googlefc
        if (readyFc?.showRevocationMessage) {
          readyFc.showRevocationMessage()
        } else {
          window.location.assign("/privacy#advertising-adsense")
        }
      })
      return
    }
    window.location.assign("/privacy#advertising-adsense")
  }

  return (
    <>
      <span className="text-slate-700" aria-hidden="true">
        ·
      </span>
      <button
        type="button"
        onClick={handleOpenCookieSettings}
        className="cursor-pointer border-0 bg-transparent p-0 text-inherit transition-colors hover:text-slate-300"
        title="Manage EEA/UK/Switzerland advertising and analytics cookie preferences"
      >
        Cookie settings
      </button>
    </>
  )
}
