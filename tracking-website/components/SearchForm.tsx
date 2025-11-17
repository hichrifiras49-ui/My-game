'use client';

import { useState, FormEvent } from 'react';

interface SearchFormProps {
  onSearch: (trackingNumber: string) => void;
}

export default function SearchForm({ onSearch }: SearchFormProps) {
  const [trackingNumber, setTrackingNumber] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (trackingNumber.trim()) {
      onSearch(trackingNumber.trim());
    }
  };

  const exampleNumbers = ['TRK123456789', 'TRK987654321', 'TRK555444333', 'TRK111222333'];

  return (
    <div className="w-full max-w-3xl mx-auto">
      <form onSubmit={handleSubmit} className="relative">
        <div className="relative">
          <input
            type="text"
            value={trackingNumber}
            onChange={(e) => setTrackingNumber(e.target.value)}
            placeholder="Enter tracking number (e.g., TRK123456789)"
            className="w-full px-6 py-4 text-lg rounded-2xl border-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 dark:focus:border-blue-400 transition-colors"
          />
          <button
            type="submit"
            className="absolute right-2 top-1/2 -translate-y-1/2 px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-colors"
          >
            Track
          </button>
        </div>
      </form>

      <div className="mt-4 text-center">
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Try these examples:</p>
        <div className="flex flex-wrap justify-center gap-2">
          {exampleNumbers.map((num) => (
            <button
              key={num}
              onClick={() => {
                setTrackingNumber(num);
                onSearch(num);
              }}
              className="px-3 py-1 text-xs font-mono bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
            >
              {num}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
