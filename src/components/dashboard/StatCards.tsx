import { motion } from "framer-motion"
import type { LucideIcon } from "lucide-react"

interface StatCardProps {
  label: string;
  value: string;
  icon: LucideIcon;
  color: string;
  bg: string;
}

export function StatCards({ stats }: { stats: StatCardProps[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((s, i) => (
        <motion.div 
          key={i} 
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="bg-background border border-foreground/5 rounded-xl p-4 flex items-center gap-4 hover:bg-foreground/[0.02] transition-colors group shadow-sm dark:shadow-none shadow-black/[0.03]"
        >
          <div className={`p-2.5 rounded-lg ${s.bg} ${s.color}`}>
            <s.icon className="size-4" />
          </div>
          <div>
            <h4 className="text-[9px] font-black text-foreground/25 uppercase tracking-wider">{s.label}</h4>
            <p className="text-base font-black tracking-tight">{s.value}</p>
          </div>
        </motion.div>
      ))}
    </div>
  )
}
