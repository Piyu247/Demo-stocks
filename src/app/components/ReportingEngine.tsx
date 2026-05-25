import { FileText, CheckCircle, Clock, RefreshCw, Download, Mail, Plus } from "lucide-react";
import type { View } from "../App";

interface ReportTemplate {
  id: string;
  name: string;
  type: string;
  lastGenerated: string;
  status: "generated" | "scheduled" | "draft";
  generatedBy: string;
  size: string;
}

const templates: ReportTemplate[] = [
  {
    id: "1",
    name: "Q2 Performance Review",
    type: "Performance",
    lastGenerated: "Generated Automatically on May 24, 2026",
    status: "generated",
    generatedBy: "System (Auto)",
    size: "2.4 MB",
  },
  {
    id: "2",
    name: "Tax Loss Harvesting Summary",
    type: "Tax",
    lastGenerated: "Generated on May 20, 2026",
    status: "generated",
    generatedBy: "John Doe",
    size: "1.1 MB",
  },
  {
    id: "3",
    name: "Annual Asset Allocation",
    type: "Allocation",
    lastGenerated: "Scheduled: Jun 1, 2026",
    status: "scheduled",
    generatedBy: "System (Auto)",
    size: "—",
  },
  {
    id: "4",
    name: "Monthly Fee Statement",
    type: "Billing",
    lastGenerated: "Generated on May 1, 2026",
    status: "generated",
    generatedBy: "System (Auto)",
    size: "0.8 MB",
  },
  {
    id: "5",
    name: "ESG Impact Summary",
    type: "Compliance",
    lastGenerated: "Draft — not yet generated",
    status: "draft",
    generatedBy: "John Doe",
    size: "—",
  },
];

const statusConfig = {
  generated: {
    label: "Generated",
    icon: CheckCircle,
    bg: "bg-green-50",
    text: "text-green-600",
    dot: "bg-green-500",
  },
  scheduled: {
    label: "Scheduled",
    icon: Clock,
    bg: "bg-amber-50",
    text: "text-amber-600",
    dot: "bg-amber-500",
  },
  draft: {
    label: "Draft",
    icon: RefreshCw,
    bg: "bg-slate-100",
    text: "text-slate-500",
    dot: "bg-slate-400",
  },
};

const typeColors: Record<string, string> = {
  Performance: "bg-blue-100 text-blue-700",
  Tax: "bg-purple-100 text-purple-700",
  Allocation: "bg-green-100 text-green-700",
  Billing: "bg-amber-100 text-amber-700",
  Compliance: "bg-red-100 text-red-700",
};

interface Props {
  onNavigate: (view: View) => void;
}

export function ReportingEngine({ onNavigate }: Props) {
  return (
    <div className="p-8 space-y-6 min-h-full">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Automation</p>
          <h1 className="text-2xl font-semibold text-slate-900">Automated Reporting Engine</h1>
          <p className="text-sm text-slate-500 mt-1">
            Schedule, generate, and distribute client reports automatically
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavigate("download")}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm text-slate-600 hover:bg-slate-50 transition-colors shadow-sm"
          >
            <Download size={14} />
            Download Center
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors shadow-sm">
            <Plus size={14} />
            New Report
          </button>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {[
          { label: "Reports Generated", value: "248", sub: "This quarter", color: "text-slate-900" },
          { label: "Auto-Generated", value: "91%", sub: "No manual input", color: "text-green-600" },
          { label: "Pending Review", value: "3", sub: "Require approval", color: "text-amber-600" },
          { label: "Emails Sent", value: "12", sub: "This month", color: "text-blue-600" },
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
            <h3 className="text-slate-700 text-sm font-medium">Report Templates</h3>
            <p className="text-slate-400 text-xs mt-0.5">
              Alexander & Eleanor Sterling · Account #STE-20240118
            </p>
          </div>
          <span className="text-xs bg-blue-50 text-blue-600 px-2.5 py-1 rounded-full">
            Auto-generation active
          </span>
        </div>

        <div className="divide-y divide-slate-50">
          {templates.map((template) => {
            const cfg = statusConfig[template.status];
            const StatusIcon = cfg.icon;
            return (
              <div
                key={template.id}
                className="flex items-center justify-between px-6 py-4 hover:bg-slate-50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center shrink-0">
                    <FileText size={18} className="text-slate-500" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-0.5">
                      <p className="text-sm font-medium text-slate-800">{template.name}</p>
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full font-medium ${typeColors[template.type]}`}
                      >
                        {template.type}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400">{template.lastGenerated}</p>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <p className="text-xs text-slate-500">Generated by</p>
                    <p className="text-xs font-medium text-slate-700 mt-0.5">{template.generatedBy}</p>
                  </div>
                  {template.size !== "—" && (
                    <div className="text-right">
                      <p className="text-xs text-slate-500">File size</p>
                      <p className="text-xs font-medium text-slate-700 mt-0.5">{template.size}</p>
                    </div>
                  )}
                  <span
                    className={`flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full ${cfg.bg} ${cfg.text}`}
                  >
                    <div className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
                    {cfg.label}
                  </span>
                  <div className="flex items-center gap-2">
                    {template.status === "generated" && (
                      <>
                        <button
                          onClick={() => onNavigate("download")}
                          className="p-2 rounded-lg hover:bg-slate-100 transition-colors"
                          title="Download"
                        >
                          <Download size={14} className="text-slate-500" />
                        </button>
                        <button className="p-2 rounded-lg hover:bg-slate-100 transition-colors" title="Email">
                          <Mail size={14} className="text-slate-500" />
                        </button>
                      </>
                    )}
                    {template.status === "draft" && (
                      <button className="px-3 py-1.5 text-xs bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                        Generate
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-[#0F172A] rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-white text-sm font-medium">Automation Schedule</p>
            <p className="text-slate-400 text-xs mt-0.5">Next run: June 1, 2026 at 04:00 AM</p>
          </div>
          <span className="flex items-center gap-1.5 text-xs text-green-400 bg-green-400/10 px-3 py-1.5 rounded-full">
            <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            Active
          </span>
        </div>
        <div className="grid grid-cols-3 gap-4">
          {[
            { name: "Daily Fee Statement", freq: "Daily · 4:00 AM", next: "May 26" },
            { name: "Monthly Allocation Report", freq: "Monthly · 1st", next: "Jun 1" },
            { name: "Q3 Performance Review", freq: "Quarterly · Jul 1", next: "Jul 1" },
          ].map((job) => (
            <div key={job.name} className="bg-white/5 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <RefreshCw size={13} className="text-blue-400" />
                <p className="text-white text-xs font-medium">{job.name}</p>
              </div>
              <p className="text-slate-400 text-xs">{job.freq}</p>
              <p className="text-slate-300 text-xs mt-1">Next: {job.next}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
