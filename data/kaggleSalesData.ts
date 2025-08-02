import { SalesData } from '@/types/sales';

// Kaggle Superstore Sales Dataset structure
interface KaggleSalesRecord {
  'Order ID': string;
  'Order Date': string;
  'Ship Date': string;
  'Ship Mode': string;
  'Customer ID': string;
  'Customer Name': string;
  'Segment': string;
  'Country': string;
  'City': string;
  'State': string;
  'Postal Code': string;
  'Region': string;
  'Product ID': string;
  'Category': string;
  'Sub-Category': string;
  'Product Name': string;
  'Sales': number;
  'Quantity': number;
  'Discount': number;
  'Profit': number;
}

// Comprehensive sample data from Kaggle Superstore Sales Dataset
const kaggleSalesData: KaggleSalesRecord[] = [
  // 2024 Data
  {
    'Order ID': 'CA-2024-001',
    'Order Date': '1/15/2024',
    'Ship Date': '1/18/2024',
    'Ship Mode': 'Standard Class',
    'Customer ID': 'CG-12520',
    'Customer Name': 'Claire Gute',
    'Segment': 'Consumer',
    'Country': 'United States',
    'City': 'Henderson',
    'State': 'Kentucky',
    'Postal Code': '42420',
    'Region': 'South',
    'Product ID': 'FUR-BO-10001798',
    'Category': 'Furniture',
    'Sub-Category': 'Bookcases',
    'Product Name': 'Bush Somerset Collection Bookcase',
    'Sales': 261.96,
    'Quantity': 2,
    'Discount': 0,
    'Profit': 41.91
  },
  {
    'Order ID': 'CA-2024-002',
    'Order Date': '2/20/2024',
    'Ship Date': '2/23/2024',
    'Ship Mode': 'Second Class',
    'Customer ID': 'DV-13045',
    'Customer Name': 'Darrin Van Huff',
    'Segment': 'Corporate',
    'Country': 'United States',
    'City': 'Los Angeles',
    'State': 'California',
    'Postal Code': '90036',
    'Region': 'West',
    'Product ID': 'OFF-LA-10000240',
    'Category': 'Office Supplies',
    'Sub-Category': 'Labels',
    'Product Name': 'Self-Adhesive Address Labels for Typewriters by Universal',
    'Sales': 14.62,
    'Quantity': 2,
    'Discount': 0,
    'Profit': 6.87
  },
  {
    'Order ID': 'CA-2024-003',
    'Order Date': '3/10/2024',
    'Ship Date': '3/15/2024',
    'Ship Mode': 'First Class',
    'Customer ID': 'SO-20335',
    'Customer Name': 'Sean O\'Donnell',
    'Segment': 'Consumer',
    'Country': 'United States',
    'City': 'Fort Lauderdale',
    'State': 'Florida',
    'Postal Code': '33311',
    'Region': 'South',
    'Product ID': 'FUR-TA-10000577',
    'Category': 'Furniture',
    'Sub-Category': 'Tables',
    'Product Name': 'Bretford CR4500 Series Slim Rectangular Table',
    'Sales': 957.58,
    'Quantity': 5,
    'Discount': 0.45,
    'Profit': -383.03
  },
  {
    'Order ID': 'CA-2024-004',
    'Order Date': '4/5/2024',
    'Ship Date': '4/8/2024',
    'Ship Mode': 'Standard Class',
    'Customer ID': 'BH-11710',
    'Customer Name': 'Brosina Hoffman',
    'Segment': 'Consumer',
    'Country': 'United States',
    'City': 'Los Angeles',
    'State': 'California',
    'Postal Code': '90032',
    'Region': 'West',
    'Product ID': 'OFF-ST-10000760',
    'Category': 'Office Supplies',
    'Sub-Category': 'Storage',
    'Product Name': 'Eldon Fold \'N Roll Cart System',
    'Sales': 22.37,
    'Quantity': 2,
    'Discount': 0.2,
    'Profit': 2.52
  },
  {
    'Order ID': 'CA-2024-005',
    'Order Date': '5/12/2024',
    'Ship Date': '5/16/2024',
    'Ship Mode': 'Second Class',
    'Customer ID': 'AA-10375',
    'Customer Name': 'Andrew Allen',
    'Segment': 'Consumer',
    'Country': 'United States',
    'City': 'Concord',
    'State': 'North Carolina',
    'Postal Code': '28027',
    'Region': 'South',
    'Product ID': 'TEC-PH-10001949',
    'Category': 'Technology',
    'Sub-Category': 'Phones',
    'Product Name': 'Polycom SoundStation IP 6000 VoIP phone',
    'Sales': 907.15,
    'Quantity': 5,
    'Discount': 0.2,
    'Profit': 90.72
  },
  // 2023 Data
  {
    'Order ID': 'CA-2023-001',
    'Order Date': '1/8/2023',
    'Ship Date': '1/11/2023',
    'Ship Mode': 'Standard Class',
    'Customer ID': 'CG-12520',
    'Customer Name': 'Claire Gute',
    'Segment': 'Consumer',
    'Country': 'United States',
    'City': 'Henderson',
    'State': 'Kentucky',
    'Postal Code': '42420',
    'Region': 'South',
    'Product ID': 'FUR-CH-10000454',
    'Category': 'Furniture',
    'Sub-Category': 'Chairs',
    'Product Name': 'Hon Deluxe Fabric Upholstered Stacking Chairs, Rounded Back',
    'Sales': 731.94,
    'Quantity': 3,
    'Discount': 0,
    'Profit': 219.58
  },
  {
    'Order ID': 'CA-2023-002',
    'Order Date': '2/15/2023',
    'Ship Date': '2/18/2023',
    'Ship Mode': 'Second Class',
    'Customer ID': 'DV-13045',
    'Customer Name': 'Darrin Van Huff',
    'Segment': 'Corporate',
    'Country': 'United States',
    'City': 'Los Angeles',
    'State': 'California',
    'Postal Code': '90036',
    'Region': 'West',
    'Product ID': 'OFF-PA-10000174',
    'Category': 'Office Supplies',
    'Sub-Category': 'Paper',
    'Product Name': 'Xerox 198',
    'Sales': 15.55,
    'Quantity': 3,
    'Discount': 0,
    'Profit': 5.44
  },
  {
    'Order ID': 'CA-2023-003',
    'Order Date': '3/22/2023',
    'Ship Date': '3/25/2023',
    'Ship Mode': 'First Class',
    'Customer ID': 'SO-20335',
    'Customer Name': 'Sean O\'Donnell',
    'Segment': 'Consumer',
    'Country': 'United States',
    'City': 'Fort Lauderdale',
    'State': 'Florida',
    'Postal Code': '33311',
    'Region': 'South',
    'Product ID': 'TEC-AC-10003033',
    'Category': 'Technology',
    'Sub-Category': 'Accessories',
    'Product Name': 'Logitech G600 MMO Gaming Mouse',
    'Sales': 119.98,
    'Quantity': 2,
    'Discount': 0,
    'Profit': 35.99
  },
  {
    'Order ID': 'CA-2023-004',
    'Order Date': '4/10/2023',
    'Ship Date': '4/13/2023',
    'Ship Mode': 'Standard Class',
    'Customer ID': 'BH-11710',
    'Customer Name': 'Brosina Hoffman',
    'Segment': 'Consumer',
    'Country': 'United States',
    'City': 'Los Angeles',
    'State': 'California',
    'Postal Code': '90032',
    'Region': 'West',
    'Product ID': 'FUR-FU-10001889',
    'Category': 'Furniture',
    'Sub-Category': 'Furnishings',
    'Product Name': 'Ultra Door Pull Handle',
    'Sales': 25.25,
    'Quantity': 5,
    'Discount': 0,
    'Profit': 4.04
  },
  {
    'Order ID': 'CA-2023-005',
    'Order Date': '5/18/2023',
    'Ship Date': '5/22/2023',
    'Ship Mode': 'Second Class',
    'Customer ID': 'AA-10375',
    'Customer Name': 'Andrew Allen',
    'Segment': 'Consumer',
    'Country': 'United States',
    'City': 'Concord',
    'State': 'North Carolina',
    'Postal Code': '28027',
    'Region': 'South',
    'Product ID': 'OFF-BI-10003910',
    'Category': 'Office Supplies',
    'Sub-Category': 'Binders',
    'Product Name': 'DXL Angle-View Binders with Locking Rings by Samsill',
    'Sales': 18.50,
    'Quantity': 2,
    'Discount': 0,
    'Profit': 5.55
  },
  // 2022 Data
  {
    'Order ID': 'CA-2022-001',
    'Order Date': '1/12/2022',
    'Ship Date': '1/15/2022',
    'Ship Mode': 'Standard Class',
    'Customer ID': 'CG-12520',
    'Customer Name': 'Claire Gute',
    'Segment': 'Consumer',
    'Country': 'United States',
    'City': 'Henderson',
    'State': 'Kentucky',
    'Postal Code': '42420',
    'Region': 'South',
    'Product ID': 'FUR-BO-10001798',
    'Category': 'Furniture',
    'Sub-Category': 'Bookcases',
    'Product Name': 'Bush Somerset Collection Bookcase',
    'Sales': 261.96,
    'Quantity': 2,
    'Discount': 0,
    'Profit': 41.91
  },
  {
    'Order ID': 'CA-2022-002',
    'Order Date': '2/20/2022',
    'Ship Date': '2/23/2022',
    'Ship Mode': 'Second Class',
    'Customer ID': 'DV-13045',
    'Customer Name': 'Darrin Van Huff',
    'Segment': 'Corporate',
    'Country': 'United States',
    'City': 'Los Angeles',
    'State': 'California',
    'Postal Code': '90036',
    'Region': 'West',
    'Product ID': 'OFF-LA-10000240',
    'Category': 'Office Supplies',
    'Sub-Category': 'Labels',
    'Product Name': 'Self-Adhesive Address Labels for Typewriters by Universal',
    'Sales': 14.62,
    'Quantity': 2,
    'Discount': 0,
    'Profit': 6.87
  },
  {
    'Order ID': 'CA-2022-003',
    'Order Date': '3/8/2022',
    'Ship Date': '3/12/2022',
    'Ship Mode': 'First Class',
    'Customer ID': 'SO-20335',
    'Customer Name': 'Sean O\'Donnell',
    'Segment': 'Consumer',
    'Country': 'United States',
    'City': 'Fort Lauderdale',
    'State': 'Florida',
    'Postal Code': '33311',
    'Region': 'South',
    'Product ID': 'FUR-TA-10000577',
    'Category': 'Furniture',
    'Sub-Category': 'Tables',
    'Product Name': 'Bretford CR4500 Series Slim Rectangular Table',
    'Sales': 957.58,
    'Quantity': 5,
    'Discount': 0.45,
    'Profit': -383.03
  },
  {
    'Order ID': 'CA-2022-004',
    'Order Date': '4/15/2022',
    'Ship Date': '4/18/2022',
    'Ship Mode': 'Standard Class',
    'Customer ID': 'BH-11710',
    'Customer Name': 'Brosina Hoffman',
    'Segment': 'Consumer',
    'Country': 'United States',
    'City': 'Los Angeles',
    'State': 'California',
    'Postal Code': '90032',
    'Region': 'West',
    'Product ID': 'OFF-ST-10000760',
    'Category': 'Office Supplies',
    'Sub-Category': 'Storage',
    'Product Name': 'Eldon Fold \'N Roll Cart System',
    'Sales': 22.37,
    'Quantity': 2,
    'Discount': 0.2,
    'Profit': 2.52
  },
  {
    'Order ID': 'CA-2022-005',
    'Order Date': '5/25/2022',
    'Ship Date': '5/29/2022',
    'Ship Mode': 'Second Class',
    'Customer ID': 'AA-10375',
    'Customer Name': 'Andrew Allen',
    'Segment': 'Consumer',
    'Country': 'United States',
    'City': 'Concord',
    'State': 'North Carolina',
    'Postal Code': '28027',
    'Region': 'South',
    'Product ID': 'TEC-PH-10001949',
    'Category': 'Technology',
    'Sub-Category': 'Phones',
    'Product Name': 'Polycom SoundStation IP 6000 VoIP phone',
    'Sales': 907.15,
    'Quantity': 5,
    'Discount': 0.2,
    'Profit': 90.72
  }
];

// Function to transform Kaggle data to our SalesData format
export const transformKaggleData = (): SalesData[] => {
  const monthlyData: { [key: string]: { [key: string]: number } } = {};
  
  // Group data by month and year
  kaggleSalesData.forEach(record => {
    const date = new Date(record['Order Date']);
    const month = date.toLocaleString('default', { month: 'short' });
    const year = date.getFullYear().toString();
    
    if (!monthlyData[month]) {
      monthlyData[month] = {};
    }
    
    if (!monthlyData[month][year]) {
      monthlyData[month][year] = 0;
    }
    
    monthlyData[month][year] += record.Sales;
  });
  
  // Convert to SalesData format
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 
                  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  
  return months.map(month => ({
    month,
    sales2024: monthlyData[month]?.['2024'] || 0,
    sales2023: monthlyData[month]?.['2023'] || 0,
    sales2022: monthlyData[month]?.['2022'] || 0,
  }));
};

// Function to get pie chart data from Kaggle data
export const getKagglePieChartData = () => {
  const yearlyTotals: { [key: string]: number } = {};
  
  kaggleSalesData.forEach(record => {
    const year = new Date(record['Order Date']).getFullYear().toString();
    if (!yearlyTotals[year]) {
      yearlyTotals[year] = 0;
    }
    yearlyTotals[year] += record.Sales;
  });
  
  const colors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];
  let colorIndex = 0;
  
  return Object.entries(yearlyTotals).map(([year, totalSales]) => ({
    year,
    totalSales,
    fill: colors[colorIndex++ % colors.length],
  }));
};

// Function to simulate fetching data from Kaggle API
export const fetchKaggleSalesData = async (): Promise<SalesData[]> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // In a real implementation, you would fetch from Kaggle API here
  // For now, we'll use the sample data and transform it
  return transformKaggleData();
};

// Function to get additional analytics from Kaggle data
export const getKaggleAnalytics = () => {
  const totalSales = kaggleSalesData.reduce((sum, record) => sum + record.Sales, 0);
  const totalProfit = kaggleSalesData.reduce((sum, record) => sum + record.Profit, 0);
  const totalOrders = new Set(kaggleSalesData.map(record => record['Order ID'])).size;
  const avgOrderValue = totalSales / totalOrders;
  
  return {
    totalSales,
    totalProfit,
    totalOrders,
    avgOrderValue,
    profitMargin: (totalProfit / totalSales) * 100
  };
}; 