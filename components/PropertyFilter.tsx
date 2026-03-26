import React, { useState, useEffect } from 'react';
import { propertyService } from '@/lib/properties';

interface PropertyFilterProps {
  onFilter: (filters: any) => void;
  isLoading?: boolean;
}

export default function PropertyFilter({ onFilter, isLoading = false }: PropertyFilterProps) {
  const [location, setLocation] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [locations, setLocations] = useState<string[]>([]);

  useEffect(() => {
    const fetchLocations = async () => {
      const { data } = await propertyService.getLocations();
      if (data) {
        setLocations(data);
      }
    };
    fetchLocations();
  }, []);

  const handleFilter = (e: React.FormEvent) => {
    e.preventDefault();
    onFilter({
      location: location || undefined,
      minPrice: minPrice ? parseInt(minPrice) : undefined,
      maxPrice: maxPrice ? parseInt(maxPrice) : undefined,
    });
  };

  const handleReset = () => {
    setLocation('');
    setMinPrice('');
    setMaxPrice('');
    onFilter({});
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md mb-6">
      <h2 className="text-xl font-bold mb-4 text-gray-800">Filter Properties</h2>
      
      <form onSubmit={handleFilter} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Location Filter */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Location
            </label>
            <select
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="input-field"
            >
              <option value="">All Locations</option>
              {locations.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          </div>

          {/* Min Price Filter */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Min Price (KES)
            </label>
            <input
              type="number"
              placeholder="0"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              className="input-field"
            />
          </div>

          {/* Max Price Filter */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Max Price (KES)
            </label>
            <input
              type="number"
              placeholder="10000000"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              className="input-field"
            />
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-3 pt-4">
          <button
            type="submit"
            disabled={isLoading}
            className="btn-primary flex-1"
          >
            {isLoading ? 'Filtering...' : 'Apply Filters'}
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="btn-secondary flex-1"
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  );
}
