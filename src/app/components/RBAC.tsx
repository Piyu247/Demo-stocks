import { Shield, Eye, Settings, CheckCircle, XCircle, Users, Lock } from "lucide-react";

interface Permission {
  name: string;
  superAdmin: boolean;
  wealthAdvisor: boolean;
  clientView: boolean;
}

const permissions: Permission[] = [
  { name: "View client portfolios", superAdmin: true, wealthAdvisor: true, clientView: true },
  { name: "Generate reports", superAdmin: true, wealthAdvisor: true, clientView: false },
  { name: "Download own reports", superAdmin: true, wealthAdvisor: true, clientView: true },
  { name: "Edit portfolio targets", superAdmin: true, wealthAdvisor: true, clientView: false },
  { name: "Approve billing invoices", superAdmin: true, wealthAdvisor: false, clientView: false },
  { name: "Edit firm accounting", superAdmin: true, wealthAdvisor: false, clientView: false },
  { name: "Delete audit logs", superAdmin: true, wealthAdvisor: false, clientView: false },
  { name: "Manage RBAC / user roles", superAdmin: true, wealthAdvisor: false, clientView: false },
  { name: "Change compliance settings", superAdmin: true, wealthAdvisor: false, clientView: false },
  { name: "View all clients", superAdmin: true, wealthAdvisor: true, clientView: false },
  { name: "View own portfolio only", superAdmin: true, wealthAdvisor: true, clientView: true },
  { name: "Email report distribution", superAdmin: true, wealthAdvisor: true, clientView: false },
];

const roles = [
  {
    title: "Super Admin",
    icon: Shield,
    color: "bg-purple-600",
    bg: "bg-purple-50",
    border: "border-purple-200",
    textColor: "text-purple-700",
    badgeBg: "bg-purple-100",
    user: "Emma Richardson",
    email: "e.richardson@wealthos.com",
    initials: "ER",
    avatarBg: "bg-purple-600",
    description: "Full platform access. Can view portfolios, edit billing, change compliance settings, manage users, and access all system data.",
    permissions: ["Full system access", "Manage all user roles", "Edit billing & compliance", "Delete and audit all logs", "Access firm financials"],
    activeCount: 1,
  },
  {
    title: "Wealth Advisor",
    icon: Users,
    color: "bg-blue-600",
    bg: "bg-blue-50",
    border: "border-blue-200",
    textColor: "text-blue-700",
    badgeBg: "bg-blue-100",
    user: "John Doe",
    email: "j.doe@wealthos.com",
    initials: "JD",
    avatarBg: "bg-blue-600",
    description: "Can view all client portfolios, generate and send reports, approve invoices assigned to them — but cannot alter firm accounting or delete system logs.",
    permissions: ["View all client portfolios", "Generate & send reports", "Approve assigned invoices", "Edit portfolio allocations", "View compliance logs (read-only)"],
    activeCount: 4,
  },
  {
    title: "Client (View-Only)",
    icon: Eye,
    color: "bg-green-600",
    bg: "bg-green-50",
    border: "border-green-200",
    textColor: "text-green-700",
    badgeBg: "bg-green-100",
    user: "Alexander Sterling",
    email: "a.sterling@email.com",
    initials: "AS",
    avatarBg: "bg-green-600",
    description: "Read-only access to their own personal dashboard and historical reports. Cannot modify any data or access other client records.",
    permissions: ["View own portfolio only", "Download own reports", "View own billing history", "No edit permissions", "No cross-client data access"],
    activeCount: 12,
  },
];

function Check({ ok }: { ok: boolean }) {
  return ok ? (
    <CheckCircle size={16} className="text-green-500" />
  ) : (
    <XCircle size={16} className="text-slate-300" />
  );
}

export function RBAC() {
  return (
    <div className="p-8 space-y-6 min-h-full">
      <div>
        <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Security</p>
        <h1 className="text-2xl font-semibold text-slate-900">Role-Based Access Control</h1>
        <p className="text-sm text-slate-500 mt-1">
          Manage user permissions and data access levels across the platform
        </p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {roles.map((role) => {
          const Icon = role.icon;
          return (
            <div key={role.title} className={`bg-white rounded-xl border ${role.border} shadow-sm overflow-hidden`}>
              <div className={`${role.bg} px-5 py-4`}>
                <div className="flex items-start justify-between mb-3">
                  <div className={`w-10 h-10 ${role.color} rounded-xl flex items-center justify-center`}>
                    <Icon size={20} className="text-white" />
                  </div>
                  <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${role.badgeBg} ${role.textColor}`}>
                    {role.activeCount} {role.activeCount === 1 ? "user" : "users"}
                  </span>
                </div>
                <h3 className="text-slate-900 font-semibold">{role.title}</h3>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">{role.description}</p>
              </div>

              <div className="px-5 py-4 border-t border-slate-100">
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-3">Permissions</p>
                <div className="space-y-2">
                  {role.permissions.map((perm, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <CheckCircle size={13} className={role.textColor} />
                      <span className="text-xs text-slate-600">{perm}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="px-5 py-4 border-t border-slate-100 bg-slate-50">
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-3">Example User</p>
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 ${role.avatarBg} rounded-full flex items-center justify-center text-white text-xs font-semibold shrink-0`}>
                    {role.initials}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-800">{role.user}</p>
                    <p className="text-xs text-slate-400">{role.email}</p>
                  </div>
                </div>
              </div>

              <div className="px-5 py-3 border-t border-slate-100 flex items-center justify-between">
                <button className="text-xs text-blue-500 hover:text-blue-600 flex items-center gap-1">
                  <Settings size={12} /> Edit Role
                </button>
                <button className="text-xs text-slate-400 hover:text-slate-600 flex items-center gap-1">
                  <Users size={12} /> Manage Users
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h3 className="text-slate-700 text-sm font-medium">Permission Matrix</h3>
            <p className="text-slate-400 text-xs mt-0.5">Full breakdown of access rights by role</p>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <Lock size={12} />
            Role changes are audit-logged
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50">
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Permission
                </th>
                <th className="px-6 py-3 text-center text-xs font-medium text-purple-600 uppercase tracking-wider">
                  Super Admin
                </th>
                <th className="px-6 py-3 text-center text-xs font-medium text-blue-600 uppercase tracking-wider">
                  Wealth Advisor
                </th>
                <th className="px-6 py-3 text-center text-xs font-medium text-green-600 uppercase tracking-wider">
                  Client (View-Only)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {permissions.map((perm) => (
                <tr key={perm.name} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-3 text-sm text-slate-700">{perm.name}</td>
                  <td className="px-6 py-3 text-center">
                    <div className="flex justify-center">
                      <Check ok={perm.superAdmin} />
                    </div>
                  </td>
                  <td className="px-6 py-3 text-center">
                    <div className="flex justify-center">
                      <Check ok={perm.wealthAdvisor} />
                    </div>
                  </td>
                  <td className="px-6 py-3 text-center">
                    <div className="flex justify-center">
                      <Check ok={perm.clientView} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
