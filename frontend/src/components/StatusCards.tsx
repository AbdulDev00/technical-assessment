import { fetchStatus, StatusUpdate } from "../../api/mock-data";
import { cn } from "@/lib/utils";
import { Activity, AlertTriangle, CheckCircle2, XCircle } from "lucide-react";

export default async function StatusCards() {
  const statusUpdates = await fetchStatus();

  const iconMap: Record<StatusUpdate["status"], React.ReactNode> = {
    healthy: <CheckCircle2 className="w-5 h-5 text-emerald-400" />,
    warning: <AlertTriangle className="w-5 h-5 text-amber-400" />,
    error: <XCircle className="w-5 h-5 text-rose-400" />,
  };

  const statusColors: Record<StatusUpdate["status"], string> = {
    healthy: "text-emerald-400",
    warning: "text-amber-400",
    error: "text-rose-400",
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      {statusUpdates.map((update) => (
        <div key={update.id} className="dashboard-card flex items-start gap-4">
          <div className={cn(
            "p-2 rounded-lg bg-white/5",
            statusColors[update.status]
          )}>
            {iconMap[update.status]}
          </div>
          <div>
            <h3 className="text-white/60 text-sm font-medium mb-1 uppercase tracking-wider">
              System Update
            </h3>
            <p className="text-white font-semibold mb-1">
              {update.message}
            </p>
            <p className="text-white/40 text-xs">
              {new Date(update.timestamp).toLocaleTimeString()}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
