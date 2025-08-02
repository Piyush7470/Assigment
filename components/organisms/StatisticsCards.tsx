import { Card } from '@/components/atoms/Card';
import { SalesData } from '@/types/sales';
import { TrendingUp, TrendingDown, DollarSign, Calendar, Package, Users } from 'lucide-react';
import { getKaggleAnalytics } from '@/data/kaggleSalesData';

interface StatisticsCardsProps {
  data: SalesData[];
}

export function StatisticsCards({ data }: StatisticsCardsProps) {
  const calculateTotal = (year: keyof SalesData) => {
    return data.reduce((sum, item) => sum + (item[year] as number), 0);
  };

  const total2024 = calculateTotal('sales2024');
  const total2023 = calculateTotal('sales2023');
  const total2022 = calculateTotal('sales2022');

  const growth2024vs2023 = ((total2024 - total2023) / total2023) * 100;
  const growth2023vs2022 = ((total2023 - total2022) / total2022) * 100;

  // Get Kaggle analytics
  const kaggleAnalytics = getKaggleAnalytics();

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
    }).format(value);
  };

  const formatPercentage = (value: number) => {
    return `${value > 0 ? '+' : ''}${value.toFixed(1)}%`;
  };

  const statistics = [
    {
      title: 'Total Sales (Kaggle)',
      value: formatCurrency(kaggleAnalytics.totalSales),
      change: formatPercentage(kaggleAnalytics.profitMargin),
      isPositive: kaggleAnalytics.profitMargin > 0,
      icon: <DollarSign className="w-5 h-5" />,
      color: 'blue',
    },
    {
      title: 'Total Profit',
      value: formatCurrency(kaggleAnalytics.totalProfit),
      change: `${kaggleAnalytics.totalOrders} Orders`,
      isPositive: kaggleAnalytics.totalProfit > 0,
      icon: <TrendingUp className="w-5 h-5" />,
      color: 'green',
    },
    {
      title: 'Average Order Value',
      value: formatCurrency(kaggleAnalytics.avgOrderValue),
      change: 'Per Order',
      isPositive: true,
      icon: <Package className="w-5 h-5" />,
      color: 'amber',
    },
    {
      title: 'Profit Margin',
      value: `${kaggleAnalytics.profitMargin.toFixed(1)}%`,
      change: 'Overall',
      isPositive: kaggleAnalytics.profitMargin > 0,
      icon: <Users className="w-5 h-5" />,
      color: 'purple',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {statistics.map((stat, index) => (
        <Card key={index} className="relative overflow-hidden">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-600">{stat.title}</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
              <div className={`flex items-center mt-2 text-sm ${
                stat.isPositive ? 'text-green-600' : 'text-red-600'
              }`}>
                {stat.change !== 'Base Year' && (
                  stat.isPositive ? (
                    <TrendingUp className="w-4 h-4 mr-1" />
                  ) : (
                    <TrendingDown className="w-4 h-4 mr-1" />
                  )
                )}
                <span>{stat.change}</span>
              </div>
            </div>
            <div className={`p-3 rounded-full bg-${stat.color}-100 text-${stat.color}-600`}>
              {stat.icon}
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}