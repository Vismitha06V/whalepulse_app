'use client';

import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import type { VolumeDataPoint } from '@/lib/types';

interface VolumeChartProps {
  data: VolumeDataPoint[];
}

function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-[#0d0d14] border border-[#1a1a2e] rounded-lg px-3 py-2 text-xs shadow-xl">
      <p className="text-[#8888aa] mb-1">{label}</p>
      <p className="text-[#00d4ff] font-mono font-semibold">Volume: {payload[0]?.value?.toLocaleString()}M</p>
      {payload[1] && <p className="text-[#00ff88] font-mono">Outflow: {payload[1]?.value?.toLocaleString()}M</p>}
      {payload[2] && <p className="text-[#ff3366] font-mono">Inflow: {payload[2]?.value?.toLocaleString()}M</p>}
    </div>
  );
}

export default function VolumeChart({ data }: VolumeChartProps) {
  return (
    <div className="glass-card overflow-hidden h-full flex flex-col">
      <div className="px-4 py-3 border-b border-[#1a1a2e] flex items-center justify-between">
        <h2 className="text-sm font-semibold text-white uppercase tracking-wider">
          📊 24h Whale Volume
        </h2>
        <div className="flex items-center gap-3 text-[10px]">
          <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-[#00d4ff]" /><span className="text-[#8888aa]">Volume</span></div>
          <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-[#00ff88]" /><span className="text-[#8888aa]">Outflow</span></div>
          <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-[#ff3366]" /><span className="text-[#8888aa]">Inflow</span></div>
        </div>
      </div>

      <div className="flex-1 p-2 min-h-[280px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="volumeGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#00d4ff" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#00d4ff" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="outflowGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#00ff88" stopOpacity={0.2} />
                <stop offset="100%" stopColor="#00ff88" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="inflowGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ff3366" stopOpacity={0.2} />
                <stop offset="100%" stopColor="#ff3366" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1a1a2e" />
            <XAxis
              dataKey="time"
              tick={{ fill: '#4a4a6a', fontSize: 10 }}
              axisLine={{ stroke: '#1a1a2e' }}
              tickLine={false}
              interval={3}
            />
            <YAxis
              tick={{ fill: '#4a4a6a', fontSize: 10 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area type="monotone" dataKey="volume" stroke="#00d4ff" fill="url(#volumeGrad)" strokeWidth={2} />
            <Area type="monotone" dataKey="outflow" stroke="#00ff88" fill="url(#outflowGrad)" strokeWidth={1.5} />
            <Area type="monotone" dataKey="inflow" stroke="#ff3366" fill="url(#inflowGrad)" strokeWidth={1.5} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
