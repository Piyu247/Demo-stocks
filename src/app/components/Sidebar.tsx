import {
  BarChart2,
  TrendingUp,
  FileText,
  Receipt,
  BookOpen,
  Users,
  Download,
  Shield,
  ClipboardList,
  LogOut,
  ChevronRight,
  Briefcase,
} from "lucide-react";
import type { View } from "../App";

interface SidebarProps {
  activeView: View;
  onNavigate: (view: View) => void;
}

const navItems: { id: View; label: string; icon: React.ComponentType<{ size?: number; className?: string }> }[] = [
  { id: "admin", label: "Advisor Dashboard", icon: Briefcase },
  { id: "portfolio", label: "Client Portfolio", icon: BarChart2 },
  { id: "stocks", label: "Stock Performance", icon: TrendingUp },
  { id: "reports", label: "Report Engine", icon: FileText },
  { id: "billing", label: "Billing & Invoices", icon: Receipt },
  { id: "accounting", label: "Accounting", icon: BookOpen },
  { id: "download", label: "Download Reports", icon: Download },
  { id: "rbac", label: "Access Control", icon: Shield },
  { id: "audit", label: "Audit & Compliance", icon: ClipboardList },
];

export function Sidebar({ activeView, onNavigate }: SidebarProps) {
  return (
    <aside className="w-64 bg-[#0F172A] flex flex-col h-full shrink-0">
      <div className="px-5 py-5 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-blue-500 rounded-xl flex items-center justify-center shrink-0">
            <span className="text-white text-sm font-bold tracking-tight">W</span>
          </div>
          <div>
            <p className="text-white font-semibold text-sm tracking-wide">WealthOS</p>
            <p className="text-slate-400 text-xs">Private Client Platform</p>
          </div>
        </div>
      </div>

      <div className="px-4 py-4 border-b border-white/10">
        <div className="flex items-center gap-3 bg-white/5 rounded-xl px-3 py-2.5">
          <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-xs font-semibold shrink-0">
            JD
          </div>
          <div>
            <p className="text-white text-xs font-medium">John Doe</p>
            <p className="text-blue-400 text-xs">Wealth Advisor</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        {navItems.map(({ id, label, icon: Icon }) => {
          const isActive = activeView === id;
          return (
            <button
              key={id}
              onClick={() => onNavigate(id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-all ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-slate-400 hover:text-white hover:bg-white/5"
              }`}
            >
              <Icon size={16} />
              <span className="text-xs font-medium flex-1">{label}</span>
              {isActive && <ChevronRight size={13} className="opacity-60" />}
            </button>
          );
        })}
      </nav>

      <div className="px-3 py-4 border-t border-white/10">
        <div className="px-3 py-2 mb-3">
          <p className="text-slate-500 text-xs">v2.4.1 · Enterprise</p>
        </div>
        <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-all">
          <LogOut size={16} />
          <span className="text-xs font-medium">Sign Out</span>
        </button>
      </div>
    </aside>
  );
}
