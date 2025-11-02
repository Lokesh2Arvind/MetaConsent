# 🚀 MetaConsent - Cross-Chain Consent Ledger

A revolutionary cross-chain hackathon demo that combines **Ethereum (MetaMask)** and **Constellation Network** to create an immutable consent ledger. This project demonstrates how cryptographic signatures from two different blockchain ecosystems can work together to create a transparent, auditable consent management system.

## 🎯 Project Overview

MetaConsent allows users to:
1. **Connect their MetaMask wallet** (Ethereum)
2. **Sign consent messages** with their Ethereum private key
3. **Co-sign with a company's Constellation key** via a secure backend
4. **Submit to a Metagraph validator** that verifies both signature types
5. **Query consent history** from the compliance dashboard

## 🏗️ Architecture

### Frontend (Next.js)
- **User-facing app** built with Next.js App Router
- **MetaMask integration** using ethers.js v6
- **Wallet context** for global state management
- **Responsive UI** with Tailwind CSS

### Backend (Next.js API Route)
- **Secure company signer** using Constellation keys
- **Server-side signing** with dag4.js
- **Environment-based key management**

### Metagraph Logic (Scala)
- **Cross-chain validator** (Bouncer pattern)
- **Dual signature verification**:
  - Ethereum signature validation (ECDSA/secp256k1)
  - Constellation signature validation
- **Trusted company whitelist**
- **Immutable consent ledger**

## 📦 Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Ethereum Integration | ethers.js v6 |
| Constellation Integration | @stardust-collective/dag4 |
| Wallet | MetaMask |

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- MetaMask browser extension
- A Constellation wallet (for company keys)

### Installation

1. **Clone and navigate to the project:**
   ```bash
   cd MetaConsent
   ```

2. **Dependencies are already installed!**
   The following packages have been added:
   - `ethers` - For MetaMask/Ethereum integration
   - `@stardust-collective/dag4` - For Constellation signing

3. **Configure environment variables:**
   
   Edit `.env.local` and replace the placeholder values:
   ```env
   COMPANY_PRIVATE_KEY="your_actual_constellation_private_key"
   NEXT_PUBLIC_COMPANY_PUBLIC_KEY="your_actual_constellation_public_key"
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```

5. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
MetaConsent/
├── src/
│   ├── app/
│   │   ├── (context)/
│   │   │   └── WalletContext.tsx      # Global wallet state provider
│   │   ├── api/
│   │   │   └── sign-company-consent/
│   │   │       └── route.ts           # Server-side Constellation signing
│   │   ├── components/
│   │   │   ├── ConnectButton.tsx      # MetaMask connection UI
│   │   │   └── ConsentForm.tsx        # Main consent form
│   │   ├── dashboard/
│   │   │   └── page.tsx               # Compliance dashboard
│   │   ├── globals.css                # Global styles
│   │   ├── layout.tsx                 # Root layout with WalletProvider
│   │   └── page.tsx                   # Home page
│   ├── lib/
│   │   └── onchain.ts                 # Blockchain interaction functions
│   └── types/
│       └── ethereum.d.ts              # TypeScript declarations for MetaMask
├── metagraph-logic/
│   └── validator.scala                # Metagraph validation logic plan
├── .env.local                         # Environment configuration
└── package.json
```

## 🔑 Key Features

### 1. MetaMask Integration
- Seamless wallet connection
- Personal message signing
- Address display and management

### 2. Cross-Chain Signatures
- **User Signature**: Ethereum ECDSA signature via MetaMask
- **Company Signature**: Constellation signature via backend API

### 3. Secure Backend
- Company keys never exposed to frontend
- Server-side signing with dag4.js
- Environment-based configuration

### 4. Metagraph Validator
The `validator.scala` file contains the plan for:
- Dual signature verification
- Company whitelist checking
- Cross-chain consent record storage
- Rejection of invalid signatures

### 5. Compliance Dashboard
- Query consent history by Ethereum address
- View all consent records
- Audit trail for regulatory compliance

## 🔐 How It Works

### User Flow

1. **User connects MetaMask** → Frontend creates BrowserProvider
2. **User clicks "I AGREE"** → Generates consent message with timestamp
3. **Backend signs** → API route signs with company's Constellation key
4. **User signs** → MetaMask prompts user to sign the same message
5. **Submit to Metagraph** → Package containing both signatures sent to validator
6. **Validator checks**:
   - Is company on trusted list?
   - Is Constellation signature valid?
   - Is Ethereum signature valid?
   - Does recovered address match?
7. **Record stored** → If all checks pass, consent is recorded on-chain

### Message Format

```
Company 'DAG_COMPANY_PUBKEY' (Constellation) offers 'Newsletter' consent to user '0xUSER_ADDRESS' (Ethereum) at TIMESTAMP
```

### Payload Structure

```typescript
{
  message: string,              // The consent message
  companySignature: string,     // Constellation signature
  userSignature: string,        // Ethereum signature
  companyPublicKey: string,     // Constellation public key
  userAddress: string           // Ethereum address (0x...)
}
```

## 🧪 Development Notes

### Current Status
- ✅ Frontend structure complete
- ✅ MetaMask integration functional
- ✅ Component architecture ready
- ✅ Backend API route scaffolded
- ⚠️ Mock signatures (replace with real dag4.js signing)
- ⚠️ Mock Metagraph submission (needs actual endpoint)
- 📝 Scala validator is a plan (needs implementation)

### TODO for Hackathon
1. **Implement real dag4.js signing** in `route.ts`
2. **Deploy a test Metagraph** and get API endpoint
3. **Update `submitToMetagraph()`** with real POST logic
4. **Implement Scala validator** with web3j + Constellation crypto
5. **Add error handling** for network failures
6. **Test cross-chain signature verification**

## 🎨 UI Components

### ConnectButton
Displays connection status and handles MetaMask connection.

### ConsentForm
The main interaction point - shows consent text and handles the signing flow.

### Dashboard
Query interface for viewing consent history by Ethereum address.

## 🔧 Configuration

### Environment Variables

| Variable | Description | Type |
|----------|-------------|------|
| `COMPANY_PRIVATE_KEY` | Company's Constellation private key | Server-side |
| `NEXT_PUBLIC_COMPANY_PUBLIC_KEY` | Company's Constellation public key | Client-side |

### TypeScript Configuration

The project includes custom type declarations for MetaMask's `window.ethereum` object in `src/types/ethereum.d.ts`.

## 🚨 Security Considerations

- ✅ Private keys stored in `.env.local` (not committed to git)
- ✅ Company signing happens server-side only
- ✅ User signatures require explicit MetaMask approval
- ⚠️ For production: Add rate limiting
- ⚠️ For production: Implement proper key management (HSM/KMS)
- ⚠️ For production: Add signature nonces to prevent replay attacks

## 📚 Learn More

### Ethereum/MetaMask
- [ethers.js Documentation](https://docs.ethers.org/v6/)
- [MetaMask Developer Docs](https://docs.metamask.io/)

### Constellation Network
- [Constellation Documentation](https://docs.constellationnetwork.io/)
- [dag4.js SDK](https://github.com/StardustCollective/dag4.js)

### Next.js
- [Next.js Documentation](https://nextjs.org/docs)
- [Next.js App Router](https://nextjs.org/docs/app)

## 🤝 Contributing

This is a hackathon demo project. Feel free to fork and experiment!

## 📄 License

MIT License - Built for hackathon demonstration purposes.

---

**Built with ❤️ for cross-chain innovation**

🌟 Star this repo if you find it useful!
