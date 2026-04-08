import { useTranslation } from "react-i18next"
import { AlertCircle, Zap, ShieldCheck } from "lucide-react"

export function ProblemSolution() {
  const { t } = useTranslation()

  const problems = [
    { icon: AlertCircle, color: "text-rose-500", bg: "bg-rose-500/10" },
    { icon: ShieldCheck, color: "text-amber-500", bg: "bg-amber-500/10" },
    { icon: Zap, color: "text-emerald-500", bg: "bg-emerald-500/10" }
  ]

  return (
    <section id="problem" className="relative py-20 sm:py-32 px-6 lg:px-20 transition-colors duration-300">
      <div className="max-w-7xl mx-auto space-y-16 sm:space-y-24">
        
        {/* Section Header */}
        <div className="max-w-3xl space-y-4">
          <h2 className="text-[10px] sm:text-[12px] font-black tracking-[0.3em] text-primary uppercase opacity-60">
            {t("problem.sub").toUpperCase()}
          </h2>
          <h3 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1] text-foreground lowercase first-letter:uppercase">
            {t("problem.title")}
          </h3>
        </div>

        {/* Problem Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {(t("problem.list", { returnObjects: true }) as any[]).map((p, i) => (
            <div 
              key={i} 
              className="group p-8 sm:p-10 rounded-2xl border border-foreground/5 bg-foreground/[0.02] hover:bg-foreground/[0.04] transition-all duration-300 shadow-[var(--shadow)]"
            >
              <div className={`size-12 rounded-xl mb-6 flex items-center justify-center ${problems[i].bg} ${problems[i].color} transition-transform group-hover:scale-110 shadow-lg shadow-black/5`}>
                {i === 0 && <AlertCircle className="size-6" />}
                {i === 1 && <ShieldCheck className="size-6" />}
                {i === 2 && <Zap className="size-6" />}
              </div>
              <h4 className="text-xl font-black text-foreground mb-3">{p.title}</h4>
              <p className="text-sm sm:text-base text-foreground/40 font-medium leading-relaxed">
                {p.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Solution Feature Bar */}
        <div className="pt-10 border-t border-foreground/10">
          <div className="flex flex-wrap items-center justify-center sm:justify-between gap-8">
            {(t("solution.features", { returnObjects: true }) as string[]).map((f) => (
              <div key={f} className="flex items-center gap-3">
                <div className="size-2 rounded-full bg-primary" />
                <span className="text-[10px] sm:text-xs font-black uppercase tracking-widest text-foreground/30">{f}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
