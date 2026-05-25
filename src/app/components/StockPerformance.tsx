import { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { TrendingUp, TrendingDown, X, ExternalLink } from "lucide-react";

interface Stock {
  ticker: string;
  name: string;
  shares: number;
  purchasePrice: number;
  currentPrice: number;
  dailyChange: number;
  unrealizedGain: number;
  color: string;
}

const stocks: Stock[] = [
  {
    ticker: "AAPL",
    name: "Apple Inc.",
    shares: 1000,
    purchasePrice: 155.0,
    currentPrice: 195.5,
    dailyChange: 1.2,
    unrealizedGain: 40500,
    color: "#3B82F6",
  },
  {
    ticker: "MSFT",
    name: "Microsoft Corp.",
    shares: 400,
    purchasePrice: 280.0,
    currentPrice: 425.2,
    dailyChange: 0.8,
    unrealizedGain: 58080,
    color: "#10B981",
  },
  {
    ticker: "TSLA",
    name: "Tesla Inc.",
    shares: 400,
    purchasePrice: 220.0,
    currentPrice: 268.4,
    dailyChange: -0.5,
    unrealizedGain: 19360,
    color: "#EF4444",
  },
  {
    ticker: "VTI",
    name: "Vanguard Total Market ETF",
    shares: 160,
    purchasePrice: 200.0,
    currentPrice: 242.8,
    dailyChange: 0.3,
    unrealizedGain: 6848,
    color: "#8B5CF6",
  },
];

function generate30DayData(base: number, ticker: string) {
  const seed: Record<string, number[]> = {
    AAPL: [188, 189, 191, 190, 192, 193, 191, 194, 193, 195, 194, 196, 195, 197, 196, 194, 195, 196, 197, 195, 196, 197, 196, 195, 196, 197, 195, 196, 195, 195.5],
    MSFT: [410, 412, 411, 413, 415, 414, 416, 415, 417, 418, 416, 419, 420, 418, 421, 422, 420, 423, 422, 424, 423, 425, 424, 426, 425, 424, 425, 424, 425, 425.2],
    TSLA: [275, 272, 274, 271, 269, 270, 268, 271, 273, 270, 269, 267, 268, 270, 269, 267, 268, 265, 267, 269, 268, 270, 267, 268, 269, 267, 268, 267, 269, 268.4],
    VTI: [234, 235, 236, 237, 236, 238, 239, 238, 240, 241, 240, 241, 242, 241, 243, 242, 244, 243, 242, 243, 244, 242, 243, 244, 243, 244, 243, 242, 243, 242.8],
  };
  const prices = seed[ticker] || Array.from({ length: 30 }, (_, i) => base + Math.sin(i * 0.3) * 5);
  return prices.map((price, i) => ({
    day: `Apr ${i + 26 <= 30 ? i + 26 : i - 4}`,
    price,
  }));
}

const fmt = (n: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(n);

const fmtK = (n: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);

const totalUnrealized = stocks.reduce((sum, s) => sum + s.unrealizedGain, 0);

export function StockPerformance() {
  const [selectedStock, setSelectedStock] = useState<Stock | null>(null);

  return (
    <div className="p-8 space-y-6 min-h-full">
      <div>
        <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Client Holdings</p>
        <h1 className="text-2xl font-semibold text-slate-900">Stock Performance Tracking</h1>
        <p className="text-sm text-slate-500 mt-1">Alexander & Eleanor Sterling · Live Market Data</p>
      </div>

      <div className="grid grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-5 border border-slate-100 shadow-sm">
          <p className="text-xs text-slate-500 uppercase tracking-wider">Total Unrealized Gain</p>
          <p className="text-2xl font-semibold text-green-500 mt-1">+{fmtK(totalUnrealized)}</p>
          <p className="text-xs text-slate-400 mt-1">Across all positions</p>
        </div>
        {[
          { label: "Positions", value: "4", sub: "Active holdings" },
          { label: "Best Performer", value: "MSFT", sub: "+51.9% total return" },
          { label: "Daily P&L", value: "+$4,812", sub: "Net today" },
        ].map((card) => (
          <div key={card.label} className="bg-white rounded-xl p-5 border border-slate-100 shadow-sm">
            <p className="text-xs text-slate-500 uppercase tracking-wider">{card.label}</p>
            <p className="text-2xl font-semibold text-slate-900 mt-1">{card.value}</p>
            <p className="text-xs text-slate-400 mt-1">{card.sub}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100">
          <h3 className="text-slate-700 text-sm font-medium">Watchlist & Holdings</h3>
          <p className="text-slate-400 text-xs mt-0.5">Click a row to view 30-day performance chart</p>
        </div>
        <table className="w-full">
          <thead>
            <tr className="bg-slate-50">
              {["Ticker", "Name", "Shares", "Purchase Price", "Current Price", "Daily Change", "Unrealized Gain", "Total Return"].map(
                (h) => (
                  <th
                    key={h}
                    className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider"
                  >
                    {h}
                  </th>
                )
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {stocks.map((stock) => {
              const totalReturn =
                ((stock.currentPrice - stock.purchasePrice) / stock.purchasePrice) * 100;
              return (
                <tr
                  key={stock.ticker}
                  onClick={() => setSelectedStock(stock)}
                  className="hover:bg-slate-50 cursor-pointer transition-colors"
                >
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs font-bold"
                        style={{ backgroundColor: stock.color }}
                      >
                        {stock.ticker[0]}
                      </div>
                      <span className="font-semibold text-slate-900 text-sm">{stock.ticker}</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-sm text-slate-600">{stock.name}</td>
                  <td className="px-4 py-4 text-sm text-slate-700">{stock.shares.toLocaleString()}</td>
                  <td className="px-4 py-4 text-sm text-slate-600">{fmt(stock.purchasePrice)}</td>
                  <td className="px-4 py-4 text-sm font-medium text-slate-900">
                    {fmt(stock.currentPrice)}
                  </td>
                  <td className="px-4 py-4">
                    <span
                      className={`flex items-center gap-1 text-sm font-medium ${
                        stock.dailyChange >= 0 ? "text-green-500" : "text-red-500"
                      }`}
                    >
                      {stock.dailyChange >= 0 ? (
                        <TrendingUp size={13} />
                      ) : (
                        <TrendingDown size={13} />
                      )}
                      {stock.dailyChange >= 0 ? "+" : ""}
                      {stock.dailyChange}%
                    </span>
                  </td>
                  <td className="px-4 py-4 text-sm font-medium text-green-500">
                    +{fmtK(stock.unrealizedGain)}
                  </td>
                  <td className="px-4 py-4">
                    <span className="text-sm font-medium text-blue-500">
                      +{totalReturn.toFixed(1)}%
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {selectedStock && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden">
            <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold"
                  style={{ backgroundColor: selectedStock.color }}
                >
                  {selectedStock.ticker[0]}
                </div>
                <div>
                  <p className="font-semibold text-slate-900">{selectedStock.ticker}</p>
                  <p className="text-xs text-slate-500">{selectedStock.name}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <p className="text-xl font-semibold text-slate-900">
                    {fmt(selectedStock.currentPrice)}
                  </p>
                  <span
                    className={`text-xs font-medium ${
                      selectedStock.dailyChange >= 0 ? "text-green-500" : "text-red-500"
                    }`}
                  >
                    {selectedStock.dailyChange >= 0 ? "+" : ""}
                    {selectedStock.dailyChange}% today
                  </span>
                </div>
                <button
                  onClick={() => setSelectedStock(null)}
                  className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center hover:bg-slate-200 transition-colors"
                >
                  <X size={16} className="text-slate-600" />
                </button>
              </div>
            </div>

            <div className="p-6">
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="bg-slate-50 rounded-xl p-4">
                  <p className="text-xs text-slate-500">Shares Held</p>
                  <p className="text-lg font-semibold text-slate-900 mt-1">
                    {selectedStock.shares.toLocaleString()}
                  </p>
                </div>
                <div className="bg-slate-50 rounded-xl p-4">
                  <p className="text-xs text-slate-500">Cost Basis</p>
                  <p className="text-lg font-semibold text-slate-900 mt-1">
                    {fmt(selectedStock.purchasePrice)}
                  </p>
                </div>
                <div className="bg-green-50 rounded-xl p-4">
                  <p className="text-xs text-green-600">Unrealized Gain</p>
                  <p className="text-lg font-semibold text-green-600 mt-1">
                    +{fmtK(selectedStock.unrealizedGain)}
                  </p>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-3">
                  <p className="text-sm font-medium text-slate-700">30-Day Performance</p>
                  <span className="text-xs text-slate-400 flex items-center gap-1">
                    <ExternalLink size={11} /> Simulated market data
                  </span>
                </div>
                <ResponsiveContainer width="100%" height={200}>
                  <LineChart
                    data={generate30DayData(selectedStock.currentPrice, selectedStock.ticker)}
                    margin={{ top: 5, right: 5, left: 5, bottom: 5 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
                    <XAxis
                      dataKey="day"
                      tick={{ fontSize: 10, fill: "#94A3B8" }}
                      axisLine={false}
                      tickLine={false}
                      interval={4}
                    />
                    <YAxis
                      tick={{ fontSize: 10, fill: "#94A3B8" }}
                      axisLine={false}
                      tickLine={false}
                      tickFormatter={(v) => `$${v.toFixed(0)}`}
                      width={50}
                    />
                    <Tooltip
                      content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                          return (
                            <div className="bg-[#0F172A] text-white px-3 py-2 rounded-lg text-xs shadow-xl">
                              <p className="text-slate-400">{(payload[0].payload as {day: string}).day}</p>
                              <p className="font-semibold text-blue-300">
                                ${(payload[0].value as number).toFixed(2)}
                              </p>
                            </div>
                          );
                        }
                        return null;
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="price"
                      stroke={selectedStock.color}
                      strokeWidth={2}
                      dot={false}
                      activeDot={{ r: 4, fill: selectedStock.color, strokeWidth: 0 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
