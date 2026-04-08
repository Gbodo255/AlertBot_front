import { motion } from "framer-motion"
import { Eye } from "lucide-react"
import type { Alert } from "../../types"
import { useTranslation } from "react-i18next"

interface AlertHistoryProps {
  alerts: Alert[];
  onSelect: (alert: Alert) => void;
  isLoading: boolean;
}

export function AlertHistory({ alerts, onSelect, isLoading }: AlertHistoryProps) {
  const { t } = useTranslation()

  if (isLoading) {
    return (
      <div className="space-y-4 animate-pulse">
        {[1, 2, 3].map(i => (
          <div key={i} className="h-16 bg-foreground/5 rounded-xl border border-foreground/5 mx-1" />
        ))}
      </div>
    )
  }

  const getUrgencyStyles = (urgency: string) => {
    switch (urgency) {
      case "Critique":
        return "bg-rose-500/10 text-rose-500 border-rose-500/20";
      case "Moyen":
        return "bg-amber-500/10 text-amber-500 border-amber-500/20";
      case "Alerte":
        return "bg-primary/10 text-primary border-primary/20";
      default:
        return "bg-foreground/5 text-foreground/40 border-foreground/10";
    }
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-background border border-foreground/5 rounded-xl overflow-hidden shadow-[var(--shadow)] dark:shadow-none transition-colors duration-300"
    >
      <div className="px-6 py-3 border-b border-foreground/5 bg-foreground/[0.01]">
        <p className="text-[10px] font-black text-foreground/30 uppercase tracking-widest">Activité Récente</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left min-w-[600px]">
          <thead>
            <tr className="bg-foreground/[0.01]">
              <th className="px-6 py-2.5 text-[9px] font-black text-foreground/20 uppercase tracking-[0.1em]">{t("dashboard.table.reporter")}</th>
              <th className="px-6 py-2.5 text-[9px] font-black text-foreground/20 uppercase tracking-[0.1em]">{t("dashboard.table.type")}</th>
              <th className="px-6 py-2.5 text-[9px] font-black text-foreground/20 uppercase tracking-[0.1em]">Priorité</th>
              <th className="px-6 py-2.5 text-[9px] font-black text-foreground/20 uppercase tracking-[0.1em]">{t("dashboard.table.date")}</th>
              <th className="px-6 py-2.5 text-[9px] font-black text-foreground/20 uppercase tracking-[0.1em]"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-foreground/5">
            {alerts?.map((alert, i) => (
              <motion.tr 
                key={alert.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="group hover:bg-foreground/[0.01] transition-colors"
              >
                <td className="px-6 py-3">
                  <div className="flex items-center gap-3">
                    <div className="size-8 rounded-full bg-foreground/5 border border-foreground/5 flex items-center justify-center text-[10px] font-black text-foreground/40 transition-transform group-hover:scale-110">
                      {alert.avatar}
                    </div>
                    <div className="flex flex-col">
                      <p className="text-[12px] font-black text-foreground/80">{alert.reporter}</p>
                      <p className="text-[9px] font-black text-foreground/20">{alert.id}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-3">
                  <span className="text-[11px] font-bold text-foreground/50">{alert.type}</span>
                </td>
                <td className="px-6 py-3">
                   <span className={`px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider border ${getUrgencyStyles(alert.urgency)}`}>
                      {alert.urgency}
                   </span>
                </td>
                <td className="px-6 py-3 text-[10px] font-black text-foreground/20">
                  {alert.date.split(' ')[0]}
                </td>
                <td className="px-6 py-3 text-right">
                  <button 
                    onClick={() => onSelect(alert)}
                    className="p-2 opacity-100 lg:opacity-0 group-hover:opacity-100 hover:bg-foreground/5 rounded-md text-foreground/30 hover:text-foreground transition-all"
                  >
                    <Eye className="size-4" />
                  </button>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  )
}
