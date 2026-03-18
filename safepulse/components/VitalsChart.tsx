'use client';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

interface Props {
  data: { time: string; value: number }[];
  color: string;
  label: string;
}

export default function VitalsChart({ data, color, label }: Props) {
  const gradId = `grad-${color.replace('#', '')}`;

  return (
    <div
      style={{
        background: 'rgba(255,255,255,0.03)',
        border: '1px solid rgba(255,255,255,0.06)',
        borderRadius: 20,
        padding: '16px',
      }}
    >
      <p style={{ fontSize: 12, fontWeight: 500, color: '#86868b', marginBottom: 14, letterSpacing: '-0.01em' }}>
        {label}
      </p>
      <ResponsiveContainer width="100%" height={72}>
        <AreaChart data={data} margin={{ top: 2, right: 0, left: -28, bottom: 0 }}>
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%"   stopColor={color} stopOpacity={0.25} />
              <stop offset="100%" stopColor={color} stopOpacity={0}    />
            </linearGradient>
          </defs>
          <XAxis
            dataKey="time"
            tick={{ fontSize: 9, fill: '#3a3a3c', fontWeight: 500 }}
            axisLine={false} tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 9, fill: '#3a3a3c', fontWeight: 500 }}
            axisLine={false} tickLine={false}
          />
          <Tooltip
            contentStyle={{
              background: 'rgba(18,18,20,0.95)',
              border: `1px solid ${color}30`,
              borderRadius: 12,
              fontSize: 12,
              fontWeight: 600,
              letterSpacing: '-0.01em',
              boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
            }}
            labelStyle={{ color: '#86868b', fontSize: 11 }}
            itemStyle={{ color }}
            cursor={{ stroke: `${color}30`, strokeWidth: 1 }}
          />
          <Area
            type="monotone"
            dataKey="value"
            stroke={color}
            strokeWidth={1.5}
            fill={`url(#${gradId})`}
            dot={false}
            activeDot={{ r: 4, fill: color, strokeWidth: 0, filter: `drop-shadow(0 0 4px ${color})` }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
