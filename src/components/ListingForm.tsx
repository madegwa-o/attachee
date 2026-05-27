'use client';

import { useState } from 'react';

interface ListingFormProps {
  onListingAdded: () => void;
}

export default function ListingForm({ onListingAdded }: ListingFormProps) {
  const [companyName, setCompanyName] = useState('');
  const [deadline, setDeadline] = useState('');
  const [intakes, setIntakes] = useState<string[]>(['']);
  const [link, setLink] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleAddIntake = () => {
    setIntakes([...intakes, '']);
  };

  const handleRemoveIntake = (index: number) => {
    setIntakes(intakes.filter((_, i) => i !== index));
  };

  const handleIntakeChange = (index: number, value: string) => {
    const newIntakes = [...intakes];
    newIntakes[index] = value;
    setIntakes(newIntakes);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess(false);

    if (!companyName || !deadline || !link || intakes.some((i) => !i)) {
      setError('Please fill in all fields');
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch('/api/listings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          companyName,
          deadline,
          intakes,
          link,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to add listing');
      }

      setSuccess(true);
      setCompanyName('');
      setDeadline('');
      setIntakes(['']);
      setLink('');
      onListingAdded();

      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      setError('Error adding listing. Please try again.');
      console.error('Error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white border border-gray-200 p-6 rounded-lg">
      <h2 className="text-xl font-semibold mb-4">Add New Listing</h2>

      {error && <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded">{error}</div>}
      {success && (
        <div className="mb-4 p-3 bg-green-50 border border-green-200 text-green-700 rounded">
          Listing added successfully!
        </div>
      )}

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Company Name
          </label>
          <input
            type="text"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-400"
            placeholder="e.g., KPLC"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Application Deadline
          </label>
          <input
            type="date"
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-400"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Intakes
          </label>
          <div className="space-y-2">
            {intakes.map((intake, index) => (
              <div key={index} className="flex gap-2">
                <input
                  type="text"
                  value={intake}
                  onChange={(e) => handleIntakeChange(index, e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-400"
                  placeholder="e.g., May - August"
                />
                {intakes.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleRemoveIntake(index)}
                    className="px-3 py-2 bg-red-50 text-red-600 border border-red-200 rounded-md hover:bg-red-100"
                  >
                    Remove
                  </button>
                )}
              </div>
            ))}
            <button
              type="button"
              onClick={handleAddIntake}
              className="px-3 py-2 bg-gray-100 text-gray-700 border border-gray-300 rounded-md hover:bg-gray-200"
            >
              Add Intake
            </button>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Application Link
          </label>
          <input
            type="url"
            value={link}
            onChange={(e) => setLink(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-400"
            placeholder="https://example.com/apply"
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full px-4 py-2 bg-gray-800 text-white rounded-md hover:bg-gray-900 disabled:opacity-50"
        >
          {isLoading ? 'Adding...' : 'Add Listing'}
        </button>
      </div>
    </form>
  );
}
