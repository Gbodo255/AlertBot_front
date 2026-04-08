import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useTranslation } from "react-i18next"
import { useAuth } from "./AuthContext"
import { useCreateAlert } from "../hooks/useData"
import { Send, CheckCircle2, ChevronLeft, AlertCircle, Zap, Info, HelpCircle, ArrowRight } from "lucide-react"

type IncidentType = "Urgence" | "Information" | "Alerte" | "Autre"

export function IncidentForm() {
  const { t } = useTranslation()
  const { isAuthenticated } = useAuth()
  const { mutate: createAlert, isPending } = useCreateAlert()
  const navigate = useNavigate()
  const [isSuccess, setIsSuccess] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    type: "Urgence" as IncidentType,
    urgency: "Moyen" as "Faible" | "Moyen" | "Critique",
    description: ""
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!isAuthenticated) {
      navigate("/login", { state: { from: "/form" } })
      return
    }

    createAlert({
      reporter_name: formData.name,
      content: formData.description,
      type: formData.type,
      urgency_level: formData.urgency,
      channels: ["telegram"],
    }, {
      onSuccess: () => setIsSuccess(true)
    })
  }

  const goHome = () => {
    navigate(isAuthenticated ? "/dashboard" : "/")
  }

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4 transition-colors duration-300">
        <div className="max-w-md w-full bg-background border border-foreground/10 rounded-2xl p-8 text-center space-y-8 animate-fade-up shadow-[var(--shadow)]">
          <div className="size-20 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 className="size-10 text-emerald-500" />
          </div>
          <div className="space-y-3">
            <h2 className="text-3xl font-black text-foreground tracking-tighter uppercase">{t("form_page.success_title")}</h2>
            <p className="text-[14px] text-foreground/40 font-medium">{t("form_page.success_sub")}</p>
          </div>
          <button onClick={goHome} className="w-full py-4 bg-primary text-primary-foreground font-black rounded-xl hover:bg-primary/90 transition-all text-[11px] uppercase tracking-[0.2em] shadow-xl shadow-primary/10">
            {t("form_page.success_btn")}
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background py-10 sm:py-20 px-4 sm:px-6 lg:px-20 flex flex-col items-center relative overflow-hidden transition-colors duration-300">
      <div className="absolute inset-0 bg-grid opacity-100 pointer-events-none" />
      <div className="max-w-3xl w-full space-y-12 animate-fade-up relative z-10">
        <button onClick={goHome} className="flex items-center gap-2 text-[10px] font-black text-foreground/30 hover:text-foreground uppercase tracking-[0.2em] group">
          <ChevronLeft className="size-4" /> {t("form_page.back")}
        </button>

        <form onSubmit={handleSubmit} className="space-y-8 bg-background border border-foreground/10 rounded-2xl p-6 sm:p-12 relative shadow-[var(--shadow)]">
          <div className="space-y-3">
            <label className="text-[10px] font-black text-foreground/30 uppercase tracking-[0.25em]">{t("form_page.field_name")}</label>
            <input required type="text" placeholder={t("form_page.placeholder_name")} className="w-full bg-foreground/[0.02] border border-foreground/10 rounded-xl px-4 py-4 text-sm text-foreground focus:outline-none focus:border-primary/40 focus:ring-4 focus:ring-primary/5 transition-all font-bold outline-none" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
          </div>

          <div className="space-y-4">
            <label className="text-[10px] font-black text-foreground/30 uppercase tracking-[0.25em]">{t("form_page.field_type")}</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { id: "Urgence", key: "urgence", icon: Zap },
                { id: "Information", key: "information", icon: Info },
                { id: "Alerte", key: "alerte", icon: AlertCircle },
                { id: "Autre", key: "autre", icon: HelpCircle },
              ].map((item) => (
                <button key={item.id} type="button" onClick={() => setFormData({ ...formData, type: item.id as IncidentType })} className={`flex items-center gap-4 p-5 rounded-xl border transition-all text-xs font-black uppercase ${formData.type === item.id ? "bg-primary text-primary-foreground border-primary shadow-xl" : "bg-background border-foreground/10 text-foreground/40 hover:bg-foreground/[0.02]"}`}>
                  <item.icon className="size-5" /> {t(`demo.incident_types.${item.key}`)}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <label className="text-[10px] font-black text-foreground/30 uppercase tracking-[0.25em]">{t("form_page.field_urgency")}</label>
            <div className="flex gap-2 bg-foreground/[0.03] p-1.5 rounded-xl border border-foreground/10 shadow-[var(--shadow)]">
              {(["Faible", "Moyen", "Critique"] as const).map((l, i) => (
                <button key={l} type="button" onClick={() => setFormData({ ...formData, urgency: l })} className={`flex-1 py-3.5 rounded-lg text-[10px] font-black uppercase tracking-[0.2em] transition-all ${formData.urgency === l ? (i === 2 ? "bg-rose-500 text-white shadow-lg" : "bg-primary text-primary-foreground shadow-lg") : "text-foreground/20 hover:text-foreground/40"}`}>
                  {t(`demo.urgency_levels.${i}`)}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-[10px] font-black text-foreground/30 uppercase tracking-[0.25em]">{t("form_page.field_desc")}</label>
            <textarea required rows={4} placeholder={t("form_page.placeholder_desc")} className="w-full bg-foreground/[0.02] border border-foreground/10 rounded-xl px-4 py-4 text-sm text-foreground focus:outline-none focus:border-primary/40 focus:ring-4 focus:ring-primary/5 transition-all outline-none font-medium resize-none" value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} />
          </div>

          <button disabled={isPending} type="submit" className="group w-full py-5 bg-primary text-primary-foreground font-black text-xs uppercase tracking-[0.3em] rounded-xl flex items-center justify-center gap-3 transition-all hover:bg-primary/90 disabled:opacity-50 active:scale-95 shadow-xl shadow-primary/10">
            {isPending ? <span className="animate-spin size-5 border-3 border-primary-foreground/20 border-t-primary-foreground rounded-full" /> : <><Send className="size-4" /> {t("form_page.btn_submit")} <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" /></>}
          </button>
        </form>
      </div>
    </div>
  )
}
