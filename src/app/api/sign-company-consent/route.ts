// This is our secure, server-side "backend".
// It signs messages with the COMPANY'S CONSTELLATION KEY.
import { NextResponse } from 'next/server';

// We need to import the Constellation crypto lib here
// Note: This is a placeholder, we'll need the real server-side signing logic.
// For the hackathon, we can just mock it.
import { dag4 } from '@stardust-collective/dag4'; // (We'd use the Node-compatible part)

const signCompanyMessage = async (message: string, privateKey: string) => {
  console.log('Server is signing message with CONSTELLATION key...');
  
  // TODO: Add actual dag4.js server-side signing logic.
  // const keyPair = dag4.keyStore.fromPrivateKey(privateKey);
  // const signature = dag4.sign(message, keyPair);
  
  // Mock signature for the hackathon
  const mockSignature = `CONST_SIG_FOR_${message.slice(0, 20)}`;
  return mockSignature;
};

export async function POST(request: Request) {
  try {
    const { message } = await request.json();
    const privateKey = process.env.COMPANY_PRIVATE_KEY;

    if (!privateKey) {
      throw new Error('COMPANY_PRIVATE_KEY is not set in .env.local');
    }

    // Sign the message securely on the server
    const companySignature = await signCompanyMessage(message, privateKey);

    return NextResponse.json({ companySignature });
  } catch (error: any) {
    console.error('Error in sign-company-consent API:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
