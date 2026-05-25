import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { TrendingUp, TrendingDown, DollarSign, ArrowUpRight, ArrowDownRight } from "lucide-react";

const plData = [
  { category: "Advisory Fees", amount: 12500, type: "revenue" },
  { category: "Performance Fees", amount: 4200, type: "revenue" },
  { category: "Custodian Fee", amount: -800, type: "expense" },
  { category: "Data Feed API", amount: -350, type: "expense" },
  { category: "Compliance Tools", amount: -420, type: "expense" },
  { category: "Office & Admin", amount: -280, type: "expense" },
];

const plBarData = [
  { name: "Jan", revenue: 11200, expense: 1750 },
  { name: "Feb", revenue: 11500, expense: 1820 },
  { name: "Mar", revenue: 12000, expense: 1800 },
  { name: "Apr", revenue: 12300, expense: 1850 },
  { name: "May", revenue: 12500, expense: 1850 },
];

const arEntries = [
  {
    id: "INV-2026-0849",
    client: "Alexander & Eleanor Sterling",
    amount: 4516.66,
    due: "May 25, 2026",
    status: "Paid",
    age: "0 days",
  },
  {
    id: "INV-2026-0848",
    client: "Alexander & Eleanor Sterling",
    amount: 4516.66,
    due: "May 26, 2026",
    status: "Pending",
    age: "1 day",
  },
  {
    id: "INV-2026-0821",
    client: "Chen Capital Partners",
    amount: 6200.0,
    due: "May 20, 2026",
    status: "Overdue",
    age: "5 days",
  },
  {
    id: "INV-2026-0801",
    client: "Harrington Family Trust",
    amount: 13549.98,
    due: "May 7, 2026",
    status: "Paid",
    age: "0 days",
  },
];

const ledgerEntries = [
  { date: "May 25", ref: "AUM-FEE-0849", description: "Advisory Fee – Sterling Account", dr: "", cr: "4,516.66", account: "Revenue: Advisory Fees" },
  { date: "May 25", ref: "EXP-API-0512", description: "Data Feed API – Bloomberg", dr: "350.00", cr: "", account: "Expense: Data Feed API" },
  { date: "May 24", ref: "AUM-FEE-0848", description: "Advisory Fee – Sterling Account", dr: "", cr: "4,516.66", account: "Revenue: Advisory Fees" },
  { date: "May 24", ref: "EXP-COMP-0511", description: "Compliance Software License", dr: "420.00", cr: "", account: "Expense: Compliance Tools" },
  { date: "May 1", ref: "AUM-FEE-0801", description: "Q1 Advisory Fee – Sterling", dr: "", cr: "13,549.98", account: "Revenue: Advisory Fees" },
];

const fmt = (n: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(n);

const totalRevenue = plData.filter((d) => d.type === "revenue").reduce((s, d) => s + d.amount, 0);
const totalExpense = Math.abs(plData.filter((d) => d.type === "expense").reduce((s, d) => s + d.amount, 0));
const netIncome = totalRevenue - totalExpense;

export function Accounting() {
  return (
    <div className="p-8 space-y-6 min-h-full">
      <div>
        <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Finance</p>
        <h1 className="text-2xl font-semibold text-slate-900">Accounting Module</h1>
        <p className="text-sm text-slate-500 mt-1">General ledger, P&L statement, and accounts receivable</p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white rounded-xl p-5 border border-slate-100 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 bg-green-50 rounded-lg flex items-center justify-center">
              <TrendingUp size={16} className="text-green-500" />
            </div>
            <p className="text-xs text-slate-500 uppercase tracking-wider">Total Revenue</p>
          </div>
          <p className="text-2xl font-semibold text-slate-900">{fmt(totalRevenue)}</p>
          <p className="text-xs text-green-500 mt-1 flex items-center gap-1">
            <ArrowUpRight size={12} /> +8.7% vs last month
          </p>
        </div>
        <div className="bg-white rounded-xl p-5 border border-slate-100 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 bg-red-50 rounded-lg flex items-center justify-center">
              <TrendingDown size={16} className="text-red-400" />
            </div>
            <p className="text-xs text-slate-500 uppercase tracking-wider">Total Expenses</p>
          </div>
          <p className="text-2xl font-semibold text-slate-900">-{fmt(totalExpense)}</p>
          <p className="text-xs text-slate-400 mt-1 flex items-center gap-1">
            <ArrowDownRight size={12} /> Operating costs this month
          </p>
        </div>
        <div className="bg-[#0F172A] rounded-xl p-5">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center">
              <DollarSign size={16} className="text-blue-400" />
            </div>
            <p className="text-slate-400 text-xs uppercase tracking-wider">Net Income</p>
          </div>
          <p className="text-2xl font-semibold text-white">{fmt(netIncome)}</p>
          <p className="text-xs text-green-400 mt-1">Margin: {((netIncome / totalRevenue) * 100).toFixed(1)}%</p>
        </div>
      </div>

      <div className="grid grid-cols-5 gap-4">
        <div className="col-span-2 bg-white rounded-xl p-6 border border-slate-100 shadow-sm">
          <h3 className="text-slate-700 text-sm font-medium mb-4">Profit & Loss — May 2026</h3>
          <div className="space-y-3">
            <p className="text-xs font-medium text-green-600 uppercase tracking-wider">Revenue</p>
            {plData
              .filter((d) => d.type === "revenue")
              .map((item) => (
                <div key={item.category} className="flex items-center justify-between py-1">
                  <span className="text-xs text-slate-600">{item.category}</span>
                  <span className="text-xs font-semibold text-green-600">+{fmt(item.amount)}</span>
                </div>
              ))}
            <div className="flex items-center justify-between py-2 border-t border-slate-100">
              <span className="text-xs font-medium text-slate-700">Total Revenue</span>
              <span className="text-sm font-bold text-green-600">+{fmt(totalRevenue)}</span>
            </div>

            <p className="text-xs font-medium text-red-500 uppercase tracking-wider mt-2">Expenses</p>
            {plData
              .filter((d) => d.type === "expense")
              .map((item) => (
                <div key={item.category} className="flex items-center justify-between py-1">
                  <span className="text-xs text-slate-600">{item.category}</span>
                  <span className="text-xs font-semibold text-red-500">{fmt(item.amount)}</span>
                </div>
              ))}
            <div className="flex items-center justify-between py-2 border-t border-slate-100">
              <span className="text-xs font-medium text-slate-700">Total Expenses</span>
              <span className="text-sm font-bold text-red-500">-{fmt(totalExpense)}</span>
            </div>

            <div className="flex items-center justify-between py-3 bg-slate-50 rounded-xl px-3 mt-2">
              <span className="text-sm font-semibold text-slate-800">Net Income</span>
              <span className="text-sm font-bold text-slate-900">{fmt(netIncome)}</span>
            </div>
          </div>
        </div>

        <div className="col-span-3 bg-white rounded-xl p-6 border border-slate-100 shadow-sm">
          <h3 className="text-slate-700 text-sm font-medium mb-4">Revenue vs Expense Trend</h3>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={plBarData} margin={{ top: 5, right: 10, left: 10, bottom: 5 }} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
              <XAxis
                dataKey="name"
                tick={{ fontSize: 11, fill: "#94A3B8" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 11, fill: "#94A3B8" }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
              />
              <Tooltip
                content={({ active, payload, label }) => {
                  if (active && payload && payload.length) {
                    return (
                      <div className="bg-[#0F172A] text-white px-3 py-2 rounded-lg text-xs shadow-xl">
                        <p className="text-slate-400 mb-1">{label}</p>
                        {payload.map((p) => (
                          <p key={p.dataKey as string} className="font-medium">
                            {p.dataKey === "revenue" ? "Revenue" : "Expense"}: ${((p.value as number) / 1000).toFixed(1)}k
                          </p>
                        ))}
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Bar dataKey="revenue" fill="#10B981" radius={[4, 4, 0, 0]} />
              <Bar dataKey="expense" fill="#EF4444" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
          <div className="flex items-center gap-4 mt-2">
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded bg-green-500" />
              <span className="text-xs text-slate-500">Revenue</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded bg-red-500" />
              <span className="text-xs text-slate-500">Expense</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100">
          <h3 className="text-slate-700 text-sm font-medium">Accounts Receivable Ledger</h3>
          <p className="text-slate-400 text-xs mt-0.5">Outstanding and recent invoice payments</p>
        </div>
        <table className="w-full">
          <thead>
            <tr className="bg-slate-50">
              {["Invoice Ref", "Client", "Amount", "Due Date", "Aging", "Status"].map((h) => (
                <th key={h} className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {arEntries.map((entry) => (
              <tr key={entry.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-4 py-3 text-xs font-mono text-blue-600">{entry.id}</td>
                <td className="px-4 py-3 text-sm text-slate-700">{entry.client}</td>
                <td className="px-4 py-3 text-sm font-medium text-slate-900">{fmt(entry.amount)}</td>
                <td className="px-4 py-3 text-xs text-slate-500">{entry.due}</td>
                <td className="px-4 py-3 text-xs text-slate-500">{entry.age}</td>
                <td className="px-4 py-3">
                  <span
                    className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                      entry.status === "Paid"
                        ? "bg-green-50 text-green-700"
                        : entry.status === "Pending"
                        ? "bg-amber-50 text-amber-700"
                        : "bg-red-50 text-red-700"
                    }`}
                  >
                    {entry.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100">
          <h3 className="text-slate-700 text-sm font-medium">General Ledger — Recent Entries</h3>
        </div>
        <table className="w-full">
          <thead>
            <tr className="bg-slate-50">
              {["Date", "Reference", "Description", "Debit", "Credit", "Account"].map((h) => (
                <th key={h} className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {ledgerEntries.map((entry, i) => (
              <tr key={i} className="hover:bg-slate-50 transition-colors">
                <td className="px-4 py-3 text-xs text-slate-500">{entry.date}</td>
                <td className="px-4 py-3 text-xs font-mono text-slate-600">{entry.ref}</td>
                <td className="px-4 py-3 text-sm text-slate-700">{entry.description}</td>
                <td className="px-4 py-3 text-sm font-medium text-red-500">
                  {entry.dr ? `$${entry.dr}` : "—"}
                </td>
                <td className="px-4 py-3 text-sm font-medium text-green-500">
                  {entry.cr ? `$${entry.cr}` : "—"}
                </td>
                <td className="px-4 py-3 text-xs text-slate-500">{entry.account}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
