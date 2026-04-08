import { useTranslation } from "react-i18next"
import { CheckCircle2, ChevronRight, Zap } from "lucide-react"

export function Workflow() {
  const { t } = useTranslation()

  return (
    <section id="workflow" className="relative py-20 sm:py-32 px-6 lg:px-20 transition-colors duration-300">
      <div className="max-w-7xl mx-auto space-y-16 sm:gap-20">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
           <div className="space-y-4 max-w-2xl">
             <h2 className="text-[10px] sm:text-[12px] font-black tracking-[0.3em] text-primary uppercase opacity-60">
               {t("workflow.sub").toUpperCase()}
             </h2>
             <h3 className="text-4xl sm:text-5xl lg:text-7xl font-black tracking-tighter leading-none text-foreground uppercase">
               {t("workflow.title")}
             </h3>
           </div>
           <div className="flex items-center gap-3 bg-primary/5 px-6 py-4 rounded-2xl border border-primary/10 shadow-[var(--shadow)]">
              <Zap className="size-5 text-primary" />
              <span className="text-xs font-black uppercase tracking-widest">{t("workflow.demo_label")}</span>
           </div>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 sm:gap-16 relative">
          {/* Connecting line (Desktop only) */}
          <div className="absolute top-1/2 left-0 w-full h-[1px] bg-foreground/5 hidden md:block -translate-y-1/2 -z-10" />

          {(t("workflow.steps", { returnObjects: true }) as any[]).map((step, i) => (
            <div key={i} className="relative group space-y-8">
              {/* Step number disc */}
              <div className="size-16 sm:size-20 bg-background border-2 border-foreground/5 rounded-full flex items-center justify-center text-4xl sm:text-5xl font-black text-foreground/5 transition-all group-hover:border-primary/20 group-hover:text-primary/10 shadow-[var(--shadow)]">
                 {i + 1}
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                   <CheckCircle2 className="size-4 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                   <h4 className="text-[10px] sm:text-[11px] font-black text-primary uppercase tracking-[0.3em]">{step.label}</h4>
                </div>
                <h5 className="text-xl sm:text-2xl font-black text-foreground group-hover:translate-x-2 transition-transform duration-300">{step.title}</h5>
                <p className="text-sm sm:text-base text-foreground/40 font-medium leading-relaxed">
                  {step.desc}
                </p>
              </div>

              {/* Mobile Arrows */}
              {i < 2 && (
                <div className="md:hidden flex justify-center py-4">
                  <ChevronRight className="size-8 text-foreground/5 rotate-90" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
