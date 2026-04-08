import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { useTranslation } from "react-i18next"
import { useAuth } from "./AuthContext"
import { Globe, Menu, X, ChevronRight } from "lucide-react"

export function Navbar() {
  const { t, i18n } = useTranslation()
  const { isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const [scrolled, setScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const toggleLanguage = () => {
    const nextLang = i18n.language === "fr" ? "en" : "fr"
    i18n.changeLanguage(nextLang)
  }

  const navLinks = [
    { name: t("nav.problems"), href: "#problem" },
    { name: t("nav.solution"), href: "#solution" },
    { name: t("nav.workflow"), href: "#workflow" },
  ]

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 border-b
      ${scrolled 
        ? "bg-background/80 backdrop-blur-md border-white/5 py-3" 
        : "bg-transparent border-transparent py-5"}`}>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between">
        {/* Logo */}
        <div 
          onClick={() => navigate("/")} 
          className="flex items-center gap-2.5 cursor-pointer group"
        >
          <div className="size-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-black text-xs transition-transform group-hover:scale-110">
            A
          </div>
          <span className="text-sm font-black tracking-tighter uppercase text-foreground">AlertBot</span>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => {
                e.preventDefault()
                handleNavClick(link.href)
              }}
              className="text-[11px] font-black uppercase tracking-[0.2em] text-foreground/40 hover:text-foreground transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Desktop Controls */}
        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={toggleLanguage}
            className="p-2 hover:bg-white/5 rounded-full transition-colors text-foreground/40 hover:text-foreground"
          >
            <Globe className="size-4" />
          </button>
          
          <button
            onClick={() => navigate(isAuthenticated ? "/dashboard" : "/login")}
            className="px-6 py-2.5 bg-foreground text-background text-[11px] font-black uppercase tracking-[0.15em] rounded-full hover:bg-foreground/90 transition-all active:scale-95"
          >
            {isAuthenticated ? t("dashboard.nav_space") : t("login.btn")}
          </button>
        </div>

        {/* Mobile Toggle */}
        <div className="flex md:hidden items-center gap-3">
          <button
            onClick={toggleLanguage}
            className="p-2 rounded-full text-foreground/40"
          >
            <Globe className="size-4" />
          </button>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 rounded-xl bg-foreground/5 text-foreground"
          >
            {isMobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 top-[60px] bg-background z-40 md:hidden transition-transform duration-500 ease-out
        ${isMobileMenuOpen ? "translate-x-0" : "translate-x-full"}`}>
        
        <div className="flex flex-col p-8 space-y-10">
          <div className="space-y-6">
            <p className="text-[10px] font-black text-foreground/20 uppercase tracking-[0.3em]">Navigation</p>
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleNavClick(link.href)}
                className="w-full text-left text-3xl font-black flex items-center justify-between group"
              >
                {link.name}
                <ChevronRight className="size-6 text-primary opacity-0 group-hover:opacity-100 transition-all -translate-x-4 group-hover:translate-x-0" />
              </button>
            ))}
          </div>

          <div className="pt-10 border-t border-foreground/5 space-y-4">
            <button
              onClick={() => {
                setIsMobileMenuOpen(false)
                navigate(isAuthenticated ? "/dashboard" : "/login")
              }}
              className="w-full py-5 bg-primary text-primary-foreground text-sm font-black uppercase tracking-widest rounded-2xl flex items-center justify-center gap-2"
            >
              {isAuthenticated ? t("dashboard.nav_space") : t("login.btn")}
              <ChevronRight className="size-4" />
            </button>
          </div>

          <div className="text-center">
             <p className="text-[10px] font-black text-foreground/10 uppercase tracking-widest">
               alertbot.app v1.0.4
             </p>
          </div>
        </div>
      </div>
    </nav>
  )
}
