import { motion } from "framer-motion"
import { X, Info } from "lucide-react"
import type { Alert } from "../../types"

interface AlertModalProps {
  alert: Alert | null;
  onClose: (val: null) => void;
}

export function AlertModal({ alert, onClose }: AlertModalProps) {
  if (!alert) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 shadow-2xl">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-background/80 backdrop-blur-md" 
        onClick={() => onClose(null)} 
      />
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="relative w-full max-w-lg bg-background border border-foreground/10 rounded-2xl shadow-[var(--shadow)] overflow-hidden"
      >
         <div className="px-6 py-4 border-b border-foreground/10 flex items-center justify-between bg-foreground/[0.01]">
            <div className="flex items-center gap-2.5">
              <div className="size-8 rounded-lg bg-primary/10 flex items-center justify-center border border-primary/10">
                <Info className="size-4 text-primary" />
              </div>
              <h3 className="text-xs font-black uppercase tracking-widest text-foreground/80">Détails de l'alerte</h3>
            </div>
            <button onClick={() => onClose(null)} className="p-2 hover:bg-foreground/5 rounded-full transition-colors opacity-40 hover:opacity-100">
              <X className="size-4 text-foreground" />
            </button>
         </div>
         <div className="p-6 space-y-6 overflow-y-auto max-h-[70vh]">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
               <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-foreground/[0.02] p-4 rounded-xl border border-foreground/5">
                 <p className="text-[9px] font-black text-foreground/20 uppercase tracking-widest mb-1.5">Reporter</p>
                 <p className="text-sm font-black">{alert.reporter}</p>
               </motion.div>
               <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="bg-foreground/[0.02] p-4 rounded-xl border border-foreground/5">
                 <p className="text-[9px] font-black text-foreground/20 uppercase tracking-widest mb-1.5">ID Alerte</p>
                 <p className="text-sm font-black text-primary tabular-nums">{alert.id}</p>
               </motion.div>
               <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-foreground/[0.02] p-4 rounded-xl border border-foreground/5">
                 <p className="text-[9px] font-black text-foreground/20 uppercase tracking-widest mb-1.5">Type de problème</p>
                 <p className="text-sm font-black">{alert.type}</p>
               </motion.div>
               <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="bg-foreground/[0.02] p-4 rounded-xl border border-foreground/5">
                 <p className="text-[9px] font-black text-foreground/20 uppercase tracking-widest mb-1.5">Priorité</p>
                 <div className="mt-1">
                    <span className={`px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border shadow-sm
                      ${alert.urgency === 'Critique' ? 'bg-rose-500/10 text-rose-500 border-rose-500/20' : 
                        alert.urgency === 'Moyen' ? 'bg-amber-500/10 text-amber-500 border-amber-500/20' : 
                        'bg-foreground/5 text-foreground/40 border-foreground/10'}
                    `}>
                        {alert.urgency}
                    </span>
                 </div>
               </motion.div>
            </div>
            
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="pt-6 border-t border-foreground/5">
               <p className="text-[9px] font-black text-foreground/20 uppercase tracking-widest mb-3">Contexte de l'incident</p>
               <p className="text-[13px] font-medium text-foreground/70 leading-relaxed bg-foreground/[0.01] p-5 rounded-xl border border-foreground/5">
                  {alert.details}
               </p>
            </motion.div>
         </div>
         <div className="px-6 py-4 bg-foreground/[0.01] border-t border-foreground/5 flex justify-end">
            <button 
              onClick={() => onClose(null)}
              className="w-full sm:w-auto px-8 py-2.5 bg-foreground text-background hover:bg-foreground/90 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all active:scale-95 shadow-lg"
            >
              Fermer
            </button>
         </div>
      </motion.div>
    </div>
  )
}
