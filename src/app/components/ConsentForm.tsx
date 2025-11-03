'use client';
import { useState } from 'react';
import { useWallet } from '@/app/(context)/WalletContext';
import { signUserMessageWithMetaMask, submitToMetagraph } from '@/lib/onchain';

export default function ConsentForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const { address, provider } = useWallet();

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
    <div className="glass rounded-2xl p-8 border-2 border-white/10">
      {/* Header */}
      <div className="flex items-start gap-4 mb-6">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center flex-shrink-0">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
        </div>
        <div className="flex-1">
          <h2 className="text-2xl font-bold text-white mb-2">Newsletter Subscription</h2>
          <p className="text-slate-400 text-sm">Subscribe to receive our latest updates and insights</p>
        </div>
      </div>

      {/* Info Card */}
      <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-4 mb-6">
        <div className="flex items-start gap-3">
          <svg className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <div className="text-sm text-slate-300">
            <p className="font-medium text-blue-300 mb-1">How it works:</p>
            <ul className="space-y-1 text-slate-400">
              <li>• Your consent is signed with MetaMask (Ethereum)</li>
              <li>• Co-signed by our Constellation backend</li>
              <li>• Recorded immutably on the Metagraph</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Action Button */}
      <button
        onClick={handleConsent}
        disabled={!address || isLoading}
        className="w-full group relative px-6 py-4 rounded-xl font-bold text-white overflow-hidden transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:scale-[1.02]"
      >
        {/* Animated gradient background */}
        <div className={`absolute inset-0 bg-gradient-to-r from-green-500 via-emerald-500 to-green-500 ${!isLoading && address ? 'gradient-border' : 'bg-gradient-to-r from-slate-600 to-slate-700'}`}></div>
        
        {/* Button content */}
        <div className="relative flex items-center justify-center gap-3">
          {isLoading ? (
            <>
              <svg className="w-5 h-5 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              <span>Processing Transaction...</span>
            </>
          ) : (
            <>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>I AGREE - Sign with MetaMask</span>
            </>
          )}
        </div>
      </button>

      {/* Status Messages */}
      {!address && (
        <div className="mt-4 flex items-center gap-2 text-amber-400 bg-amber-400/10 border border-amber-400/30 rounded-lg p-3">
          <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <span className="text-sm font-medium">Please connect your wallet to continue</span>
        </div>
      )}

      {success && (
        <div className="mt-4 bg-green-500/10 border border-green-500/30 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <svg className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div>
              <p className="text-green-400 font-semibold mb-1">Success!</p>
              <p className="text-sm text-slate-300">{success}</p>
            </div>
          </div>
        </div>
      )}

      {error && (
        <div className="mt-4 bg-red-500/10 border border-red-500/30 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <svg className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div>
              <p className="text-red-400 font-semibold mb-1">Error</p>
              <p className="text-sm text-slate-300">{error}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
