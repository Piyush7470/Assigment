'use client';

import { Card } from '@/components/atoms/Card';
import { ChartTypeSelector } from '@/components/molecules/ChartTypeSelector';
import { SalesBarChart } from '@/components/molecules/SalesBarChart';
import { SalesLineChart } from '@/components/molecules/SalesLineChart';
import { SalesPieChart } from '@/components/molecules/SalesPieChart';
import { ChartType, SalesData } from '@/types/sales';
import { getKagglePieChartData } from '@/data/kaggleSalesData';

interface SalesChartProps {
  data: SalesData[];
  chartType: ChartType;
  onChartTypeChange: (type: ChartType) => void;
  selectedYears: string[];
}

export function SalesChart({ 
  data, 
  chartType, 
  onChartTypeChange, 
  selectedYears 
}: SalesChartProps) {
  const renderChart = () => {
    switch (chartType) {
      case 'bar':
        return <SalesBarChart data={data} selectedYears={selectedYears} />;
      case 'line':
        return <SalesLineChart data={data} selectedYears={selectedYears} />;
      case 'pie':
        return <SalesPieChart data={getKagglePieChartData()} />;
      default:
        return <SalesBarChart data={data} selectedYears={selectedYears} />;
    }
  };

  return (
    <Card title="Sales Performance">
      <div className="space-y-4">
        <ChartTypeSelector 
          activeType={chartType} 
          onTypeChange={onChartTypeChange} 
        />
        {renderChart()}
      </div>
    </Card>
  );
}