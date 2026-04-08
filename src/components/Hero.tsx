import { useNavigate } from "react-router-dom"
import { useTranslation } from "react-i18next"
import { LayoutDashboard, ArrowRight } from "lucide-react"
import { motion } from "framer-motion"

export function Hero() {
  const navigate = useNavigate()
  const { t } = useTranslation()

  const FADE_UP_VARIANTS = {
    hidden: { opacity: 0, y: 30 },
    show: { 
      opacity: 1, 
      y: 0, 
      transition: { type: "spring", stiffness: 40, damping: 14 } as any
    },
  } as const

  const STAGGER_CONTAINER = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  } as const

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center overflow-hidden px-4 sm:px-6 lg:px-20 transition-colors duration-300 pt-20">
      {/* Grid background */}
      <div className="absolute inset-0 bg-grid opacity-100 pointer-events-none" />

      {/* Radial glow — center */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2, repeat: Infinity, repeatType: "mirror" }}
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[500px] lg:w-[700px] h-[200px] sm:h-[400px]
                      bg-primary/10 blur-[120px] rounded-full pointer-events-none opacity-50 dark:opacity-80" 
      />

      {/* Content */}
      <motion.div 
        variants={STAGGER_CONTAINER}
        initial="hidden"
        animate="show"
        className="relative z-10 max-w-5xl flex flex-col items-center gap-6 sm:gap-8 pt-10"
      >
        
        {/* Dashboard link button */}
        <motion.button 
          variants={FADE_UP_VARIANTS}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate("/dashboard")}
          className="flex items-center gap-2 text-foreground/40 hover:text-foreground transition-all duration-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.2em] border border-foreground/5 bg-foreground/[0.03] px-4 py-2 rounded-full group shadow-[var(--shadow)]"
        >
          <LayoutDashboard className="size-3.5 transition-transform group-hover:scale-110" />
          {t("dashboard.nav_space")}
          <ArrowRight className="size-3 opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />
        </motion.button>

        {/* Main headline */}
        <motion.h1 
          variants={FADE_UP_VARIANTS}
          className="text-4xl sm:text-6xl lg:text-7xl xl:text-8xl font-black tracking-tighter leading-[0.95] text-gradient uppercase"
        >
          {t("hero.headline")}
        </motion.h1>

        {/* Subtext */}
        <motion.p 
          variants={FADE_UP_VARIANTS}
          className="max-w-xl text-sm sm:text-lg lg:text-xl text-foreground/50 font-medium leading-relaxed"
        >
          {t("hero.subtext")}
        </motion.p>

        {/* CTAs */}
        <motion.div 
          variants={FADE_UP_VARIANTS}
          className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto px-4 sm:px-0"
        >
          <button 
            onClick={() => navigate("/form")}
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-primary text-primary-foreground font-black text-[10px] sm:text-xs uppercase tracking-[0.2em] px-8 py-4 rounded-xl
                             hover:bg-primary/90 hover:scale-[1.02] active:scale-95 transition-all duration-150 shadow-xl shadow-primary/10"
          >
            {t("hero.cta_report")}
            <ArrowRight className="size-3.5" />
          </button>
          <a
            href="#workflow"
            className="w-full sm:w-auto flex items-center justify-center gap-2 border border-foreground/10 bg-foreground/5 backdrop-blur-sm text-foreground font-black text-[10px] sm:text-xs uppercase tracking-[0.2em] px-8 py-4 rounded-xl
                             hover:bg-foreground/10 hover:border-foreground/20 transition-all duration-150 shadow-[var(--shadow)]"
          >
            {t("hero.cta_demo")}
          </a>
        </motion.div>

        {/* Stats row */}
        <motion.div 
          variants={FADE_UP_VARIANTS}
          className="flex flex-wrap items-center justify-center gap-6 sm:gap-12 pt-6"
        >
          {[
            { value: "< 3s", label: t("hero.stat_time") },
            { value: "100%", label: t("hero.stat_delivery") },
            { value: "0", label: t("hero.stat_middlemen") },
          ].map((s) => (
            <div key={s.label} className="text-center group">
              <p className="text-2xl sm:text-3xl font-black text-foreground group-hover:scale-110 transition-transform duration-300">{s.value}</p>
              <p className="text-[9px] sm:text-[10px] text-foreground/40 font-black uppercase tracking-widest">{s.label}</p>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Product mockup Peak (Animated with Scroll linked effect) */}
      <motion.div 
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, type: "spring", stiffness: 20, damping: 10 }}
        className="mt-16 sm:mt-24 w-full max-w-5xl px-4 relative z-20"
      >
        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10 pointer-events-none" />
          <motion.div 
            whileHover={{ y: -10 }}
            className="border border-foreground/10 rounded-t-2xl overflow-hidden shadow-2xl bg-background/40 backdrop-blur-md transition-all duration-700"
          >
            <div className="flex items-center gap-1.5 px-4 py-3 border-b border-foreground/5 bg-foreground/[0.02]">
              <div className="size-2 rounded-full bg-rose-500/30" />
              <div className="size-2 rounded-full bg-amber-500/30" />
              <div className="size-2 rounded-full bg-emerald-500/30" />
              <div className="ml-4 flex-1 bg-foreground/5 rounded px-3 py-1 text-[9px] text-foreground/20 font-mono tracking-tighter truncate">
                alertbot.app/dashboard/overview
              </div>
            </div>
            <div className="p-4 sm:p-6 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
              {[
                { label: t("demo.name_label"), value: t("demo.name_val") },
                { label: t("demo.type_label"), value: t("demo.type_val") },
                { label: t("demo.urgency_label"), value: "🔴 " + t("demo.urgency_levels.2") },
                { label: t("demo.tg_bot"), value: "Prod #alerts" },
              ].map((f, i) => (
                <motion.div 
                  key={f.label} 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.2 + (i * 0.1) }}
                  className="bg-foreground/[0.02] rounded-xl p-3 border border-foreground/5 hover:bg-foreground/[0.04] transition-colors shadow-sm"
                >
                  <p className="text-[9px] text-foreground/30 font-black uppercase tracking-widest mb-1">{f.label}</p>
                  <p className="text-xs sm:text-sm text-foreground font-black tracking-tight">{f.value}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
