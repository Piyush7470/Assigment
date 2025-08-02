'use client';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { SalesData } from '@/types/sales';

interface SalesBarChartProps {
  data: SalesData[];
  selectedYears: string[];
}

export function SalesBarChart({ data, selectedYears }: SalesBarChartProps) {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
    }).format(value);
  };

  return (
    <ResponsiveContainer width="100%" height={400}>
      <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis tickFormatter={formatCurrency} />
        <Tooltip formatter={(value: number) => formatCurrency(value)} />
        <Legend />
        {selectedYears.includes('2024') && (
          <Bar dataKey="sales2024" fill="#3b82f6" name="2024 Sales" />
        )}
        {selectedYears.includes('2023') && (
          <Bar dataKey="sales2023" fill="#10b981" name="2023 Sales" />
        )}
        {selectedYears.includes('2022') && (
          <Bar dataKey="sales2022" fill="#f59e0b" name="2022 Sales" />
        )}
      </BarChart>
    </ResponsiveContainer>
  );
}