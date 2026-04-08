import { useState, useEffect } from "react"
import { Moon, Globe } from "lucide-react"
import { MdOutlineWbSunny } from "react-icons/md"
import { useTranslation } from "react-i18next"

export function ThemeToggle() {
  const [theme, setTheme] = useState<"dark" | "light">(
    () => (localStorage.getItem("theme") as "dark" | "light") || "dark"
  )

  useEffect(() => {
    const root = window.document.documentElement
    if (theme === "light") {
      root.classList.add("light")
    } else {
      root.classList.remove("light")
    }
    localStorage.setItem("theme", theme)
  }, [theme])

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="p-2 rounded-xl border border-foreground/10 bg-foreground/5 hover:bg-foreground/10 transition-all duration-200 group relative"
      aria-label="Toggle Theme"
    >
      <div className="relative size-4 lg:size-5 overflow-hidden flex items-center justify-center">
        <MdOutlineWbSunny className={`absolute transition-all duration-500 text-amber-400 size-4 lg:size-5 ${theme === "light" ? "scale-100 opacity-100" : "scale-0 opacity-0 -rotate-90"}`} />
        <Moon className={`absolute transition-all duration-500 text-blue-400 size-4 lg:size-5 ${theme === "dark" ? "scale-100 opacity-100" : "scale-0 opacity-0 rotate-90"}`} />
      </div>
    </button>
  )
}

export function LanguageToggle() {
  const { i18n } = useTranslation()
  const isEn = i18n.language.startsWith('en')

  return (
    <button
      onClick={() => i18n.changeLanguage(isEn ? "fr" : "en")}
      className="flex items-center gap-2 p-2 px-3 rounded-xl border border-foreground/10 bg-foreground/5 hover:bg-foreground/10 transition-all duration-200 group"
    >
      <Globe className="size-4 lg:size-5 text-foreground/50 group-hover:text-foreground transition-colors" />
      <span className="text-[10px] lg:text-[11px] font-extrabold uppercase text-foreground/70 group-hover:text-foreground tabular-nums">
        {isEn ? "FR" : "EN"}
      </span>
    </button>
  )
}

export function ControlsGroup() {
  return (
    <div className="flex items-center gap-2">
      <LanguageToggle />
      <ThemeToggle />
    </div>
  )
}
