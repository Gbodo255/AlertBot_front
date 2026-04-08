import { useState } from "react"
import { useNavigate, useLocation } from "react-router-dom"
import { useTranslation } from "react-i18next"
import { useAuth } from "./AuthContext"
import { Lock, Mail, Loader2, ArrowRight } from "lucide-react"

export function Login() {
  const { t } = useTranslation()
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")
    
    try {
      // Professional login call (simulated for now, but ready for backend token exchange)
      await login(email, password)
      const from = location.state?.from || "/dashboard"
      navigate(from, { replace: true })
    } catch (err) {
      setError(t("login.error"))
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-100 pointer-events-none" />
      <div className="max-w-md w-full space-y-8 animate-fade-up relative z-10">
        <button onClick={() => navigate("/")} className="absolute -top-16 left-0 text-[10px] font-black text-foreground/30 hover:text-foreground uppercase tracking-[0.25em] transition-colors flex items-center gap-2 group">
          <span className="transition-transform group-hover:-translate-x-1">←</span> {t("form_page.back")}
        </button>

        <div className="text-center space-y-3">
          <div className="size-14 rounded-2xl bg-primary flex items-center justify-center text-primary-foreground font-black text-2xl mx-auto shadow-2xl rotate-3">A</div>
          <h1 className="text-4xl font-black tracking-tighter text-foreground uppercase pt-2">{t("login.title")}</h1>
          <p className="text-foreground/40 font-medium text-sm max-w-[280px] mx-auto">{t("login.sub")}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 bg-background border border-foreground/10 p-8 sm:p-10 rounded-2xl shadow-[var(--shadow)] dark:shadow-none">
          <div className="space-y-5">
            <div className="space-y-2.5">
              <label className="text-[10px] font-black text-foreground/30 uppercase tracking-[0.2em] ml-1">{t("login.email")}</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 size-4 text-foreground/20 group-focus-within:text-foreground/50 transition-colors" />
                <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@company.com" className="w-full bg-foreground/[0.02] border border-foreground/10 rounded-xl pl-12 pr-4 py-4 text-sm font-bold focus:outline-none focus:border-primary/40 focus:ring-4 focus:ring-primary/5 transition-all outline-none" />
              </div>
            </div>
            <div className="space-y-2.5">
              <label className="text-[10px] font-black text-foreground/30 uppercase tracking-[0.2em] ml-1">{t("login.pass")}</label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 size-4 text-foreground/20 group-focus-within:text-foreground/50 transition-colors" />
                <input required type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className="w-full bg-foreground/[0.02] border border-foreground/10 rounded-xl pl-12 pr-4 py-4 text-sm font-bold focus:outline-none focus:border-primary/40 focus:ring-4 focus:ring-primary/5 transition-all outline-none" />
              </div>
            </div>
          </div>

          {error && <p className="text-[11px] font-black text-rose-500 text-center uppercase tracking-widest bg-rose-500/5 py-2 rounded-lg border border-rose-500/10">{error}</p>}

          <button disabled={isLoading} type="submit" className="w-full bg-primary text-primary-foreground font-black py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-primary/90 transition-all shadow-xl shadow-primary/20 uppercase text-xs tracking-[0.25em]">
            {isLoading ? <Loader2 className="size-5 animate-spin" /> : <>{t("login.btn")} <ArrowRight className="size-4 group-hover:translate-x-2 transition-transform" /></>}
          </button>
        </form>
      </div>
    </div>
  )
}
