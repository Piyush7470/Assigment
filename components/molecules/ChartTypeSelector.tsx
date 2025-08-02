'use client';

import { Button } from '@/components/atoms/Button';
import { ChartType } from '@/types/sales';
import { BarChart3, LineChart, PieChart } from 'lucide-react';

interface ChartTypeSelectorProps {
  activeType: ChartType;
  onTypeChange: (type: ChartType) => void;
}

export function ChartTypeSelector({ activeType, onTypeChange }: ChartTypeSelectorProps) {
  const chartTypes: { type: ChartType; icon: React.ReactNode; label: string }[] = [
    { type: 'bar', icon: <BarChart3 className="w-4 h-4" />, label: 'Bar Chart' },
    { type: 'line', icon: <LineChart className="w-4 h-4" />, label: 'Line Chart' },
    { type: 'pie', icon: <PieChart className="w-4 h-4" />, label: 'Pie Chart' },
  ];

  return (
    <div className="flex gap-2">
      {chartTypes.map(({ type, icon, label }) => (
        <Button
          key={type}
          variant={activeType === type ? 'primary' : 'outline'}
          size="sm"
          onClick={() => onTypeChange(type)}
          className="flex items-center gap-2"
        >
          {icon}
          {label}
        </Button>
      ))}
    </div>
  );
}