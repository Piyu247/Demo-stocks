import { Shield, AlertCircle, CheckCircle, Info, User, Settings, DollarSign, FileText, Lock, Search } from "lucide-react";

interface AuditEntry {
  id: string;
  timestamp: string;
  actor: string;
  role: string;
  action: string;
  target: string;
  severity: "info" | "warning" | "success" | "critical";
  category: "portfolio" | "billing" | "access" | "compliance" | "system";
  ipAddress: string;
}

const auditLog: AuditEntry[] = [
  {
    id: "1",
    timestamp: "May 25, 2026 · 14:22",
    actor: "John Doe",
    role: "Wealth Advisor",
    action: "Updated Asset Allocation Target for Sterling Account",
    target: "Sterling Portfolio · STE-20240118",
    severity: "info",
    category: "portfolio",
    ipAddress: "192.168.1.14",
  },
  {
    id: "2",
    timestamp: "May 25, 2026 · 10:45",
    actor: "John Doe",
    role: "Wealth Advisor",
    action: "Generated Q2 Performance Review report",
    target: "Report: Q2 Performance Review",
    severity: "success",
    category: "compliance",
    ipAddress: "192.168.1.14",
  },
  {
    id: "3",
    timestamp: "May 25, 2026 · 09:00",
    actor: "System",
    role: "Automated",
    action: "Sent Q2 Performance Review via email",
    target: "Recipient: a.sterling@email.com",
    severity: "success",
    category: "system",
    ipAddress: "10.0.0.1",
  },
  {
    id: "4",
    timestamp: "May 25, 2026 · 04:00",
    actor: "System",
    role: "Automated",
    action: "Generated daily AUM billing fee",
    target: "INV-2026-0849 · $4,516.66 · Sterling Account",
    severity: "info",
    category: "billing",
    ipAddress: "10.0.0.1",
  },
  {
    id: "5",
    timestamp: "May 24, 2026 · 11:15",
    actor: "Emma Richardson",
    role: "Super Admin",
    action: "Changed RBAC permissions for Employee X (Sarah Lee)",
    target: "User: s.lee@wealthos.com · Role: Advisor → Senior Advisor",
    severity: "warning",
    category: "access",
    ipAddress: "192.168.1.2",
  },
  {
    id: "6",
    timestamp: "May 24, 2026 · 08:00",
    actor: "System",
    role: "Automated",
    action: "Generated daily AUM billing fee",
    target: "INV-2026-0848 · $4,516.66 · Sterling Account",
    severity: "info",
    category: "billing",
    ipAddress: "10.0.0.1",
  },
  {
    id: "7",
    timestamp: "May 23, 2026 · 16:40",
    actor: "John Doe",
    role: "Wealth Advisor",
    action: "Approved rebalancing execution for Sterling Portfolio",
    target: "Sterling Portfolio · STE-20240118",
    severity: "success",
    category: "portfolio",
    ipAddress: "192.168.1.14",
  },
  {
    id: "8",
    timestamp: "May 23, 2026 · 09:12",
    actor: "Alex Sterling",
    role: "Client",
    action: "Logged in to client portal",
    target: "Account: STE-20240118",
    severity: "info",
    category: "access",
    ipAddress: "87.45.122.99",
  },
  {
    id: "9",
    timestamp: "May 22, 2026 · 14:05",
    actor: "Emma Richardson",
    role: "Super Admin",
    action: "Failed login attempt — locked out after 3 attempts",
    target: "Account: unknown@external.com",
    severity: "critical",
    category: "access",
    ipAddress: "203.0.113.42",
  },
  {
    id: "10",
    timestamp: "May 22, 2026 · 07:00",
    actor: "System",
    role: "Automated",
    action: "Compliance check completed — no violations detected",
    target: "All Client Portfolios",
    severity: "success",
    category: "compliance",
    ipAddress: "10.0.0.1",
  },
];

const severityConfig = {
  info: { bg: "bg-blue-50", text: "text-blue-600", dot: "bg-blue-500", icon: Info },
  success: { bg: "bg-green-50", text: "text-green-600", dot: "bg-green-500", icon: CheckCircle },
  warning: { bg: "bg-amber-50", text: "text-amber-600", dot: "bg-amber-400", icon: AlertCircle },
  critical: { bg: "bg-red-50", text: "text-red-600", dot: "bg-red-500", icon: Shield },
};

const categoryConfig = {
  portfolio: { icon: DollarSign, color: "text-blue-500", bg: "bg-blue-50" },
  billing: { icon: FileText, color: "text-green-500", bg: "bg-green-50" },
  access: { icon: Lock, color: "text-purple-500", bg: "bg-purple-50" },
  compliance: { icon: Shield, color: "text-amber-500", bg: "bg-amber-50" },
  system: { icon: Settings, color: "text-slate-500", bg: "bg-slate-100" },
};

export function AuditCompliance() {
  const criticalCount = auditLog.filter((e) => e.severity === "critical").length;
  const warningCount = auditLog.filter((e) => e.severity === "warning").length;

  return (
    <div className="p-8 space-y-6 min-h-full">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Compliance</p>
          <h1 className="text-2xl font-semibold text-slate-900">Audit & Compliance Tracking</h1>
          <p className="text-sm text-slate-500 mt-1">
            Immutable, tamper-proof log of all system events and user actions
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1.5 text-xs text-red-600 bg-red-50 border border-red-100 px-3 py-2 rounded-lg">
            <AlertCircle size={13} />
            {criticalCount} critical alert
          </span>
          <span className="flex items-center gap-1.5 text-xs text-amber-600 bg-amber-50 border border-amber-100 px-3 py-2 rounded-lg">
            <AlertCircle size={13} />
            {warningCount} warning
          </span>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {[
          { label: "Total Events (30d)", value: "1,248", sub: "All user & system actions", color: "text-slate-900" },
          { label: "Critical Alerts", value: String(criticalCount), sub: "Require attention", color: "text-red-600" },
          { label: "Security Events", value: "23", sub: "Login / access events", color: "text-purple-600" },
          { label: "System Uptime", value: "99.98%", sub: "Last 30 days", color: "text-green-600" },
        ].map((card) => (
          <div key={card.label} className="bg-white rounded-xl p-5 border border-slate-100 shadow-sm">
            <p className="text-xs text-slate-500 uppercase tracking-wider">{card.label}</p>
            <p className={`text-2xl font-semibold mt-1 ${card.color}`}>{card.value}</p>
            <p className="text-xs text-slate-400 mt-1">{card.sub}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h3 className="text-slate-700 text-sm font-medium">System Event Timeline</h3>
            <p className="text-slate-400 text-xs mt-0.5">
              All events are cryptographically signed and cannot be modified
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-slate-100 rounded-lg px-3 py-1.5">
              <Search size={13} className="text-slate-400" />
              <input
                type="text"
                placeholder="Search events..."
                className="text-xs bg-transparent outline-none text-slate-600 placeholder:text-slate-400 w-32"
              />
            </div>
            <select className="text-xs border border-slate-200 rounded-lg px-2 py-1.5 text-slate-600 bg-white outline-none">
              <option>All Categories</option>
              <option>Portfolio</option>
              <option>Billing</option>
              <option>Access</option>
              <option>Compliance</option>
            </select>
          </div>
        </div>

        <div className="relative">
          <div className="absolute left-[2.75rem] top-0 bottom-0 w-px bg-slate-100" />
          <div className="divide-y divide-slate-50">
            {auditLog.map((entry) => {
              const sev = severityConfig[entry.severity];
              const SevIcon = sev.icon;
              const cat = categoryConfig[entry.category];
              const CatIcon = cat.icon;

              return (
                <div key={entry.id} className="flex items-start gap-4 px-6 py-4 hover:bg-slate-50 transition-colors relative">
                  <div className="flex flex-col items-center gap-1 shrink-0 z-10">
                    <div className={`w-8 h-8 rounded-full ${sev.bg} flex items-center justify-center`}>
                      <SevIcon size={14} className={sev.text} />
                    </div>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 flex-wrap mb-0.5">
                          <span className={`flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full ${sev.bg} ${sev.text}`}>
                            <div className={`w-1.5 h-1.5 rounded-full ${sev.dot}`} />
                            {entry.severity.charAt(0).toUpperCase() + entry.severity.slice(1)}
                          </span>
                          <span className={`flex items-center gap-1 text-xs px-2 py-0.5 rounded-full ${cat.bg} ${cat.color}`}>
                            <CatIcon size={11} />
                            {entry.category.charAt(0).toUpperCase() + entry.category.slice(1)}
                          </span>
                        </div>
                        <p className="text-sm font-medium text-slate-800">{entry.action}</p>
                        <p className="text-xs text-slate-500 mt-0.5">{entry.target}</p>
                        <div className="flex items-center gap-3 mt-1.5">
                          <div className="flex items-center gap-1">
                            <User size={11} className="text-slate-400" />
                            <span className="text-xs text-slate-500">
                              {entry.actor} · <span className="text-slate-400">{entry.role}</span>
                            </span>
                          </div>
                          <span className="text-xs text-slate-300">·</span>
                          <span className="text-xs text-slate-400 font-mono">{entry.ipAddress}</span>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="text-xs text-slate-500">{entry.timestamp}</p>
                        <p className="text-xs text-slate-300 mt-0.5 font-mono">#{entry.id.padStart(6, "0")}</p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="px-6 py-4 border-t border-slate-100 bg-slate-50 flex items-center justify-between">
          <p className="text-xs text-slate-500">Showing 10 of 1,248 events · Last 30 days</p>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1.5 text-xs border border-slate-200 bg-white rounded-lg text-slate-600 hover:bg-slate-50 transition-colors">
              Export CSV
            </button>
            <button className="px-3 py-1.5 text-xs border border-slate-200 bg-white rounded-lg text-slate-600 hover:bg-slate-50 transition-colors">
              View All Events
            </button>
          </div>
        </div>
      </div>

      <div className="bg-[#0F172A] rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-white text-sm font-medium">Compliance Status</p>
            <p className="text-slate-400 text-xs mt-0.5">Regulatory framework overview</p>
          </div>
          <span className="flex items-center gap-1.5 text-xs text-green-400 bg-green-400/10 px-3 py-1.5 rounded-full">
            <CheckCircle size={12} />
            All checks passing
          </span>
        </div>
        <div className="grid grid-cols-4 gap-4">
          {[
            { name: "SEC Reporting", status: "Compliant", icon: Shield },
            { name: "FINRA Standards", status: "Compliant", icon: CheckCircle },
            { name: "AML / KYC", status: "Compliant", icon: CheckCircle },
            { name: "Data Encryption", status: "AES-256", icon: Lock },
          ].map((item) => (
            <div key={item.name} className="bg-white/5 rounded-xl p-4">
              <item.icon size={16} className="text-green-400 mb-2" />
              <p className="text-white text-xs font-medium">{item.name}</p>
              <p className="text-green-400 text-xs mt-1">{item.status}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
