import React from 'react';

interface Props {
  title: string;
  value: string | number;
  icon?: string;
  change?: string;
}

export default function KPICard({ title, value, icon, change }: Props) {
  return (
    <div className="bg-surface rounded-xl p-5 shadow-sm border">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm text-text opacity-60">{title}</span>
        {icon && <span className="text-2xl">{icon}</span>}
      </div>
      <div className="text-2xl font-bold text-text">{value}</div>
      {change && <div className="text-xs mt-1 text-green-600">{change}</div>}
    </div>
  );
}
