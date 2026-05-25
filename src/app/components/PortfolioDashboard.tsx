import {
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { TrendingUp, Clock, RefreshCw, Receipt, ArrowUpRight } from "lucide-react";
import type { View } from "../App";

const allocationData = [
  { name: "Equities", value: 60, amount: 3252000, color: "#3B82F6" },
  { name: "Fixed Income", value: 25, amount: 1355000, color: "#10B981" },
  { name: "Cash", value: 10, amount: 542000, color: "#F59E0B" },
  { name: "Real Estate", value: 5, amount: 271000, color: "#8B5CF6" },
];

const growthData = [
  { month: "Jun '25", value: 4200000 },
  { month: "Jul", value: 4350000 },
  { month: "Aug", value: 4280000 },
  { month: "Sep", value: 4450000 },
  { month: "Oct", value: 4620000 },
  { month: "Nov", value: 4580000 },
  { month: "Dec", value: 4710000 },
  { month: "Jan '26", value: 4850000 },
  { month: "Feb", value: 4920000 },
  { month: "Mar", value: 5100000 },
  { month: "Apr", value: 5250000 },
  { month: "May", value: 5420000 },
];

const recentActivity = [
  {
    id: 1,
    type: "dividend",
    description: "Dividend Payout: AAPL",
    amount: "+$450",
    time: "Today, 9:15 AM",
    positive: true,
  },
  {
    id: 2,
    type: "rebalance",
    description: "Rebalancing Executed",
    amount: "",
    time: "Today, 7:00 AM",
    positive: null,
  },
  {
    id: 3,
    type: "fee",
    description: "AUM Fee Deducted",
    amount: "-$4,516.66",
    time: "May 24, 8:00 AM",
    positive: false,
  },
  {
    id: 4,
    type: "dividend",
    description: "Dividend Payout: VTI",
    amount: "+$320",
    time: "May 22, 9:00 AM",
    positive: true,
  },
];

const fmt = (n: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);

const ChartTooltip = ({ active, payload }: { active?: boolean; payload?: { payload: { month: string }; value: number }[] }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#0F172A] text-white px-3 py-2 rounded-lg text-xs shadow-xl">
        <p className="text-slate-400">{payload[0].payload.month}</p>
        <p className="font-semibold text-blue-300">{fmt(payload[0].value)}</p>
      </div>
    );
  }
  return null;
};

interface Props {
  onNavigate: (view: View) => void;
}

export function PortfolioDashboard({ onNavigate }: Props) {
  return (
    <div className="p-8 space-y-6 min-h-full">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Private Client Account</p>
          <h1 className="text-2xl font-semibold text-slate-900">
            Alexander & Eleanor Sterling
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Account #STE-20240118 · High-Net-Worth Individual
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-400 bg-white px-3 py-2 rounded-lg border border-slate-200 shadow-sm">
          <RefreshCw size={12} />
          <span>Updated May 25, 2026 · 10:32 AM</span>
        </div>
      </div>

      <div className="grid grid-cols-5 gap-4">
        <div className="bg-[#0F172A] rounded-xl p-5 col-span-1">
          <p className="text-slate-400 text-xs uppercase tracking-wider">Total Net Worth</p>
          <p className="text-white text-3xl font-semibold mt-2">$5.42M</p>
          <div className="flex items-center gap-1 mt-2">
            <TrendingUp size={12} className="text-green-400" />
            <span className="text-green-400 text-xs">+$1.22M YoY (+29.0%)</span>
          </div>
          <div className="mt-4 pt-4 border-t border-white/10">
            <p className="text-slate-500 text-xs">Benchmark</p>
            <p className="text-slate-300 text-xs mt-1">S&P 500: +18.4%</p>
            <p className="text-green-400 text-xs">Outperforming by +10.6%</p>
          </div>
        </div>

        {allocationData.map((item) => (
          <div key={item.name} className="bg-white rounded-xl p-5 border border-slate-100 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <div
                className="w-2.5 h-2.5 rounded-full"
                style={{ backgroundColor: item.color }}
              />
              <p className="text-xs text-slate-500">{item.name}</p>
            </div>
            <p className="text-slate-900 text-xl font-semibold">{fmt(item.amount)}</p>
            <div className="mt-2">
              <div className="w-full bg-slate-100 rounded-full h-1.5">
                <div
                  className="h-1.5 rounded-full"
                  style={{ width: `${item.value}%`, backgroundColor: item.color }}
                />
              </div>
              <p className="text-slate-400 text-xs mt-1">{item.value}% of portfolio</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-5 gap-4">
        <div className="col-span-2 bg-white rounded-xl p-6 border border-slate-100 shadow-sm">
          <h3 className="text-slate-700 text-sm font-medium mb-1">Asset Allocation</h3>
          <p className="text-slate-400 text-xs mb-4">As of May 25, 2026</p>
          <div className="relative">
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={allocationData}
                  cx="50%"
                  cy="50%"
                  innerRadius={68}
                  outerRadius={95}
                  paddingAngle={3}
                  dataKey="value"
                  startAngle={90}
                  endAngle={-270}
                >
                  {allocationData.map((entry, index) => (
                    <Cell key={index} fill={entry.color} strokeWidth={0} />
                  ))}
                </Pie>
                <Tooltip
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const d = payload[0].payload as typeof allocationData[0];
                      return (
                        <div className="bg-white border border-slate-200 shadow-lg px-3 py-2 rounded-lg text-xs">
                          <p className="font-medium text-slate-700">{d.name}</p>
                          <p className="text-slate-500">
                            {d.value}% · {fmt(d.amount)}
                          </p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="text-center">
                <p className="text-2xl font-semibold text-slate-900">$5.42M</p>
                <p className="text-xs text-slate-400">Total AUM</p>
              </div>
            </div>
          </div>

          <div className="space-y-2.5 mt-2">
            {allocationData.map((item) => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-xs text-slate-600">{item.name}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-slate-400">{fmt(item.amount)}</span>
                  <span
                    className="text-xs font-medium w-8 text-right"
                    style={{ color: item.color }}
                  >
                    {item.value}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="col-span-3 bg-white rounded-xl p-6 border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-1">
            <h3 className="text-slate-700 text-sm font-medium">Portfolio Growth YoY</h3>
            <span className="text-xs bg-green-50 text-green-600 px-2.5 py-1 rounded-full font-medium">
              +29.0% ↑
            </span>
          </div>
          <p className="text-slate-400 text-xs mb-4">Jun 2025 – May 2026</p>
          <ResponsiveContainer width="100%" height={248}>
            <LineChart data={growthData} margin={{ top: 5, right: 10, left: 10, bottom: 5 }}>
              <defs>
                <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#3B82F6" />
                  <stop offset="100%" stopColor="#6366F1" />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
              <XAxis
                dataKey="month"
                tick={{ fontSize: 10, fill: "#94A3B8" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 10, fill: "#94A3B8" }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => `$${(v / 1000000).toFixed(1)}M`}
                domain={[3900000, 5700000]}
                width={55}
              />
              <Tooltip content={<ChartTooltip />} />
              <Line
                type="monotone"
                dataKey="value"
                stroke="url(#lineGrad)"
                strokeWidth={2.5}
                dot={false}
                activeDot={{ r: 5, fill: "#3B82F6", strokeWidth: 0 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white rounded-xl p-6 border border-slate-100 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-slate-700 text-sm font-medium">Recent Activity</h3>
          <button
            onClick={() => onNavigate("billing")}
            className="text-xs text-blue-500 hover:text-blue-600 flex items-center gap-1"
          >
            View Billing <ArrowUpRight size={12} />
          </button>
        </div>
        <div className="divide-y divide-slate-50">
          {recentActivity.map((activity) => (
            <div
              key={activity.id}
              className="flex items-center justify-between py-3 first:pt-0 last:pb-0"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                    activity.type === "dividend"
                      ? "bg-green-50"
                      : activity.type === "rebalance"
                      ? "bg-blue-50"
                      : "bg-red-50"
                  }`}
                >
                  {activity.type === "dividend" && (
                    <TrendingUp size={14} className="text-green-500" />
                  )}
                  {activity.type === "rebalance" && (
                    <RefreshCw size={14} className="text-blue-500" />
                  )}
                  {activity.type === "fee" && (
                    <Receipt size={14} className="text-red-400" />
                  )}
                </div>
                <div>
                  <p className="text-sm text-slate-700">{activity.description}</p>
                  <div className="flex items-center gap-1 mt-0.5">
                    <Clock size={10} className="text-slate-400" />
                    <span className="text-xs text-slate-400">{activity.time}</span>
                  </div>
                </div>
              </div>
              {activity.amount && (
                <span
                  className={`text-sm font-medium ${
                    activity.positive === true
                      ? "text-green-500"
                      : activity.positive === false
                      ? "text-red-500"
                      : "text-slate-500"
                  }`}
                >
                  {activity.amount}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
