'use client';
// This creates a global "context" for our wallet state
// so we don't have to pass props around everywhere.

import { createContext, useContext, useState, ReactNode } from 'react';
import { ethers } from 'ethers';

interface WalletState {
  address: string | null;
  provider: ethers.BrowserProvider | null;
  connectWallet: () => Promise<void>;
}

const WalletContext = createContext<WalletState | null>(null);

export function WalletProvider({ children }: { children: ReactNode }) {
  const [address, setAddress] = useState<string | null>(null);
  const [provider, setProvider] = useState<ethers.BrowserProvider | null>(null);

  const connectWallet = async () => {
    if (typeof window.ethereum === 'undefined') {
      alert('MetaMask is not installed!');
      return;
    }

    try {
      // 1. Create a new provider
      const newProvider = new ethers.BrowserProvider(window.ethereum);
      
      // 2. Get the user's account
      const signer = await newProvider.getSigner();
      const userAddress = await signer.getAddress();
      
      // 3. Set the state
      setProvider(newProvider);
      setAddress(userAddress);
    } catch (err) {
      console.error('Failed to connect wallet:', err);
    }
  };

  return (
    <WalletContext.Provider value={{ address, provider, connectWallet }}>
      {children}
    </WalletContext.Provider>
  );
}

// Custom hook to easily access the wallet state
export function useWallet() {
  const context = useContext(WalletContext);
  if (!context) {
    throw new Error('useWallet must be used within a WalletProvider');
  }
  return context;
}
