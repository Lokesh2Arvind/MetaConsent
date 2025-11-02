'use client';
// This file holds our functions for interacting with chains.
// It will have both MetaMask (user) and Metagraph (submit) logic.
import { ethers } from 'ethers';

// 1. Sign a message with METAMASK
export const signUserMessageWithMetaMask = async (
  provider: ethers.BrowserProvider,
  message: string
): Promise<string> => {
  try {
    const signer = await provider.getSigner();
    const signature = await signer.signMessage(message);
    return signature;
  } catch (err) {
    console.error('User rejected signature:', err);
    throw new Error('User rejected signature');
  }
};

// 2. Submit the final package to our Metagraph Bouncer
export const submitToMetagraph = async (payload: {
  message: string;
  companySignature: string; // Constellation sig
  userSignature: string;    // Ethereum sig
  companyPublicKey: string; // Constellation pubkey
  userAddress: string;      // Ethereum address
}) => {
  console.log('Submitting CROSS-CHAIN package to Metagraph:', payload);
  // TODO: Add fetch() logic to POST to our *actual* Metagraph's API URL
  
  await new Promise(resolve => setTimeout(resolve, 1000)); // Fake network delay
  return { success: true, transactionHash: '0x123abc... (Metagraph TX)' };
};

// 3. Read from the Metagraph
export const fetchConsentHistory = async (userAddress: string) => {
  console.log('Fetching history for ETH address:', userAddress);
  // TODO: Add fetch() logic to GET from our Metagraph's read-API
  
  await new Promise(resolve => setTimeout(resolve, 1000)); // Fake network delay
  
  // Mock response for the dashboard
  const mockHistory = [
    `Company 'DAG_COMPANY_PUBKEY' offers 'Newsletter' consent to user '${userAddress}' at 123456789`,
  ];
  return mockHistory;
};
