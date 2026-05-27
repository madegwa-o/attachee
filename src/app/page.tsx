'use client';

import { useState } from 'react';
import ListingForm from '@/components/ListingForm';
import ListingsDirectory from '@/components/ListingsDirectory';

export default function Home() {
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleListingAdded = () => {
    setRefreshTrigger((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-900">Attachee Directory</h1>
          <p className="text-gray-600 mt-1">Find and share attachment & internship opportunities</p>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form Section */}
          <div className="lg:col-span-1">
            <ListingForm onListingAdded={handleListingAdded} />
          </div>

          {/* Directory Section */}
          <div className="lg:col-span-2">
            <ListingsDirectory refreshTrigger={refreshTrigger} />
          </div>
        </div>
      </main>
    </div>
  );
}
