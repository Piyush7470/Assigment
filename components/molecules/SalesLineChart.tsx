'use client';

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { SalesData } from '@/types/sales';

interface SalesLineChartProps {
  data: SalesData[];
  selectedYears: string[];
}

export function SalesLineChart({ data, selectedYears }: SalesLineChartProps) {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
    }).format(value);
  };

  return (
    <ResponsiveContainer width="100%" height={400}>
      <LineChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis tickFormatter={formatCurrency} />
        <Tooltip formatter={(value: number) => formatCurrency(value)} />
        <Legend />
        {selectedYears.includes('2024') && (
          <Line
            type="monotone"
            dataKey="sales2024"
            stroke="#3b82f6"
            strokeWidth={3}
            name="2024 Sales"
            dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4 }}
          />
        )}
        {selectedYears.includes('2023') && (
          <Line
            type="monotone"
            dataKey="sales2023"
            stroke="#10b981"
            strokeWidth={3}
            name="2023 Sales"
            dot={{ fill: '#10b981', strokeWidth: 2, r: 4 }}
          />
        )}
        {selectedYears.includes('2022') && (
          <Line
            type="monotone"
            dataKey="sales2022"
            stroke="#f59e0b"
            strokeWidth={3}
            name="2022 Sales"
            dot={{ fill: '#f59e0b', strokeWidth: 2, r: 4 }}
          />
        )}
      </LineChart>
    </ResponsiveContainer>
  );
}