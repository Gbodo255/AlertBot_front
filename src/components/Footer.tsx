import { useTranslation } from "react-i18next"

export function Footer() {
  const { t } = useTranslation()

  return (
    <footer className="relative py-14 px-6 lg:px-10 overflow-hidden bg-background transition-colors duration-300">
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-primary/[0.03] blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-6xl mx-auto flex flex-col items-center text-center space-y-8">
        {/* Large Final CTA */}
        <div className="space-y-4 max-w-2xl animate-fade-up">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-foreground tracking-tight leading-tight uppercase">
            {t("footer.cta_title")}
          </h2>
          <p className="text-foreground/40 font-medium text-sm sm:text-base leading-relaxed max-w-lg mx-auto">
            {t("footer.cta_sub")}
          </p>
          <div className="pt-4">
            <button className="bg-primary text-primary-foreground font-black px-10 py-3.5 rounded-xl hover:bg-primary/90 hover:scale-[1.02] transition-all duration-150 shadow-xl shadow-primary/5 uppercase text-[10px] tracking-widest">
              {t("footer.cta_btn")}
            </button>
          </div>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-foreground/5" />

        {/* Bottom Bar */}
        <div className="w-full flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Logo & Copyright */}
          <div className="flex flex-col items-center md:items-start gap-3">
            <div className="flex items-center gap-2.5">
              <div className="size-5 rounded bg-primary flex items-center justify-center text-primary-foreground font-black text-[9px]">A</div>
              <span className="text-xs font-black tracking-tight text-foreground uppercase">AlertBot</span>
            </div>
            <p className="text-[10px] text-foreground/20 font-bold uppercase tracking-widest">{t("footer.copy")}</p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-6">
             {(t("footer.links", { returnObjects: true }) as string[]).map((link) => (
                <a key={link} href="#" className="text-[10px] font-black text-foreground/20 hover:text-foreground transition-all uppercase tracking-widest">
                  {link}
                </a>
             ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
