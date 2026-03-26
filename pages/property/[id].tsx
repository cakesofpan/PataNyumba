import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { propertyService } from '@/lib/properties';
import { authService } from '@/lib/auth';
import Chat from '@/components/Chat';

export default function PropertyDetail() {
  const router = useRouter();
  const { id } = router.query;
  const [property, setProperty] = useState<any>(null);
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showChat, setShowChat] = useState(false);

  useEffect(() => {
    const getCurrent = async () => {
      const { user } = await authService.getCurrentUser();
      setCurrentUser(user);
    };
    getCurrent();
  }, []);

  useEffect(() => {
    if (!id) return;

    const fetchProperty = async () => {
      setIsLoading(true);
      const { data } = await propertyService.getProperty(id as string);
      if (data) {
        setProperty(data);
      }
      setIsLoading(false);
    };

    fetchProperty();
  }, [id]);

  const handleContactLandlord = () => {
    if (!currentUser) {
      router.push(`/auth/signin?redirect=/property/${id}`);
    } else {
      setShowChat(true);
    }
  };

  if (isLoading) {
    return (
      <div className="container-custom py-8">
        <div className="text-center">Loading property details...</div>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="container-custom py-8">
        <div className="text-center">
          <p className="text-lg text-gray-600 mb-4">Property not found</p>
          <Link href="/" className="btn-primary">
            Back to Browse
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container-custom py-8">
      <Link href="/" className="text-blue-600 hover:underline mb-6 inline-block">
        ← Back to Properties
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2">
          {/* Title and Status */}
          <div className="mb-6">
            <div className="flex justify-between items-start mb-3">
              <h1 className="text-4xl font-bold text-gray-800">{property.title}</h1>
              {property.status === 'sold' && (
                <span className="bg-red-100 text-red-800 px-4 py-2 rounded-lg font-semibold">
                  SOLD
                </span>
              )}
            </div>
            <p className="text-2xl font-bold text-blue-600 mb-2">
              KES {property.price.toLocaleString()}
            </p>
            <p className="text-gray-600 flex items-center">
              📍 {property.location}
            </p>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-3 gap-4 mb-8 bg-white p-6 rounded-lg shadow-md">
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-800">
                {property.bedrooms}
              </div>
              <p className="text-gray-600">Bedrooms</p>
            </div>
            <div className="text-center border-l border-r">
              <div className="text-3xl font-bold text-gray-800">
                {property.bathrooms}
              </div>
              <p className="text-gray-600">Bathrooms</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-800">
                {property.viewing_fee ? 'Yes' : 'No'}
              </div>
              <p className="text-gray-600">Viewing Fee</p>
            </div>
          </div>

          {/* Description */}
          <div className="bg-white p-6 rounded-lg shadow-md mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Description</h2>
            <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
              {property.description}
            </p>
          </div>

          {/* Viewing Fee Info */}
          {property.viewing_fee && (
            <div className="bg-blue-50 border border-blue-200 p-6 rounded-lg mb-8">
              <h3 className="font-semibold text-blue-900 mb-2">Viewing Fee Required</h3>
              <p className="text-blue-800">
                KES {property.viewing_fee.toLocaleString()} is required to schedule a viewing
              </p>
            </div>
          )}

          {/* Posted Info */}
          <div className="text-gray-600 text-sm">
            <p>
              Posted on{' '}
              {new Date(property.created_at).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </p>
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          {/* Landlord Card */}
          <div className="bg-white p-6 rounded-lg shadow-md mb-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Landlord Details</h3>
            <div className="mb-4">
              <p className="font-semibold text-gray-800">
                {property.users?.full_name || 'Unknown'}
              </p>
              {property.users?.phone && (
                <p className="text-gray-600 text-sm">📞 {property.users.phone}</p>
              )}
            </div>

            {/* Contact Button */}
            {property.status === 'available' && (
              <button
                onClick={handleContactLandlord}
                disabled={property.status === 'sold'}
                className={`btn-primary w-full mb-3 ${
                  property.status === 'sold' ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                {currentUser ? 'Message Landlord' : 'Sign In to Message'}
              </button>
            )}

            {property.status === 'sold' && (
              <button disabled className="btn-secondary w-full opacity-50 cursor-not-allowed">
                Property is Sold
              </button>
            )}
          </div>

          {/* Quick Info */}
          <div className="bg-gray-50 p-6 rounded-lg">
            <h4 className="font-semibold text-gray-800 mb-3">Quick Info</h4>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>✓ Verified Landlord</li>
              <li>✓ Secure Chat</li>
              <li>✓ No Hidden Fees</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Chat Section */}
      {showChat && currentUser && property.users && (
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Chat with Landlord</h2>
          <Chat
            propertyId={property.id}
            recipientId={property.users.id}
            currentUserId={currentUser.id}
            propertyTitle={property.title}
          />
        </div>
      )}
    </div>
  );
}
