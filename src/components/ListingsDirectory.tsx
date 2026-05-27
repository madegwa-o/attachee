'use client';

import { useEffect, useState } from 'react';

interface Listing {
  _id: string;
  companyName: string;
  deadline: string;
  intakes: string[];
  link: string;
  createdAt: string;
}

interface ListingsDirectoryProps {
  refreshTrigger: number;
}

export default function ListingsDirectory({ refreshTrigger }: ListingsDirectoryProps) {
  const [listings, setListings] = useState<Listing[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchListings();
  }, [refreshTrigger]);

  const fetchListings = async () => {
    try {
      setIsLoading(true);
      const response = await fetch('/api/listings');
      if (!response.ok) throw new Error('Failed to fetch listings');
      const data = await response.json();
      setListings(data);
      setError('');
    } catch (err) {
      setError('Failed to load listings');
      console.error('Error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  if (isLoading) {
    return <div className="text-center py-8 text-gray-500">Loading listings...</div>;
  }

  if (error) {
    return <div className="text-center py-8 text-red-600">{error}</div>;
  }

  if (listings.length === 0) {
    return <div className="text-center py-8 text-gray-500">No listings yet. Be the first to add one!</div>;
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Listings</h2>
      {listings.map((listing) => (
        <div key={listing._id} className="bg-white border border-gray-200 p-4 rounded-lg hover:shadow-md transition-shadow">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900">{listing.companyName}</h3>
              <div className="mt-2 space-y-1 text-sm text-gray-600">
                <p>
                  <span className="font-medium">Deadline:</span> {formatDate(listing.deadline)}
                </p>
                <p>
                  <span className="font-medium">Intakes:</span> {listing.intakes.join(', ')}
                </p>
              </div>
            </div>
            <a
              href={listing.link}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-gray-800 text-white text-sm font-medium rounded-md hover:bg-gray-900 transition-colors whitespace-nowrap"
            >
              Apply
            </a>
          </div>
        </div>
      ))}
    </div>
  );
}
