# ⚡ MetaConsent - Quick Start Guide

## 🎯 What You Have

Your **MetaConsent** project is fully initialized and ready to run! All dependencies are installed, and the project structure is complete.

## ✅ Project Status

- ✅ **Dependencies installed**: ethers.js & dag4.js
- ✅ **Project structure created**: All files and folders in place
- ✅ **TypeScript configured**: No compilation errors
- ✅ **Build successful**: Production build verified
- ⚠️ **Environment setup needed**: Add your keys to `.env.local`

## 🚀 3 Steps to Launch

### Step 1: Configure Your Keys

Edit `.env.local` in the root directory:

```env
COMPANY_PRIVATE_KEY="your_constellation_private_key_here"
NEXT_PUBLIC_COMPANY_PUBLIC_KEY="your_constellation_public_key_here"
```

> **Note**: These are Constellation Network keys, not Ethereum keys!

### Step 2: Start the Dev Server

```bash
npm run dev
```

### Step 3: Open Your Browser

Navigate to: **http://localhost:3000**

## 🎮 How to Test

1. **Click "Connect MetaMask"** - MetaMask popup should appear
2. **Connect your wallet** - Your address will display
3. **Click "I AGREE"** - MetaMask will ask you to sign twice:
   - First: Backend signs with Constellation key
   - Second: You sign with MetaMask
4. **View Dashboard** - Click the link to see consent history

## 📂 Key Files You'll Work With

### For Frontend Changes:
- `src/app/components/ConsentForm.tsx` - Main consent UI
- `src/app/components/ConnectButton.tsx` - Wallet connection
- `src/app/page.tsx` - Home page layout

### For Backend Changes:
- `src/app/api/sign-company-consent/route.ts` - Company signing logic
- `src/lib/onchain.ts` - Blockchain interaction functions

### For Metagraph Integration:
- `metagraph-logic/validator.scala` - Validation logic plan

## 🔧 Next Steps for Production

1. **Replace Mock Signing**
   - In `route.ts`, implement real dag4.js signing
   - Currently returns mock signature: `CONST_SIG_FOR_...`

2. **Connect to Real Metagraph**
   - In `onchain.ts`, update `submitToMetagraph()`
   - Add actual POST request to Metagraph API
   - Currently uses 1-second mock delay

3. **Implement Scala Validator**
   - Follow the plan in `validator.scala`
   - Import web3j for Ethereum verification
   - Import Constellation crypto library
   - Implement dual signature validation

4. **Test Cross-Chain Validation**
   - Deploy test Metagraph
   - Submit real cross-chain transactions
   - Verify both signatures are checked

## 🐛 Troubleshooting

### MetaMask Not Detected
- Ensure MetaMask extension is installed
- Refresh the page after installing
- Check browser console for errors

### Build Errors
```bash
npm run build
```
Should complete without errors. If not, check TypeScript configuration.

### Environment Variables Not Working
- File must be named `.env.local` exactly
- Must be in project root directory
- Restart dev server after changes

## 📖 Full Documentation

See `README_METACONSENT.md` for complete documentation including:
- Detailed architecture
- Security considerations
- Message format specifications
- API payload structures

## 🎉 You're Ready!

Your MetaConsent cross-chain consent ledger is initialized and ready for the hackathon. Happy coding! 🚀

---

**Need help?** Check the comprehensive README or review the inline code comments.
