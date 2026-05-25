import { CheckCircle, Clock, AlertCircle, Receipt, TrendingUp, Download, Eye } from "lucide-react";

interface Invoice {
  id: string;
  number: string;
  client: string;
  amount: number;
  issued: string;
  due: string;
  status: "paid" | "pending" | "overdue";
  method: string;
  period: string;
}

const invoices: Invoice[] = [
  {
    id: "1",
    number: "INV-2026-0849",
    client: "Alexander & Eleanor Sterling",
    amount: 4516.66,
    issued: "May 25, 2026",
    due: "May 25, 2026",
    status: "paid",
    method: "Auto-Debit",
    period: "Daily AUM · May 25",
  },
  {
    id: "2",
    number: "INV-2026-0848",
    client: "Alexander & Eleanor Sterling",
    amount: 4516.66,
    issued: "May 24, 2026",
    due: "May 26, 2026",
    status: "pending",
    method: "Pending Approval",
    period: "Daily AUM · May 24",
  },
  {
    id: "3",
    number: "INV-2026-0801",
    client: "Alexander & Eleanor Sterling",
    amount: 13549.98,
    issued: "Apr 30, 2026",
    due: "May 7, 2026",
    status: "paid",
    method: "Auto-Debit",
    period: "Q1 AUM Fee (Quarterly)",
  },
  {
    id: "4",
    number: "INV-2026-0750",
    client: "Harrington Family Trust",
    amount: 8750.0,
    issued: "Apr 15, 2026",
    due: "Apr 22, 2026",
    status: "paid",
    method: "Wire Transfer",
    period: "Monthly Advisory Fee",
  },
  {
    id: "5",
    number: "INV-2026-0821",
    client: "Chen Capital Partners",
    amount: 6200.0,
    issued: "May 10, 2026",
    due: "May 20, 2026",
    status: "overdue",
    method: "—",
    period: "Monthly Advisory Fee",
  },
];

const statusConfig = {
  paid: {
    label: "Paid (Auto-Debit)",
    icon: CheckCircle,
    bg: "bg-green-50",
    text: "text-green-700",
    dot: "bg-green-500",
  },
  pending: {
    label: "Pending Approval",
    icon: Clock,
    bg: "bg-amber-50",
    text: "text-amber-700",
    dot: "bg-amber-400",
  },
  overdue: {
    label: "Overdue",
    icon: AlertCircle,
    bg: "bg-red-50",
    text: "text-red-700",
    dot: "bg-red-500",
  },
};

const fmt = (n: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(n);

export function BillingInvoices() {
  const totalPaid = invoices.filter((i) => i.status === "paid").reduce((s, i) => s + i.amount, 0);
  const totalPending = invoices.filter((i) => i.status === "pending").reduce((s, i) => s + i.amount, 0);
  const totalOverdue = invoices.filter((i) => i.status === "overdue").reduce((s, i) => s + i.amount, 0);

  return (
    <div className="p-8 space-y-6 min-h-full">
      <div>
        <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Finance</p>
        <h1 className="text-2xl font-semibold text-slate-900">Billing & Invoice Management</h1>
        <p className="text-sm text-slate-500 mt-1">Daily AUM fees, quarterly billing, and payment tracking</p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="bg-[#0F172A] rounded-xl p-5">
          <div className="flex items-center gap-2 mb-3">
            <Receipt size={16} className="text-blue-400" />
            <p className="text-slate-400 text-xs uppercase tracking-wider">Fee Structure</p>
          </div>
          <p className="text-white text-sm font-medium mb-4">AUM-Based Advisory Fee</p>
          <div className="space-y-2">
            {[
              { label: "Fee Rate", value: "1.0% AUM p.a." },
              { label: "Billing Cycle", value: "Daily / Quarterly" },
              { label: "Daily Rate", value: "0.00274% AUM" },
              { label: "Daily Amount (Sterling)", value: "$4,516.66" },
            ].map((item) => (
              <div key={item.label} className="flex justify-between">
                <span className="text-slate-500 text-xs">{item.label}</span>
                <span className="text-slate-200 text-xs font-medium">{item.value}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-white/10">
            <div className="flex items-center gap-1 text-green-400">
              <TrendingUp size={12} />
              <span className="text-xs">AUM: $5,420,000 (as of today)</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-5 border border-slate-100 shadow-sm">
          <p className="text-xs text-slate-500 uppercase tracking-wider">Collected This Month</p>
          <p className="text-2xl font-semibold text-green-500 mt-1">{fmt(totalPaid)}</p>
          <div className="flex items-center gap-1 mt-1">
            <CheckCircle size={12} className="text-green-400" />
            <span className="text-xs text-slate-400">
              {invoices.filter((i) => i.status === "paid").length} invoices paid
            </span>
          </div>
        </div>

        <div className="bg-white rounded-xl p-5 border border-slate-100 shadow-sm">
          <p className="text-xs text-slate-500 uppercase tracking-wider">Pending / Outstanding</p>
          <p className="text-2xl font-semibold text-amber-500 mt-1">{fmt(totalPending + totalOverdue)}</p>
          <div className="flex flex-col gap-1 mt-1">
            <div className="flex items-center gap-1">
              <Clock size={12} className="text-amber-400" />
              <span className="text-xs text-slate-400">{fmt(totalPending)} pending approval</span>
            </div>
            <div className="flex items-center gap-1">
              <AlertCircle size={12} className="text-red-400" />
              <span className="text-xs text-slate-400">{fmt(totalOverdue)} overdue</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h3 className="text-slate-700 text-sm font-medium">Recent Invoices</h3>
            <p className="text-slate-400 text-xs mt-0.5">All client billing records</p>
          </div>
          <button className="flex items-center gap-2 px-3 py-1.5 text-xs bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            <Receipt size={13} />
            Generate Invoice
          </button>
        </div>

        <table className="w-full">
          <thead>
            <tr className="bg-slate-50">
              {["Invoice #", "Client", "Period", "Amount", "Issued", "Due Date", "Status", "Actions"].map((h) => (
                <th
                  key={h}
                  className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {invoices.map((invoice) => {
              const cfg = statusConfig[invoice.status];
              return (
                <tr key={invoice.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-4">
                    <span className="text-sm font-mono font-medium text-blue-600">{invoice.number}</span>
                  </td>
                  <td className="px-4 py-4 text-sm text-slate-700">{invoice.client}</td>
                  <td className="px-4 py-4 text-xs text-slate-500">{invoice.period}</td>
                  <td className="px-4 py-4 text-sm font-semibold text-slate-900">{fmt(invoice.amount)}</td>
                  <td className="px-4 py-4 text-xs text-slate-500">{invoice.issued}</td>
                  <td className="px-4 py-4 text-xs text-slate-500">{invoice.due}</td>
                  <td className="px-4 py-4">
                    <span
                      className={`flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full w-fit ${cfg.bg} ${cfg.text}`}
                    >
                      <div className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
                      {cfg.label}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-1">
                      <button className="p-1.5 rounded hover:bg-slate-100 transition-colors" title="View">
                        <Eye size={13} className="text-slate-400" />
                      </button>
                      <button className="p-1.5 rounded hover:bg-slate-100 transition-colors" title="Download">
                        <Download size={13} className="text-slate-400" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        <div className="px-6 py-4 border-t border-slate-100 bg-slate-50 flex items-center justify-between">
          <p className="text-xs text-slate-500">Showing 5 of 248 invoices</p>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1.5 text-xs border border-slate-200 rounded-lg text-slate-600 hover:bg-white transition-colors">
              Previous
            </button>
            <button className="px-3 py-1.5 text-xs border border-slate-200 rounded-lg text-slate-600 hover:bg-white transition-colors">
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
