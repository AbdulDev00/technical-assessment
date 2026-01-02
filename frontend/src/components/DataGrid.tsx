import { TimeSeriesData } from "../../api/mock-data";
import { cn, formatDate } from "@/lib/utils";
import { TrendingDown, TrendingUp } from "lucide-react";

interface DataGridProps {
  data: TimeSeriesData[];
}

export default function DataGrid({ data }: DataGridProps) {
  return (
    <div className="dashboard-card overflow-hidden">
      <div className="mb-6">
        <h3 className="text-white font-semibold text-lg">Detailed Log</h3>
        <p className="text-white/40 text-sm">Historical metric analysis</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-white/5 text-white/40 text-xs uppercase tracking-wider">
              <th className="pb-4 font-medium">Timestamp</th>
              <th className="pb-4 font-medium">Value</th>
              <th className="pb-4 font-medium">Status</th>
              <th className="pb-4 font-medium text-right">Drift</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {data.slice().reverse().map((item, i) => {
              const previous = data[data.length - 1 - i - 1];
              const diff = previous ? item.value - previous.value : 0;
              const isUp = diff >= 0;

              return (
                <tr 
                  key={item.timestamp} 
                  className="group border-b border-white/5 hover:bg-white/[0.02] transition-colors"
                >
                  <td className="py-4 text-white/70">
                    {formatDate(item.timestamp)}
                  </td>
                  <td className="py-4 font-mono text-white">
                    {item.value.toFixed(2)}
                  </td>
                  <td className="py-4">
                    <span className={cn(
                      "px-2 py-1 rounded text-[10px] font-bold uppercase",
                      item.value > 100 ? "bg-amber-500/10 text-amber-500" : "bg-emerald-500/10 text-emerald-500"
                    )}>
                      {item.value > 100 ? "High Load" : "Normal"}
                    </span>
                  </td>
                  <td className="py-4 text-right">
                    <div className={cn(
                      "flex items-center justify-end gap-1 font-mono text-xs",
                      isUp ? "text-emerald-400" : "text-rose-400"
                    )}>
                      {isUp ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                      {Math.abs(diff).toFixed(1)}%
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
