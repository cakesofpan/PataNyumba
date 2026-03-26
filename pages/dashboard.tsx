import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { authService } from '@/lib/auth';
import { propertyService } from '@/lib/properties';

export default function Dashboard() {
  const router = useRouter();
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [properties, setProperties] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showNewProperty, setShowNewProperty] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    location: '',
    bedrooms: '',
    bathrooms: '',
    viewing_fee: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const getUser = async () => {
      const { user } = await authService.getCurrentUser();
      if (!user) {
        router.push('/auth/signin?redirect=/dashboard');
        return;
      }

      const { data } = await authService.getUserProfile(user.id);
      if (data?.user_type !== 'landlord') {
        router.push('/');
        return;
      }

      setCurrentUser(user);
      fetchProperties(user.id);
    };

    getUser();
  }, []);

  const fetchProperties = async (userId: string) => {
    setIsLoading(true);
    const { data } = await propertyService.getLandlordProperties(userId);
    if (data) {
      setProperties(data);
    }
    setIsLoading(false);
  };

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAddProperty = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;

    setIsSubmitting(true);
    const { error } = await propertyService.createProperty({
      title: formData.title,
      description: formData.description,
      price: parseInt(formData.price),
      location: formData.location,
      bedrooms: parseInt(formData.bedrooms),
      bathrooms: parseInt(formData.bathrooms),
      viewing_fee: formData.viewing_fee
        ? parseInt(formData.viewing_fee)
        : undefined,
      landlord_id: currentUser.id,
      status: 'available',
    });

    if (!error) {
      setFormData({
        title: '',
        description: '',
        price: '',
        location: '',
        bedrooms: '',
        bathrooms: '',
        viewing_fee: '',
      });
      setShowNewProperty(false);
      fetchProperties(currentUser.id);
    }
    setIsSubmitting(false);
  };

  const handleMarkSold = async (propertyId: string) => {
    const { error } = await propertyService.updateProperty(propertyId, {
      status: 'sold',
    });
    if (!error) {
      fetchProperties(currentUser.id);
    }
  };

  const handleDeleteProperty = async (propertyId: string) => {
    if (confirm('Are you sure you want to delete this property?')) {
      const { error } = await propertyService.deleteProperty(propertyId);
      if (!error) {
        fetchProperties(currentUser.id);
      }
    }
  };

  if (isLoading) {
    return (
      <div className="container-custom py-8">
        <div className="text-center">Loading dashboard...</div>
      </div>
    );
  }

  return (
    <div className="container-custom py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Property Dashboard
        </h1>
        <p className="text-gray-600">Manage your property listings</p>
      </div>

      {/* Add Property Button */}
      <div className="mb-8">
        <button
          onClick={() => setShowNewProperty(!showNewProperty)}
          className="btn-primary"
        >
          {showNewProperty ? 'Cancel' : '+ Add New Property'}
        </button>
      </div>

      {/* Add Property Form */}
      {showNewProperty && (
        <div className="bg-white p-8 rounded-lg shadow-md mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            Post New Property
          </h2>

          <form onSubmit={handleAddProperty} className="space-y-4">
            {/* Title */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Property Title
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                className="input-field"
                placeholder="e.g., Beautiful 3-bedroom house in Westlands"
                required
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Description
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                className="input-field"
                placeholder="Describe your property..."
                rows={4}
                required
              />
            </div>

            {/* Grid for price and details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Price */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Price (KES)
                </label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleInputChange}
                  className="input-field"
                  placeholder="100000"
                  required
                />
              </div>

              {/* Location */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Location
                </label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleInputChange}
                  className="input-field"
                  placeholder="e.g., Nairobi, Westlands"
                  required
                />
              </div>

              {/* Bedrooms */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Bedrooms
                </label>
                <input
                  type="number"
                  name="bedrooms"
                  value={formData.bedrooms}
                  onChange={handleInputChange}
                  className="input-field"
                  placeholder="3"
                  required
                />
              </div>

              {/* Bathrooms */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Bathrooms
                </label>
                <input
                  type="number"
                  name="bathrooms"
                  value={formData.bathrooms}
                  onChange={handleInputChange}
                  className="input-field"
                  placeholder="2"
                  required
                />
              </div>

              {/* Viewing Fee */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Viewing Fee (Optional)
                </label>
                <input
                  type="number"
                  name="viewing_fee"
                  value={formData.viewing_fee}
                  onChange={handleInputChange}
                  className="input-field"
                  placeholder="500 (leave empty for free viewing)"
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary w-full mt-6"
            >
              {isSubmitting ? 'Posting...' : 'Post Property'}
            </button>
          </form>
        </div>
      )}

      {/* Properties List */}
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          Your Properties ({properties.length})
        </h2>

        {properties.length === 0 ? (
          <div className="bg-white p-8 rounded-lg shadow-md text-center">
            <p className="text-gray-600 mb-4">No properties listed yet</p>
            <button
              onClick={() => setShowNewProperty(true)}
              className="btn-primary"
            >
              Post Your First Property
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {properties.map((property) => (
              <div
                key={property.id}
                className="bg-white p-6 rounded-lg shadow-md flex justify-between items-center"
              >
                <div className="flex-grow">
                  <h3 className="text-lg font-bold text-gray-800">
                    {property.title}
                  </h3>
                  <div className="text-sm text-gray-600 mt-2 space-y-1">
                    <p>📍 {property.location}</p>
                    <p>KES {property.price.toLocaleString()}</p>
                    <p>
                      {property.bedrooms} bed | {property.bathrooms} bath
                      {property.viewing_fee &&
                        ` | KES ${property.viewing_fee} viewing fee`}
                    </p>
                    <p>
                      Status:{' '}
                      <span
                        className={`font-semibold ${
                          property.status === 'available'
                            ? 'text-green-600'
                            : 'text-red-600'
                        }`}
                      >
                        {property.status.toUpperCase()}
                      </span>
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  {property.status === 'available' && (
                    <button
                      onClick={() => handleMarkSold(property.id)}
                      className="btn-secondary text-sm"
                    >
                      Mark Sold
                    </button>
                  )}
                  <button
                    onClick={() => handleDeleteProperty(property.id)}
                    className="bg-red-100 text-red-700 px-4 py-2 rounded-lg font-semibold hover:bg-red-200 transition text-sm"
                  >
                    Delete
                  </button>
                  <Link
                    href={`/property/${property.id}`}
                    className="btn-primary text-sm"
                  >
                    View
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
