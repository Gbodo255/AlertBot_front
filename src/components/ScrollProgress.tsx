import { useEffect, useState } from "react"

export function ScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      setProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0)
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <>
      {/* Vertical line track (fixed left side) */}
      <div className="fixed left-5 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col items-center gap-1">
        {/* Track */}
        <div className="relative w-0.5 h-48 bg-border rounded-full overflow-hidden">
          {/* Fill */}
          <div
            className="absolute top-0 left-0 w-full bg-primary rounded-full transition-all duration-100 ease-linear"
            style={{ height: `${progress}%` }}
          />
        </div>
        {/* Percentage label */}
        <span className="text-[10px] font-bold text-muted-foreground/60 mt-1 tabular-nums">
          {Math.round(progress)}%
        </span>
      </div>

      {/* Horizontal bar at top (mobile + desktop) */}
      <div className="fixed top-0 left-0 w-full h-0.5 z-[60] bg-border/50">
        <div
          className="h-full bg-primary transition-all duration-100 ease-linear"
          style={{ width: `${progress}%` }}
        />
      </div>
    </>
  )
}
