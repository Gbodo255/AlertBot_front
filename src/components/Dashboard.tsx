import { useState } from "react"
import { useTranslation } from "react-i18next"
import { useNavigate } from "react-router-dom"
import { useAuth } from "./AuthContext"
import { useAlerts, useTeam } from "../hooks/useData"
import { motion, AnimatePresence } from "framer-motion"
import { 
  LayoutDashboard, 
  BarChart3, 
  AlertTriangle, 
  Clock,
  Search,
  Plus,
  Users,
  DollarSign,
  Layers,
  LogOut,
  Menu,
  X
} from "lucide-react"

// Modular Components
import { ControlsGroup } from "./Controls"
import { AlertHistory } from "./dashboard/AlertHistory"
import { TeamList } from "./dashboard/TeamList"
import { PricingGrid } from "./dashboard/PricingGrid"
import { StatCards } from "./dashboard/StatCards"
import { AlertModal } from "./dashboard/AlertModal"
import type { Alert } from "../types"

export function Dashboard() {
  const { t } = useTranslation()
  const { logout } = useAuth()
  const navigate = useNavigate()
  
  // States
  const [activeTab, setActiveTab] = useState<string>("dashboard")
  const [selectedAlert, setSelectedAlert] = useState<Alert | null>(null)
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  // Data Fetching (Scalable & Professional)
  const { data: alerts, isLoading: isLoadingAlerts } = useAlerts()
  const { data: teamMembers, isLoading: isLoadingTeam } = useTeam()

  const sidebarLinks = [
    { id: "dashboard", label: t("dashboard.sidebar.dashboard"), icon: LayoutDashboard },
    { id: "team", label: t("dashboard.sidebar.team"), icon: Users },
    { id: "pricing", label: t("dashboard.sidebar.pricing"), icon: DollarSign },
    { id: "integrations", label: t("dashboard.sidebar.integrations"), icon: Layers },
    { id: "logout", label: t("dashboard.logout"), icon: LogOut, bottom: true },
  ]

  const stats = [
    { label: t("dashboard.stats.total"), value: alerts?.length.toString() || "0", icon: BarChart3, color: "text-foreground", bg: "bg-foreground/[0.03]" },
    { label: t("dashboard.sidebar.team"), value: teamMembers?.length.toString() || "0", icon: Users, color: "text-foreground", bg: "bg-foreground/[0.03]" },
    { label: t("dashboard.stats.urgent"), value: "12", icon: AlertTriangle, color: "text-rose-500", bg: "bg-rose-500/10" },
    { label: t("dashboard.stats.avg_time"), value: "0.8s", icon: Clock, color: "text-emerald-500", bg: "bg-emerald-500/10" },
  ]

  const pricingPlans = [
    { id: "starter", name: t("dashboard.pricing_view.starter"), price: "0", features: t("dashboard.pricing_view.features", { returnObjects: true }) as string[], isCurrent: true },
    { id: "pro", name: t("dashboard.pricing_view.pro"), price: "24", features: t("dashboard.pricing_view.features", { returnObjects: true }) as string[], isPopular: true },
    { id: "ent", name: t("dashboard.pricing_view.ent"), price: "89", features: t("dashboard.pricing_view.features", { returnObjects: true }) as string[] },
  ]

  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden transition-colors duration-300 font-sans">
      
      {/* Sidebar Mobile Overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-background/80 backdrop-blur-sm z-[60] lg:hidden"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-[70] w-64 border-r border-foreground/5 flex flex-col bg-background lg:static lg:bg-transparent lg:z-0 transition-transform duration-300
        ${isSidebarOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full lg:translate-x-0"}
      `}>
        <div className="p-5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <motion.div whileHover={{ rotate: 15 }} className="size-5 rounded bg-primary flex items-center justify-center text-primary-foreground font-black text-[9px]">A</motion.div>
            <span className="text-xs font-black tracking-tight text-foreground uppercase">AlertBot</span>
          </div>
          <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden p-1.5 opacity-40 hover:opacity-100"><X className="size-4" /></button>
        </div>

        <nav className="flex-1 px-3 py-2 space-y-0.5 overflow-y-auto">
          {sidebarLinks.filter(l => !l.bottom).map((item) => (
            <div key={item.id} className="relative">
              <button 
                onClick={() => { setActiveTab(item.id); setIsSidebarOpen(false); }}
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-[12px] font-bold transition-all group relative z-10
                ${activeTab === item.id ? "text-foreground" : "text-foreground/40 hover:text-foreground hover:bg-foreground/[0.03]"}`}>
                <item.icon className={`size-3.5 ${activeTab === item.id ? "text-foreground" : "text-foreground/30 group-hover:text-foreground"}`} />
                {item.label}
              </button>
              {activeTab === item.id && (
                <motion.div layoutId="activeTab" className="absolute inset-0 bg-foreground/5 rounded-lg border border-foreground/5" transition={{ type: "spring", stiffness: 380, damping: 30 }} />
              )}
            </div>
          ))}
        </nav>

        <div className="px-3 py-4 border-t border-foreground/5 space-y-0.5">
          <button onClick={() => { logout(); navigate("/"); }} className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-[12px] font-bold text-rose-500/60 hover:text-rose-500 hover:bg-rose-500/5 transition-all">
            <LogOut className="size-3.5" />
            {t("dashboard.logout")}
          </button>
        </div>
      </aside>

      {/* Main Area */}
      <main className="flex-1 flex flex-col overflow-hidden relative">
        <div className="absolute inset-0 bg-grid opacity-100 pointer-events-none" />

        <header className="h-14 flex items-center justify-between px-4 sm:px-8 border-b border-foreground/5 bg-background/50 backdrop-blur-xl shrink-0 z-10">
          <div className="flex-1 flex items-center gap-4">
             <button onClick={() => setIsSidebarOpen(true)} className="p-2 lg:hidden rounded-lg hover:bg-foreground/5 text-foreground/40"><Menu className="size-4" /></button>
             <div className="relative group flex-1 max-w-xl">
               <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-3 text-foreground/20 group-focus-within:text-foreground/40" />
               <input type="text" placeholder={t("dashboard.search")} className="w-full bg-foreground/[0.03] border border-foreground/5 rounded-lg pl-10 pr-4 py-1.5 text-[11px] font-bold focus:outline-none focus:border-foreground/10" />
             </div>
          </div>
          <div className="flex items-center gap-4 ml-4"><ControlsGroup /></div>
        </header>

        <div className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 z-10">
          <AnimatePresence mode="wait">
            {activeTab === "dashboard" && (
              <motion.div key="dashboard" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-6">
                <StatCards stats={stats} />
                <div className="space-y-4">
                  <div className="flex items-center justify-between px-1">
                    <h3 className="text-[13px] font-black tracking-tight text-foreground/80">{t("dashboard.history")}</h3>
                    <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => navigate("/form")} className="bg-primary text-primary-foreground font-black text-[9px] uppercase tracking-[0.1em] px-4 py-2.5 rounded-lg shadow-xl shadow-primary/10 flex items-center gap-2">
                       <Plus className="size-3" /> SIGNALER UN INCIDENT
                    </motion.button>
                  </div>
                  <AlertHistory alerts={alerts!} onSelect={setSelectedAlert} isLoading={isLoadingAlerts} />
                </div>
              </motion.div>
            )}

            {activeTab === "team" && <TeamList key="team" members={teamMembers!} isLoading={isLoadingTeam} />}
            {activeTab === "pricing" && <PricingGrid key="pricing" plans={pricingPlans} />}
          </AnimatePresence>
        </div>
      </main>

      <AnimatePresence>
        <AlertModal alert={selectedAlert} onClose={setSelectedAlert} />
      </AnimatePresence>

      <motion.div animate={{ opacity: [0.01, 0.03, 0.01], scale: [1, 1.1, 1] }} transition={{ duration: 5, repeat: Infinity }} className="fixed bottom-0 right-0 w-[400px] h-[400px] bg-primary/[0.02] blur-[100px] rounded-full pointer-events-none -z-10" />
    </div>
  )
}
