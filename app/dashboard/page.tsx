'use client';

import { useState, useMemo, useEffect } from 'react';
import { DashboardLayout } from '@/components/templates/DashboardLayout';
import { StatisticsCards } from '@/components/organisms/StatisticsCards';
import { SalesChart } from '@/components/organisms/SalesChart';
import { FilterPanel } from '@/components/molecules/FilterPanel';
import { fetchKaggleSalesData, getKagglePieChartData, getKaggleAnalytics } from '@/data/kaggleSalesData';
import { ChartType, FilterConfig, SalesData } from '@/types/sales';

export default function DashboardPage() {
  const [chartType, setChartType] = useState<ChartType>('bar');
  const [salesData, setSalesData] = useState<SalesData[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterConfig, setFilterConfig] = useState<FilterConfig>({
    threshold: 0,
    selectedYears: ['2024', '2023', '2022'],
  });

  // Fetch Kaggle data on component mount
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const data = await fetchKaggleSalesData();
        setSalesData(data);
      } catch (error) {
        console.error('Error loading Kaggle data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const filteredData = useMemo(() => {
    return salesData.map(item => {
      const filteredItem = { ...item };
      
      // Apply threshold filter for each year
      if (!filterConfig.selectedYears.includes('2024') || item.sales2024 < filterConfig.threshold) {
        filteredItem.sales2024 = 0;
      }
      if (!filterConfig.selectedYears.includes('2023') || item.sales2023 < filterConfig.threshold) {
        filteredItem.sales2023 = 0;
      }
      if (!filterConfig.selectedYears.includes('2022') || item.sales2022 < filterConfig.threshold) {
        filteredItem.sales2022 = 0;
      }
      
      return filteredItem;
    });
  }, [filterConfig]);

  const handleFilterChange = (newConfig: FilterConfig) => {
    setFilterConfig(newConfig);
  };

  const sidebarContent = (
    <FilterPanel
      onFilterChange={handleFilterChange}
      initialConfig={filterConfig}
    />
  );

  if (loading) {
    return (
      <DashboardLayout sidebar={sidebarContent}>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading Kaggle sales data...</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout sidebar={sidebarContent}>
      <StatisticsCards data={salesData} />
      <SalesChart
        data={filteredData}
        chartType={chartType}
        onChartTypeChange={setChartType}
        selectedYears={filterConfig.selectedYears}
      />
    </DashboardLayout>
  );
}