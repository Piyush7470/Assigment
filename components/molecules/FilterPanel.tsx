'use client';

import { useState } from 'react';
import { Input } from '@/components/atoms/Input';
import { Button } from '@/components/atoms/Button';
import { FilterConfig } from '@/types/sales';

interface FilterPanelProps {
  onFilterChange: (config: FilterConfig) => void;
  initialConfig: FilterConfig;
}

export function FilterPanel({ onFilterChange, initialConfig }: FilterPanelProps) {
  const [threshold, setThreshold] = useState(initialConfig.threshold.toString());
  const [selectedYears, setSelectedYears] = useState<string[]>(initialConfig.selectedYears);

  const handleThresholdSubmit = () => {
    const numericThreshold = parseInt(threshold) || 0;
    onFilterChange({
      threshold: numericThreshold,
      selectedYears,
    });
  };

  const handleYearToggle = (year: string) => {
    const updatedYears = selectedYears.includes(year)
      ? selectedYears.filter(y => y !== year)
      : [...selectedYears, year];
    
    setSelectedYears(updatedYears);
    onFilterChange({
      threshold: parseInt(threshold) || 0,
      selectedYears: updatedYears,
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h4 className="text-sm font-medium text-gray-900 mb-3">Sales Threshold Filter</h4>
        <div className="flex gap-2">
          <Input
            type="number"
            placeholder="Enter minimum sales..."
            value={threshold}
            onChange={(e) => setThreshold(e.target.value)}
            className="flex-1"
          />
          <Button onClick={handleThresholdSubmit} size="sm">
            Apply
          </Button>
        </div>
      </div>

      <div>
        <h4 className="text-sm font-medium text-gray-900 mb-3">Years to Display</h4>
        <div className="space-y-2">
          {['2024', '2023', '2022'].map((year) => (
            <label key={year} className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={selectedYears.includes(year)}
                onChange={() => handleYearToggle(year)}
                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="text-sm text-gray-700">{year}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}