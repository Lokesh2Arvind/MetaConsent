'use client';
import { useWallet } from '@/app/(context)/WalletContext';

export default function ConnectButton() {
  const { address, connectWallet } = useWallet();

  if (address) {
    return (
      <div className="p-2 border rounded-lg bg-green-900 text-green-200">
        Connected: {address.substring(0, 6)}...{address.substring(address.length - 4)}
      </div>
    );
  }

  return (
    <button
      onClick={connectWallet}
      className="px-4 py-2 font-semibold text-white bg-orange-600 rounded-lg shadow-md hover:bg-orange-700"
    >
      Connect MetaMask
    </button>
  );
}
