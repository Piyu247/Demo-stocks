import { useState } from "react";
import { Sidebar } from "./components/Sidebar";
import { PortfolioDashboard } from "./components/PortfolioDashboard";
import { StockPerformance } from "./components/StockPerformance";
import { ReportingEngine } from "./components/ReportingEngine";
import { BillingInvoices } from "./components/BillingInvoices";
import { Accounting } from "./components/Accounting";
import { AdminPanel } from "./components/AdminPanel";
import { ReportDownload } from "./components/ReportDownload";
import { RBAC } from "./components/RBAC";
import { AuditCompliance } from "./components/AuditCompliance";

export type View =
  | "admin"
  | "portfolio"
  | "stocks"
  | "reports"
  | "billing"
  | "accounting"
  | "download"
  | "rbac"
  | "audit";

export default function App() {
  const [activeView, setActiveView] = useState<View>("admin");

  const renderView = () => {
    switch (activeView) {
      case "admin":
        return <AdminPanel onNavigate={setActiveView} />;
      case "portfolio":
        return <PortfolioDashboard onNavigate={setActiveView} />;
      case "stocks":
        return <StockPerformance />;
      case "reports":
        return <ReportingEngine onNavigate={setActiveView} />;
      case "billing":
        return <BillingInvoices />;
      case "accounting":
        return <Accounting />;
      case "download":
        return <ReportDownload />;
      case "rbac":
        return <RBAC />;
      case "audit":
        return <AuditCompliance />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-100 overflow-hidden">
      <Sidebar activeView={activeView} onNavigate={setActiveView} />
      <main className="flex-1 overflow-auto">{renderView()}</main>
    </div>
  );
}
