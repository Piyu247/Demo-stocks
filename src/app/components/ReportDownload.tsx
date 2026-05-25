import { useState } from "react";
import { Download, Mail, CheckCircle, Eye, X, FileText, BarChart2, TrendingUp, DollarSign } from "lucide-react";

const emailLog = [
  {
    id: "1",
    recipient: "a.sterling@email.com",
    subject: "Q2 Performance Review — Sterling Portfolio",
    sentAt: "May 25, 2026 at 09:00 AM",
    status: "opened",
    openedAt: "May 25, 2026 at 09:14 AM",
  },
  {
    id: "2",
    recipient: "a.sterling@email.com",
    subject: "Monthly Fee Statement — May 2026",
    sentAt: "May 1, 2026 at 08:00 AM",
    status: "opened",
    openedAt: "May 1, 2026 at 10:22 AM",
  },
  {
    id: "3",
    recipient: "trust@harringtonfamily.com",
    subject: "Q1 Tax Loss Harvesting Summary",
    sentAt: "Apr 3, 2026 at 09:00 AM",
    status: "delivered",
    openedAt: null,
  },
  {
    id: "4",
    recipient: "partners@chencapital.com",
    subject: "Annual Asset Allocation — 2025",
    sentAt: "Jan 5, 2026 at 09:00 AM",
    status: "opened",
    openedAt: "Jan 5, 2026 at 11:45 AM",
  },
];

const reports = [
  { id: "1", name: "Q2 Performance Review", type: "Performance", date: "May 24, 2026", size: "2.4 MB" },
  { id: "2", name: "Tax Loss Harvesting Summary", type: "Tax", date: "May 20, 2026", size: "1.1 MB" },
  { id: "3", name: "Monthly Fee Statement — May", type: "Billing", date: "May 1, 2026", size: "0.8 MB" },
  { id: "4", name: "Annual Asset Allocation 2025", type: "Allocation", date: "Jan 5, 2026", size: "3.2 MB" },
];

const typeColors: Record<string, string> = {
  Performance: "bg-blue-100 text-blue-700",
  Tax: "bg-purple-100 text-purple-700",
  Billing: "bg-amber-100 text-amber-700",
  Allocation: "bg-green-100 text-green-700",
};

export function ReportDownload() {
  const [showPDF, setShowPDF] = useState(false);
  const [selectedReport, setSelectedReport] = useState(reports[0]);

  return (
    <div className="p-8 space-y-6 min-h-full">
      <div>
        <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Delivery</p>
        <h1 className="text-2xl font-semibold text-slate-900">Download & Email Reports</h1>
        <p className="text-sm text-slate-500 mt-1">
          Generate, download, and distribute client-facing reports
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100">
            <h3 className="text-slate-700 text-sm font-medium">Available Reports</h3>
            <p className="text-slate-400 text-xs mt-0.5">Alexander & Eleanor Sterling</p>
          </div>
          <div className="divide-y divide-slate-50">
            {reports.map((report) => (
              <div
                key={report.id}
                className={`flex items-center justify-between px-6 py-4 hover:bg-slate-50 transition-colors ${
                  selectedReport.id === report.id ? "bg-blue-50/50" : ""
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-slate-100 rounded-xl flex items-center justify-center shrink-0">
                    <FileText size={16} className="text-slate-500" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-800">{report.name}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className={`text-xs px-2 py-0.5 rounded-full ${typeColors[report.type]}`}>
                        {report.type}
                      </span>
                      <span className="text-xs text-slate-400">{report.date} · {report.size}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => { setSelectedReport(report); setShowPDF(true); }}
                    className="p-2 rounded-lg hover:bg-slate-200 transition-colors"
                    title="Preview"
                  >
                    <Eye size={14} className="text-slate-500" />
                  </button>
                  <button
                    onClick={() => { setSelectedReport(report); setShowPDF(true); }}
                    className="p-2 rounded-lg bg-blue-600 hover:bg-blue-700 transition-colors"
                    title="Download PDF"
                  >
                    <Download size={14} className="text-white" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h3 className="text-slate-700 text-sm font-medium">Email Delivery Log</h3>
              <p className="text-slate-400 text-xs mt-0.5">Sent reports and open tracking</p>
            </div>
            <button className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 text-white text-xs rounded-lg hover:bg-blue-700 transition-colors">
              <Mail size={13} />
              Send Report
            </button>
          </div>
          <div className="divide-y divide-slate-50">
            {emailLog.map((entry) => (
              <div key={entry.id} className="px-6 py-4 hover:bg-slate-50 transition-colors">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                      entry.status === "opened" ? "bg-green-50" : "bg-blue-50"
                    }`}>
                      {entry.status === "opened" ? (
                        <CheckCircle size={14} className="text-green-500" />
                      ) : (
                        <Mail size={14} className="text-blue-400" />
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-800">{entry.subject}</p>
                      <p className="text-xs text-slate-500 mt-0.5">To: {entry.recipient}</p>
                      <p className="text-xs text-slate-400 mt-0.5">Sent: {entry.sentAt}</p>
                      {entry.openedAt && (
                        <p className="text-xs text-green-600 mt-0.5">Opened: {entry.openedAt}</p>
                      )}
                    </div>
                  </div>
                  <span className={`text-xs font-medium px-2.5 py-1 rounded-full shrink-0 ${
                    entry.status === "opened"
                      ? "bg-green-50 text-green-700"
                      : "bg-blue-50 text-blue-700"
                  }`}>
                    {entry.status === "opened" ? "Opened" : "Delivered"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {showPDF && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-6">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50 shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-red-500 rounded-lg flex items-center justify-center">
                  <FileText size={16} className="text-white" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-800">{selectedReport.name}</p>
                  <p className="text-xs text-slate-500">PDF Preview · {selectedReport.size}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  <Download size={13} /> Download PDF
                </button>
                <button
                  onClick={() => setShowPDF(false)}
                  className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center hover:bg-slate-300 transition-colors"
                >
                  <X size={14} className="text-slate-600" />
                </button>
              </div>
            </div>

            <div className="overflow-y-auto flex-1 p-8 bg-white" style={{ fontFamily: "Georgia, serif" }}>
              <div className="max-w-lg mx-auto">
                <div className="flex items-center justify-between mb-6 pb-4 border-b-2 border-slate-900">
                  <div>
                    <p className="text-lg font-bold text-slate-900" style={{ fontFamily: "sans-serif" }}>WealthOS</p>
                    <p className="text-xs text-slate-500" style={{ fontFamily: "sans-serif" }}>Private Client Platform</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-slate-500" style={{ fontFamily: "sans-serif" }}>Generated: May 24, 2026</p>
                    <p className="text-xs text-slate-500" style={{ fontFamily: "sans-serif" }}>CONFIDENTIAL</p>
                  </div>
                </div>

                <h2 className="text-xl font-bold text-slate-900 mb-1" style={{ fontFamily: "sans-serif" }}>
                  {selectedReport.name}
                </h2>
                <p className="text-sm text-slate-600 mb-6" style={{ fontFamily: "sans-serif" }}>
                  Prepared for: Alexander & Eleanor Sterling · Account #STE-20240118
                </p>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  {[
                    { icon: DollarSign, label: "Total Portfolio Value", value: "$5,420,000", sub: "As of May 25, 2026" },
                    { icon: TrendingUp, label: "YTD Return", value: "+29.0%", sub: "vs S&P 500: +18.4%" },
                    { icon: BarChart2, label: "Total Unrealized Gain", value: "+$124,500", sub: "Equities position" },
                    { icon: FileText, label: "Advisory Fee (Q2)", value: "$13,549.98", sub: "1.0% AUM · Auto-billed" },
                  ].map((item) => (
                    <div key={item.label} className="bg-slate-50 rounded-lg p-3" style={{ fontFamily: "sans-serif" }}>
                      <p className="text-xs text-slate-500 uppercase tracking-wider">{item.label}</p>
                      <p className="text-base font-bold text-slate-900 mt-1">{item.value}</p>
                      <p className="text-xs text-slate-400">{item.sub}</p>
                    </div>
                  ))}
                </div>

                <div className="mb-5" style={{ fontFamily: "sans-serif" }}>
                  <p className="text-sm font-bold text-slate-800 mb-2 border-b border-slate-200 pb-1">Asset Allocation</p>
                  {[
                    { name: "Equities", pct: "60%", val: "$3,252,000", color: "#3B82F6" },
                    { name: "Fixed Income", pct: "25%", val: "$1,355,000", color: "#10B981" },
                    { name: "Cash", pct: "10%", val: "$542,000", color: "#F59E0B" },
                    { name: "Real Estate", pct: "5%", val: "$271,000", color: "#8B5CF6" },
                  ].map((item) => (
                    <div key={item.name} className="flex items-center justify-between py-1.5">
                      <div className="flex items-center gap-2">
                        <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                        <span className="text-sm text-slate-700">{item.name}</span>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="text-sm text-slate-500">{item.val}</span>
                        <span className="text-sm font-semibold text-slate-800 w-10 text-right">{item.pct}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="text-xs text-slate-400 pt-4 border-t border-slate-200" style={{ fontFamily: "sans-serif" }}>
                  <p>This report is generated automatically by WealthOS and is intended solely for the named recipient.</p>
                  <p className="mt-1">© 2026 WealthOS Inc. · Regulated by the SEC · FINRA Member Firm</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
