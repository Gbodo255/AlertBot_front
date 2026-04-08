import { motion } from "framer-motion"
import { Settings } from "lucide-react"
import type { TeamMember } from "../../types"
import { useTranslation } from "react-i18next"

interface TeamListProps {
  members: TeamMember[];
  isLoading: boolean;
}

export function TeamList({ members, isLoading }: TeamListProps) {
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

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6 max-w-5xl"
    >
      <div className="space-y-1">
         <h1 className="text-xl font-black text-foreground tracking-tight">{t("dashboard.team_view.title")}</h1>
         <p className="text-foreground/40 font-medium text-xs">{t("dashboard.team_view.subtitle")}</p>
      </div>

      <div className="bg-background border border-foreground/5 rounded-xl overflow-hidden shadow-[var(--shadow)] dark:shadow-none">
        <div className="overflow-x-auto">
            <table className="w-full text-left min-w-[600px]">
            <thead>
                <tr className="bg-foreground/[0.01]">
                <th className="px-6 py-2.5 text-[9px] font-black text-foreground/20 uppercase tracking-[0.1em]">{t("dashboard.table.reporter")}</th>
                <th className="px-6 py-2.5 text-[9px] font-black text-foreground/20 uppercase tracking-[0.1em]">{t("dashboard.team_view.role")}</th>
                <th className="px-6 py-2.5 text-[9px] font-black text-foreground/20 uppercase tracking-[0.1em]">{t("dashboard.team_view.status")}</th>
                <th className="px-6 py-2.5 text-[9px] font-black text-foreground/20 uppercase tracking-[0.1em]"></th>
                </tr>
            </thead>
            <tbody className="divide-y divide-foreground/5">
                {members?.map((member, i) => (
                <motion.tr 
                  key={member.email} 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.1 }}
                  className="group hover:bg-foreground/[0.01] transition-colors"
                >
                    <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                        <div className="size-9 rounded-full bg-primary/10 border border-primary/5 flex items-center justify-center text-[11px] font-black text-primary transition-transform group-hover:scale-110">
                        {member.avatar}
                        </div>
                        <div className="flex flex-col">
                        <p className="text-[13px] font-black text-foreground/80">{member.name}</p>
                        <p className="text-[10px] font-black text-foreground/20">{member.email}</p>
                        </div>
                    </div>
                    </td>
                    <td className="px-6 py-4">
                       <div className="flex items-center gap-1.5 bg-foreground/5 w-fit px-2 py-0.5 rounded-lg border border-foreground/5">
                         <span className="text-[10px] font-black text-foreground/60 uppercase tracking-tight">{t(`dashboard.team_view.${member.role}`)}</span>
                       </div>
                    </td>
                    <td className="px-6 py-4">
                       <div className="flex items-center gap-2">
                         <div className={`size-1.5 rounded-full ${member.status === "online" ? "bg-emerald-500 shadow-[0_0_8px_theme(colors.emerald.500)]" : "bg-foreground/10"}`} />
                         <span className="text-[10px] font-black uppercase text-foreground/30">{t(`dashboard.team_view.${member.status}`)}</span>
                       </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                       <button className="p-2 opacity-100 lg:opacity-0 group-hover:opacity-100 hover:bg-foreground/5 rounded-md transition-all">
                          <Settings className="size-4 text-foreground/20 hover:text-foreground" />
                       </button>
                    </td>
                </motion.tr>
                ))}
            </tbody>
            </table>
        </div>
      </div>
    </motion.div>
  )
}
