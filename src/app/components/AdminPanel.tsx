import { Users, DollarSign, CheckSquare, AlertCircle, ChevronRight, TrendingUp, ArrowRight } from "lucide-react";
import type { View } from "../App";

interface Client {
  id: string;
  name: string;
  aum: string;
  netWorth: string;
  ytdReturn: string;
  advisor: string;
  status: "active" | "review" | "pending";
}

const clients: Client[] = [
  { id: "1", name: "Alexander & Eleanor Sterling", aum: "$5.42M", netWorth: "$5.42M", ytdReturn: "+29.0%", advisor: "John Doe", status: "active" },
  { id: "2", name: "Harrington Family Trust", aum: "$8.75M", netWorth: "$8.75M", ytdReturn: "+21.3%", advisor: "John Doe", status: "review" },
  { id: "3", name: "Chen Capital Partners", aum: "$6.20M", netWorth: "$6.20M", ytdReturn: "+18.7%", advisor: "Sarah Lee", status: "active" },
  { id: "4", name: "Pemberton Endowment Fund", aum: "$12.30M", netWorth: "$12.30M", ytdReturn: "+15.1%", advisor: "John Doe", status: "active" },
  { id: "5", name: "Rodriguez Family Office", aum: "$4.10M", netWorth: "$4.10M", ytdReturn: "+24.5%", advisor: "Mike Johnson", status: "pending" },
];

const tasks = [
  { id: "1", title: "Review Sterling Portfolio for rebalancing", priority: "high", due: "Today", client: "Sterling" },
  { id: "2", title: "Approve Q2 Invoice for Client X (Chen Capital)", priority: "high", due: "Today", client: "Chen Capital" },
  { id: "3", title: "Schedule Q3 performance review call", priority: "medium", due: "May 28", client: "Harrington Trust" },
  { id: "4", title: "Update risk profile — Rodriguez Family Office", priority: "medium", due: "May 30", client: "Rodriguez" },
  { id: "5", title: "File quarterly compliance report", priority: "low", due: "Jun 1", client: "All Clients" },
];

const statusConfig = {
  active: { label: "Active", bg: "bg-green-50", text: "text-green-700", dot: "bg-green-500" },
  review: { label: "Needs Review", bg: "bg-amber-50", text: "text-amber-700", dot: "bg-amber-400" },
  pending: { label: "Pending", bg: "bg-blue-50", text: "text-blue-700", dot: "bg-blue-400" },
};

const priorityConfig = {
  high: { bg: "bg-red-50", text: "text-red-600", dot: "bg-red-500" },
  medium: { bg: "bg-amber-50", text: "text-amber-600", dot: "bg-amber-400" },
  low: { bg: "bg-slate-100", text: "text-slate-500", dot: "bg-slate-400" },
};

interface Props {
  onNavigate: (view: View) => void;
}

export function AdminPanel({ onNavigate }: Props) {
  return (
    <div className="p-8 space-y-6 min-h-full">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Advisor Dashboard</p>
          <h1 className="text-2xl font-semibold text-slate-900">Welcome back, John Doe</h1>
          <p className="text-sm text-slate-500 mt-1">Monday, May 25, 2026 · Wealth Advisor · 12 Active Clients</p>
        </div>
        <div className="flex items-center gap-2 text-xs text-green-600 bg-green-50 px-3 py-2 rounded-lg border border-green-100">
          <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
          Markets Open
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        <div className="bg-[#0F172A] rounded-xl p-5">
          <div className="flex items-center gap-2 mb-3">
            <DollarSign size={16} className="text-blue-400" />
            <p className="text-slate-400 text-xs uppercase tracking-wider">Total AUM Managed</p>
          </div>
          <p className="text-white text-3xl font-semibold">$45M</p>
          <div className="flex items-center gap-1 mt-2">
            <TrendingUp size={12} className="text-green-400" />
            <span className="text-green-400 text-xs">+$3.2M this quarter</span>
          </div>
        </div>

        {[
          { icon: Users, label: "Active Clients", value: "12", sub: "2 need attention", color: "text-blue-500", iconBg: "bg-blue-50" },
          { icon: CheckSquare, label: "Tasks To-Do", value: "5", sub: "2 high priority", color: "text-amber-500", iconBg: "bg-amber-50" },
          { icon: AlertCircle, label: "Compliance Alerts", value: "1", sub: "Review required", color: "text-red-500", iconBg: "bg-red-50" },
        ].map((card) => (
          <div key={card.label} className="bg-white rounded-xl p-5 border border-slate-100 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <div className={`w-8 h-8 ${card.iconBg} rounded-lg flex items-center justify-center`}>
                <card.icon size={16} className={card.color} />
              </div>
              <p className="text-xs text-slate-500 uppercase tracking-wider">{card.label}</p>
            </div>
            <p className="text-2xl font-semibold text-slate-900">{card.value}</p>
            <p className="text-xs text-slate-400 mt-1">{card.sub}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-5 gap-4">
        <div className="col-span-3 bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
            <h3 className="text-slate-700 text-sm font-medium">Client List</h3>
            <p className="text-xs text-slate-400">12 clients · $45M AUM</p>
          </div>
          <div className="divide-y divide-slate-50">
            {clients.map((client) => {
              const cfg = statusConfig[client.status];
              const isPositive = client.ytdReturn.startsWith("+");
              return (
                <div
                  key={client.id}
                  onClick={() => onNavigate("portfolio")}
                  className="flex items-center justify-between px-5 py-3.5 hover:bg-slate-50 cursor-pointer transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-xs font-semibold shrink-0">
                      {client.name.split(" ").map((w) => w[0]).join("").slice(0, 2)}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-800">{client.name}</p>
                      <p className="text-xs text-slate-400">{client.advisor} · {client.aum}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className={`text-sm font-medium ${isPositive ? "text-green-500" : "text-red-500"}`}>
                      {client.ytdReturn}
                    </span>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${cfg.bg} ${cfg.text}`}>
                      {cfg.label}
                    </span>
                    <ChevronRight size={14} className="text-slate-300" />
                  </div>
                </div>
              );
            })}
          </div>
          <div className="px-5 py-3 border-t border-slate-100 bg-slate-50">
            <button className="text-xs text-blue-500 hover:text-blue-600 flex items-center gap-1">
              View all 12 clients <ArrowRight size={11} />
            </button>
          </div>
        </div>

        <div className="col-span-2 bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
            <h3 className="text-slate-700 text-sm font-medium">Tasks To-Do</h3>
            <span className="w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-medium">
              2
            </span>
          </div>
          <div className="divide-y divide-slate-50">
            {tasks.map((task) => {
              const cfg = priorityConfig[task.priority as keyof typeof priorityConfig];
              return (
                <div key={task.id} className="px-5 py-3.5 hover:bg-slate-50 transition-colors">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-2.5 flex-1">
                      <div className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${cfg.dot}`} />
                      <div>
                        <p className="text-xs font-medium text-slate-700">{task.title}</p>
                        <p className="text-xs text-slate-400 mt-0.5">{task.client}</p>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-1 shrink-0">
                      <span className={`text-xs px-2 py-0.5 rounded-full ${cfg.bg} ${cfg.text}`}>
                        {task.priority}
                      </span>
                      <span className="text-xs text-slate-400">{task.due}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="px-5 py-3 border-t border-slate-100 bg-slate-50">
            <button className="text-xs text-blue-500 hover:text-blue-600 flex items-center gap-1">
              Add task <ArrowRight size={11} />
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {[
          {
            title: "Sterling Portfolio",
            desc: "Review asset allocation & rebalancing",
            action: "portfolio" as View,
            actionLabel: "Open Portfolio",
            color: "bg-blue-600",
          },
          {
            title: "Billing & Invoices",
            desc: "Approve today's daily AUM fee invoice",
            action: "billing" as View,
            actionLabel: "Review Invoices",
            color: "bg-green-600",
          },
          {
            title: "Compliance Audit",
            desc: "1 alert requires your attention",
            action: "audit" as View,
            actionLabel: "View Audit Log",
            color: "bg-amber-500",
          },
        ].map((item) => (
          <div key={item.title} className="bg-white rounded-xl p-5 border border-slate-100 shadow-sm">
            <div className={`w-8 h-8 ${item.color} rounded-lg mb-3`} />
            <p className="text-sm font-medium text-slate-800 mb-1">{item.title}</p>
            <p className="text-xs text-slate-500 mb-4">{item.desc}</p>
            <button
              onClick={() => onNavigate(item.action)}
              className="flex items-center gap-1 text-xs text-blue-500 hover:text-blue-600 font-medium"
            >
              {item.actionLabel} <ArrowRight size={12} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
