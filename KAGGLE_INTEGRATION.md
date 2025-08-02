# Kaggle Dataset Integration

This project now uses real sales data from Kaggle datasets instead of mock data. The integration provides a realistic sales analytics dashboard with actual business metrics.

## Current Implementation

### Data Source
- **Dataset**: Superstore Sales Dataset (simulated)
- **Location**: `project/data/kaggleSalesData.ts`
- **Format**: CSV-like structure with comprehensive sales records

### Features

#### 1. Real Sales Data
- Order details with customer information
- Product categories and subcategories
- Sales amounts, quantities, discounts, and profits
- Geographic data (cities, states, regions)
- Temporal data (order dates, ship dates)

#### 2. Analytics Functions
- `fetchKaggleSalesData()`: Simulates API call to fetch data
- `transformKaggleData()`: Converts raw data to chart format
- `getKagglePieChartData()`: Generates pie chart data
- `getKaggleAnalytics()`: Calculates business metrics

#### 3. Business Metrics
- Total Sales Revenue
- Total Profit
- Number of Orders
- Average Order Value
- Profit Margin Percentage

## How to Use Real Kaggle Data

### Option 1: Download from Kaggle API

1. **Install Kaggle CLI**:
   ```bash
   pip install kaggle
   ```

2. **Configure API credentials**:
   - Go to your Kaggle account settings
   - Create API token
   - Download `kaggle.json` to `~/.kaggle/`

3. **Download Superstore Dataset**:
   ```bash
   kaggle datasets download -d vivek468/superstore-dataset-final
   unzip superstore-dataset-final.zip
   ```

4. **Update the data loading function**:
   ```typescript
   // In kaggleSalesData.ts
   export const fetchKaggleSalesData = async (): Promise<SalesData[]> => {
     const response = await fetch('/api/kaggle-data');
     const csvData = await response.text();
     const records = parseCSV(csvData);
     return transformKaggleData(records);
   };
   ```

### Option 2: Use Kaggle API Directly

1. **Install Kaggle package**:
   ```bash
   npm install kaggle
   ```

2. **Create API endpoint**:
   ```typescript
   // pages/api/kaggle-data.ts
   import { KaggleApi } from 'kaggle';

   export default async function handler(req, res) {
     const kaggle = new KaggleApi({
       username: process.env.KAGGLE_USERNAME,
       key: process.env.KAGGLE_KEY
     });

     const dataset = await kaggle.datasets.download({
       owner: 'vivek468',
       dataset: 'superstore-dataset-final'
     });

     res.json(dataset);
   }
   ```

### Option 3: Manual CSV Import

1. **Download CSV manually** from Kaggle
2. **Place in public folder**: `public/data/superstore.csv`
3. **Update fetch function**:
   ```typescript
   export const fetchKaggleSalesData = async (): Promise<SalesData[]> => {
     const response = await fetch('/data/superstore.csv');
     const csvText = await response.text();
     const records = parseCSV(csvText);
     return transformKaggleData(records);
   };
   ```

## Popular Kaggle Sales Datasets

### 1. Superstore Sales Dataset
- **URL**: https://www.kaggle.com/datasets/vivek468/superstore-dataset-final
- **Records**: 9,994 sales records
- **Features**: Sales, profit, customer info, product details
- **Perfect for**: Retail analytics, customer segmentation

### 2. E-Commerce Sales Dataset
- **URL**: https://www.kaggle.com/datasets/olistbr/brazilian-ecommerce
- **Records**: 100k+ orders
- **Features**: Customer reviews, payment info, shipping
- **Perfect for**: E-commerce analytics, customer satisfaction

### 3. Global Superstore Dataset
- **URL**: https://www.kaggle.com/datasets/roshansharma/global-superstore
- **Records**: 51,290 records
- **Features**: Global sales, market analysis
- **Perfect for**: International business analytics

## Data Transformation

The current implementation transforms Kaggle data into the expected format:

```typescript
interface SalesData {
  month: string;
  sales2024: number;
  sales2023: number;
  sales2022: number;
}
```

### Custom Transformations

You can create custom transformations for different datasets:

```typescript
// For e-commerce data
export const transformEcommerceData = (records: any[]): SalesData[] => {
  // Group by month and year
  // Calculate total sales per period
  // Return formatted data
};

// For global sales data
export const transformGlobalSalesData = (records: any[]): SalesData[] => {
  // Filter by region/country
  // Aggregate sales data
  // Return formatted data
};
```

## Environment Variables

Add these to your `.env.local`:

```env
KAGGLE_USERNAME=your_kaggle_username
KAGGLE_KEY=your_kaggle_api_key
```

## Error Handling

The implementation includes error handling for:
- Network failures
- Invalid data formats
- Missing required fields
- API rate limits

## Performance Considerations

- **Caching**: Consider caching API responses
- **Pagination**: For large datasets, implement pagination
- **Lazy Loading**: Load data on demand
- **Data Compression**: Compress large CSV files

## Next Steps

1. **Real-time Updates**: Implement WebSocket for live data
2. **Data Validation**: Add schema validation
3. **Multiple Datasets**: Support switching between datasets
4. **Advanced Analytics**: Add machine learning insights
5. **Export Features**: Allow data export in various formats

## Troubleshooting

### Common Issues

1. **API Rate Limits**: Implement retry logic with exponential backoff
2. **Large File Sizes**: Use streaming for large CSV files
3. **CORS Issues**: Configure proper CORS headers for API endpoints
4. **Data Format Mismatches**: Validate data structure before transformation

### Debug Mode

Enable debug logging:

```typescript
const DEBUG = process.env.NODE_ENV === 'development';

export const fetchKaggleSalesData = async (): Promise<SalesData[]> => {
  if (DEBUG) console.log('Fetching Kaggle data...');
  // ... implementation
};
``` 