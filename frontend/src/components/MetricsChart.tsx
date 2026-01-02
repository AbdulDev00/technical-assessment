"use client";

import { TimeSeriesData } from "../../api/mock-data";
import { useMemo } from "react";

interface MetricsChartProps {
  data: TimeSeriesData[];
}

export default function MetricsChart({ data }: MetricsChartProps) {
  const max = useMemo(() => Math.max(...data.map((d) => d.value), 1), [data]);
  const min = useMemo(() => Math.min(...data.map((d) => d.value), 0), [data]);
  
  const height = 200;
  const width = 800;
  const padding = 40;

  const points = useMemo(() => {
    return data.map((d, i) => {
      const x = (i / (data.length - 1)) * (width - padding * 2) + padding;
      const y = height - ((d.value - min) / (max - min)) * (height - padding * 2) - padding;
      return { x, y };
    });
  }, [data, max, min]);

  const pathData = useMemo(() => {
    if (points.length === 0) return "";
    return `M ${points[0].x} ${points[0].y} ` + 
      points.slice(1).map(p => `L ${p.x} ${p.y}`).join(" ");
  }, [points]);

  const areaData = useMemo(() => {
    if (points.length === 0) return "";
    return `${pathData} L ${points[points.length-1].x} ${height - padding} L ${points[0].x} ${height - padding} Z`;
  }, [pathData, points]);

  return (
    <div className="dashboard-card overflow-hidden">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-white font-semibold text-lg">Performance Metrics</h3>
          <p className="text-white/40 text-sm">Real-time data stream</p>
        </div>
        <div className="flex items-center gap-2">
           <span className="w-3 h-3 rounded-full bg-blue-500 animate-pulse" />
           <span className="text-blue-400 text-xs font-mono uppercase">Live</span>
        </div>
      </div>

      <div className="relative w-full aspect-[4/1]">
        <svg 
          viewBox={`0 0 ${width} ${height}`} 
          className="w-full h-full overflow-visible"
        >
          {/* Grid Lines */}
          {[0, 0.25, 0.5, 0.75, 1].map((p) => {
            const y = height - p * (height - padding * 2) - padding;
            return (
              <line 
                key={p} 
                x1={padding} 
                y1={y} 
                x2={width - padding} 
                y2={y} 
                stroke="rgba(255,255,255,0.05)" 
                strokeWidth="1" 
              />
            );
          })}

          {/* Area Gradient */}
          <defs>
            <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
            </linearGradient>
          </defs>

          <path d={areaData} fill="url(#chartGradient)" />
          <path 
            d={pathData} 
            fill="none" 
            stroke="#3b82f6" 
            strokeWidth="3" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
          />

          {/* Data Points */}
          {points.map((p, i) => (
            <circle 
              key={i} 
              cx={p.x} 
              cy={p.y} 
              r="4" 
              className="fill-blue-500 stroke-black stroke-2 hover:r-6 transition-all cursor-pointer" 
            />
          ))}
        </svg>
      </div>

      <div className="flex justify-between mt-4 px-10">
        {data.filter((_, i) => i % Math.ceil(data.length / 6) === 0).map((d, i) => (
          <span key={i} className="text-white/30 text-[10px] uppercase font-mono">
            {new Date(d.timestamp).toLocaleTimeString("en-US", { hour: '2-digit', minute: '2-digit' })}
          </span>
        ))}
      </div>
    </div>
  );
}
