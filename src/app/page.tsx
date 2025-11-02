import ConnectButton from '@/app/components/ConnectButton';
import ConsentForm from '@/app/components/ConsentForm';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="w-full max-w-md">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">MetaConsent</h1>
          <ConnectButton />
        </div>
        
        <ConsentForm />
        
        <Link 
          href="/dashboard" 
          className="block text-center mt-6 text-blue-400 hover:underline"
        >
          Go to Compliance Dashboard &rarr;
        </Link>
      </div>
    </main>
  );
}

