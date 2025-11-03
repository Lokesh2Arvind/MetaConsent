'use client';
import { useWallet } from '@/app/(context)/WalletContext';

export default function ConnectButton() {
  const { address, connectWallet } = useWallet();

  if (address) {
    return (
      <div className="flex items-center gap-3 px-4 py-2 rounded-xl glass border border-green-500/30">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          <span className="text-sm text-slate-300">Connected</span>
        </div>
        <div className="px-3 py-1 rounded-lg bg-green-500/20 text-green-300 font-mono text-sm font-medium">
          {address.substring(0, 6)}...{address.substring(address.length - 4)}
        </div>
      </div>
    );
  }

  return (
    <button
      onClick={connectWallet}
      className="group relative px-6 py-3 rounded-xl font-semibold text-white overflow-hidden transition-all hover:scale-105"
    >
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-pink-500 transition-transform group-hover:scale-110"></div>
      
      {/* Button content */}
      <div className="relative flex items-center gap-2">
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M22.05 6.35L20.7 8.45C19.35 10.9 16.65 12.5 13.7 12.5h-3.4c-2.95 0-5.65-1.6-7-4.05L1.95 6.35c-.3-.55-.15-1.25.35-1.6.5-.35 1.2-.25 1.55.25l1.35 2.1C6.5 9.05 8.9 10.5 11.5 10.5h1c2.6 0 5-1.45 6.3-3.4l1.35-2.1c.35-.5 1.05-.6 1.55-.25.5.35.65 1.05.35 1.6zM12 13c-4.42 0-8 3.58-8 8h16c0-4.42-3.58-8-8-8z"/>
        </svg>
        <span>Connect Wallet</span>
      </div>
    </button>
  );
}
