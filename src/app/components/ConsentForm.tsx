'use client';
import { useState } from 'react';
import { useWallet } from '@/app/(context)/WalletContext';
import { signUserMessageWithMetaMask, submitToMetagraph } from '@/lib/onchain';

export default function ConsentForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const { address, provider } = useWallet(); // Get wallet state from context

  const handleConsent = async () => {
    if (!provider || !address) {
      setError('Please connect your MetaMask wallet first.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const companyPublicKey = process.env.NEXT_PUBLIC_COMPANY_PUBLIC_KEY;
      if (!companyPublicKey) throw new Error('Company public key is not configured.');

      // 1. Create the cross-chain consent message
      const message = `Company '${companyPublicKey}' (Constellation) offers 'Newsletter' consent to user '${address}' (Ethereum) at ${Date.now()}`;

      // 2. Get Company Signature (from our Constellation backend)
      const apiResponse = await fetch('/api/sign-company-consent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message }),
      });
      if (!apiResponse.ok) throw new Error('Failed to get company signature.');
      const { companySignature } = await apiResponse.json();

      // 3. Get User Signature (from MetaMask)
      const userSignature = await signUserMessageWithMetaMask(provider, message);

      // 4. Send the full, CROSS-CHAIN package to the Metagraph
      const payload = {
        message,
        companySignature, // Constellation sig
        userSignature,    // Ethereum sig
        companyPublicKey, // Constellation pubkey
        userAddress: address, // Ethereum address
      };
      
      const result = await submitToMetagraph(payload);
      setSuccess(`Cross-chain consent recorded! Tx: ${result.transactionHash}`);

    } catch (err: any) {
      setError(err.message);
      console.error(err);
    }
    setIsLoading(false);
  };

  return (
    <div className="p-6 mt-6 border rounded-lg shadow-xl">
      <h2 className="text-xl font-semibold mb-4">Newsletter Subscription</h2>
      <p className="text-gray-400 mb-6">
        Do you agree to receive our newsletter? This action, signed by your
        MetaMask wallet, will be co-signed by our Constellation backend and
        recorded immutably.
      </p>
      
      <button
        onClick={handleConsent}
        disabled={!address || isLoading}
        className="w-full px-6 py-3 font-bold text-white bg-green-600 rounded-lg hover:bg-green-700 disabled:opacity-50"
      >
        {isLoading ? 'Submitting to Metagraph...' : 'I AGREE (Sign with MetaMask)'}
      </button>

      {!address && <p className="mt-4 text-sm text-yellow-400">Please connect your wallet to agree.</p>}
      {success && <p className="mt-4 text-sm text-green-400">{success}</p>}
      {error && <p className="mt-4 text-sm text-red-400">{error}</p>}
    </div>
  );
}
