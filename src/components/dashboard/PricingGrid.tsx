import { motion } from "framer-motion"
import { Check } from "lucide-react"
import type { PricingPlan } from "../../types"
import { useTranslation } from "react-i18next"

interface PricingGridProps {
  plans: PricingPlan[];
}

export function PricingGrid({ plans }: PricingGridProps) {
  const { t } = useTranslation()

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8 max-w-5xl mx-auto"
    >
      <div className="text-center space-y-1">
        <h1 className="text-2xl font-black tracking-tight">{t("dashboard.pricing_view.title")}</h1>
        <p className="text-foreground/40 font-medium text-xs max-w-xs mx-auto">{t("dashboard.pricing_view.subtitle")}</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 pt-4">
        {plans.map((plan) => (
          <motion.div 
            key={plan.id} 
            whileHover={{ y: -10 }}
            className={`relative p-8 rounded-2xl border transition-all duration-500
            ${plan.isPopular ? "bg-primary/[0.03] border-primary/20 scale-100 lg:scale-105 shadow-2xl shadow-primary/10" : "bg-background border-foreground/5 hover:border-foreground/10 shadow-[var(--shadow)]"}`}>
            
            {plan.isPopular && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-[8px] font-black px-3 py-1 rounded-full uppercase tracking-widest">
                Most Popular
              </div>
            )}

            <div className="space-y-8 text-center sm:text-left">
              <div className="space-y-2">
                <h3 className="text-xl font-black uppercase">{plan.name}</h3>
                <div className="flex items-baseline justify-center sm:justify-start gap-1">
                  <span className="text-4xl font-black">${plan.price}</span>
                  <span className="text-[11px] font-black text-foreground/25">/mo</span>
                </div>
              </div>

              <div className="space-y-3">
                {plan.features.map((f) => (
                  <div key={f} className="flex items-center gap-3">
                     <div className="size-4.5 rounded-full bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20">
                       <Check className="size-2.5 text-emerald-500" />
                     </div>
                     <span className="text-[12px] font-bold text-foreground/60">{f}</span>
                  </div>
                ))}
              </div>

              <button className={`w-full py-4 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all
                ${plan.isCurrent ? "bg-foreground/5 text-foreground/40 cursor-default" : 
                  plan.isPopular ? "bg-primary text-primary-foreground hover:scale-[1.02] shadow-xl shadow-primary/20" : "bg-foreground/[0.03] hover:bg-foreground/5"}`}>
                {plan.isCurrent ? t("dashboard.pricing_view.current") : t("dashboard.pricing_view.upgrade")}
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
