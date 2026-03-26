import React, { useState, useEffect } from 'react';
import { propertyService } from '@/lib/properties';
import PropertyCard from '@/components/PropertyCard';
import PropertyFilter from '@/components/PropertyFilter';

export default function Home() {
  const [properties, setProperties] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filters, setFilters] = useState({});

  useEffect(() => {
    fetchProperties();
  }, [filters]);

  const fetchProperties = async () => {
    setIsLoading(true);
    const { data } = await propertyService.getProperties(filters);
    if (data) {
      setProperties(data);
    }
    setIsLoading(false);
  };

  const handleFilter = (newFilters: any) => {
    setFilters(newFilters);
  };

  return (
    <div className="container-custom py-8">
      {/* Hero Section */}
      <div className="mb-12">
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-12 rounded-lg">
          <h1 className="text-4xl font-bold mb-4">Find Your Dream Home</h1>
          <p className="text-xl opacity-90">
            Browse thousands of properties listed by trusted landlords
          </p>
        </div>
      </div>

      {/* Filter Section */}
      <PropertyFilter onFilter={handleFilter} isLoading={isLoading} />

      {/* Properties Grid */}
      {isLoading ? (
        <div className="text-center py-12">
          <p className="text-lg text-gray-600">Loading properties...</p>
        </div>
      ) : properties.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-lg text-gray-600">No properties found matching your criteria</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {properties.map((property) => (
            <PropertyCard
              key={property.id}
              id={property.id}
              title={property.title}
              price={property.price}
              location={property.location}
              bedrooms={property.bedrooms}
              bathrooms={property.bathrooms}
              status={property.status}
              createdAt={property.created_at}
              landlordName={
                property.users?.full_name || 'Unknown Landlord'
              }
            />
          ))}
        </div>
      )}

      {/* Stats Section */}
      <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white p-6 rounded-lg shadow-md text-center">
          <div className="text-3xl font-bold text-blue-600 mb-2">
            {properties.length}+
          </div>
          <p className="text-gray-600">Available Properties</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md text-center">
          <div className="text-3xl font-bold text-blue-600 mb-2">Secure</div>
          <p className="text-gray-600">Verified Landlords</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md text-center">
          <div className="text-3xl font-bold text-blue-600 mb-2">Fast</div>
          <p className="text-gray-600">Chat with Landlords</p>
        </div>
      </div>
    </div>
  );
}
