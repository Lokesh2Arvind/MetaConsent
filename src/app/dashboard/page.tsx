'use client';
import { useState } from 'react';
import { fetchConsentHistory } from '@/lib/onchain';
import Link from 'next/link';

export default function Dashboard() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<string[]>([]);
  const [address, setAddress] = useState(''); // Now an Ethereum address

  const handleFetch = async () => {
    if (!address) {
      setError('Please enter a user Ethereum address.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setHistory([]);
    try {
      const results = await fetchConsentHistory(address);
      if (results.length === 0) {
        setError('No consent records found for this address.');
      } else {
        setHistory(results);
      }
    } catch (err: any) {
      setError(err.message);
    }
    setIsLoading(false);
  };

  return (
    <main className="flex min-h-screen flex-col items-center p-24">
      <div className="w-full max-w-2xl">
        <Link href="/" className="text-blue-400 hover:underline mb-4 block">
          &larr; Back to Company App
        </Link>
        <h1 className="text-3xl font-bold mb-6">Compliance Dashboard</h1>
        
        <div className="flex gap-2">
          <input
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Enter User Ethereum Address (0x...)"
            className="flex-grow p-3 bg-gray-800 border border-gray-700 rounded-lg text-white"
          />
          <button
            onClick={handleFetch}
            disabled={isLoading}
            className="px-6 py-3 font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            {isLoading ? 'Fetching...' : 'Fetch History'}
          </button>
        </div>

        {error && <p className="mt-4 text-red-400">{error}</p>}

        <div className="mt-8">
          <h2 className="text-xl font-semibold mb-4">Consent History:</h2>
          <div className="space-y-3">
            {history.map((record, index) => (
              <pre
                key={index}
                className="p-4 bg-gray-900 border border-gray-700 rounded-lg text-sm text-green-300 overflow-x-auto"
              >
                {record}
              </pre>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
