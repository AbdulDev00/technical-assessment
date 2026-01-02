import { Suspense } from "react";
import { fetchMetrics } from "../../api/mock-data";
import StatusCards from "../components/StatusCards";
import MetricsChart from "../components/MetricsChart";
import DataGrid from "../components/DataGrid";
import Loading from "../components/Loading";
import ErrorBoundary from "../components/ErrorBoundary";
import { Activity, LayoutDashboard, Settings, User } from "lucide-react";

async function DashboardContent() {
  const metrics = await fetchMetrics("day");

  return (
    <div className="space-y-8 animate-in fade-in duration-1000">
      <StatusCards />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <MetricsChart data={metrics} />
        </div>
        <div className="lg:col-span-1">
          <DataGrid data={metrics.slice(-10)} />
        </div>
      </div>
    </div>
  );
}

export default function Dashboard() {
  return (
    <main className="flex min-h-screen bg-black">
      {/* Sidebar - Desktop Only */}
      <aside className="hidden md:flex flex-col w-64 border-r border-white/5 bg-black/50 backdrop-blur-xl p-6">
        <div className="flex items-center gap-3 mb-12 px-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <Activity className="text-white w-5 h-5" />
          </div>
          <span className="text-white font-bold tracking-tight">VortexX</span>
        </div>

        <nav className="space-y-2">
          {[
            { icon: LayoutDashboard, label: "Overview", active: true },
            { icon: Activity, label: "Analytics" },
            { icon: Settings, label: "Settings" },
          ].map((item) => (
            <button
              key={item.label}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                item.active 
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20" 
                  : "text-white/40 hover:bg-white/5 hover:text-white"
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium text-sm">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="mt-auto pt-6 border-t border-white/5">
          <div className="flex items-center gap-3 px-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-600 to-emerald-500 p-[2px]">
              <div className="w-full h-full rounded-full bg-black flex items-center justify-center overflow-hidden">
                <User className="text-white/40 w-6 h-6" />
              </div>
            </div>
            <div>
              <p className="text-white text-sm font-semibold">Specialist</p>
              <p className="text-white/40 text-xs">Admin Account</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-20 border-b border-white/5 flex items-center justify-between px-8 bg-black/50 backdrop-blur-md sticky top-0 z-10">
          <h1 className="text-white font-semibold text-xl tracking-tight">System Dashboard</h1>
          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-white/40 text-[10px] uppercase font-bold tracking-widest">Global Status</p>
              <p className="text-emerald-400 text-xs font-semibold">Operational</p>
            </div>
          </div>
        </header>

        <div className="p-8 max-w-[1600px] w-full mx-auto">
          <ErrorBoundary>
            <Suspense fallback={<Loading />}>
              <DashboardContent />
            </Suspense>
          </ErrorBoundary>
        </div>
      </div>
    </main>
  );
}
