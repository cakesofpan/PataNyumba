import React from 'react';
import Link from 'next/link';
import { formatDistanceToNow } from 'date-fns';

interface PropertyCardProps {
  id: string;
  title: string;
  price: number;
  location: string;
  bedrooms: number;
  bathrooms: number;
  status: 'available' | 'sold';
  createdAt: string;
  landlordName?: string;
}

export default function PropertyCard({
  id,
  title,
  price,
  location,
  bedrooms,
  bathrooms,
  status,
  createdAt,
  landlordName,
}: PropertyCardProps) {
  const isRecent = new Date(createdAt).getTime() > Date.now() - 7 * 24 * 60 * 60 * 1000;

  return (
    <Link href={`/property/${id}`}>
      <div className="card p-4 cursor-pointer h-full flex flex-col">
        {/* Status Badge */}
        <div className="flex justify-between items-start mb-3">
          <div>
            {status === 'sold' && (
              <span className="bg-red-100 text-red-800 text-xs font-semibold px-2 py-1 rounded">
                SOLD
              </span>
            )}
            {isRecent && status === 'available' && (
              <span className="bg-green-100 text-green-800 text-xs font-semibold px-2 py-1 rounded">
                NEW
              </span>
            )}
          </div>
          <span className="text-xs text-gray-500">
            {formatDistanceToNow(new Date(createdAt), { addSuffix: true })}
          </span>
        </div>

        {/* Title */}
        <h3 className="font-bold text-lg mb-2 text-gray-800">{title}</h3>

        {/* Price */}
        <div className="text-2xl font-bold text-blue-600 mb-2">
          KES {price.toLocaleString()}
        </div>

        {/* Location */}
        <div className="flex items-center text-gray-600 mb-3">
          <span>📍 {location}</span>
        </div>

        {/* Details */}
        <div className="flex gap-4 text-sm text-gray-600 mb-3 flex-grow">
          <div className="flex items-center">
            <span>🛏️ {bedrooms} bed</span>
          </div>
          <div className="flex items-center">
            <span>🚿 {bathrooms} bath</span>
          </div>
        </div>

        {/* Landlord Name */}
        {landlordName && (
          <div className="text-xs text-gray-500 border-t pt-3">
            By: {landlordName}
          </div>
        )}

        {/* CTA */}
        {status === 'available' && (
          <button className="btn-primary mt-4 text-sm w-full">
            View Details
          </button>
        )}
        {status === 'sold' && (
          <button className="btn-secondary mt-4 text-sm w-full opacity-50 cursor-not-allowed">
            This property is sold
          </button>
        )}
      </div>
    </Link>
  );
}
