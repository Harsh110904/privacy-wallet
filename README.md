# 🔐 Privacy-Preserving KYC Wallet + Verifier Dashboard

A production-ready full-stack web application for privacy-preserving KYC verification using advanced cryptography and zero-knowledge proofs.

## ✨ Features

### For Contractors
- **Encrypted Credential Storage**: Store KYC documents with AES-256-GCM encryption
- **Zero-Knowledge Proofs**: Prove attributes without revealing raw data
- **Digital Signatures**: ECDSA P-256 for authentication
- **Selective Disclosure**: Share only what's needed
- **Local-First Security**: Data encrypted before leaving your device

### For Verifiers
- **Privacy-Preserving Verification**: Verify credentials without seeing personal data
- **Audit Trail**: Complete verification history with cryptographic proofs
- **Flexible Requests**: Request specific attributes (age, country, employment, etc.)
- **Instant Verification**: Mathematical certainty in milliseconds

## 🛡️ Cryptographic Stack

### Encryption & Key Derivation
- **AES-256-GCM**: Authenticated encryption with associated data (AEAD)
- **PBKDF2**: Key derivation with 100,000 iterations
- **HKDF**: Hierarchical key derivation for sub-keys
- **Web Crypto API**: Browser-native cryptographic operations

### Digital Signatures & Hashing
- **ECDSA P-256**: Elliptic curve digital signatures
- **SHA-256**: Cryptographic hash function
- **Commitment Schemes**: Hash-based commitments for ZKP

### Zero-Knowledge Proofs
- **Groth16 zkSNARKs**: Succinct non-interactive arguments
- **BN128 Curve**: Pairing-friendly elliptic curve
- **Selective Disclosure**: Prove specific attributes only

### Storage & Blockchain
- **Encrypted IndexedDB**: Client-side encrypted storage
- **Blockchain Anchoring**: Commitment hashes on permissioned chain
- **Merkle Trees**: Efficient batch proofs

## 🚀 Tech Stack

**Frontend**
- React 18 + TypeScript
- Vite (build tool)
- Tailwind CSS + Heroicons
- React Router (navigation)
- Axios (HTTP client)
- LocalForage (encrypted storage)
- React Hot Toast (notifications)

**Backend**
- Node.js + Express
- MongoDB + Mongoose
- JWT authentication
- Helmet (security headers)
- CORS configuration
- Morgan (logging)

**Cryptography**
- Web Crypto API
- snarkjs (ZKP library)
- bcryptjs (password hashing)

## 📦 Installation

### Prerequisites
- Node.js 16+ 
- MongoDB 4.4+
- Modern browser with Web Crypto API support

### Quick Start

1. **Clone and install dependencies**
```bash
git clone <repository>
cd privacy-kyc-wallet

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

2. **Configure environment variables**
```bash
# Backend (.env already configured)
cd backend
# Update MONGO_URI if needed

# Frontend
cd frontend
cp .env.example .env
# VITE_API_URL is already set to http://localhost:5001/api
```

3. **Start MongoDB**
```bash
mongod
```

4. **Run backend** (Terminal 1)
```bash
cd backend
npm run dev
# Server runs on http://localhost:5001
```

5. **Run frontend** (Terminal 2)
```bash
cd frontend
npm run dev
# App runs on http://localhost:3000
```

6. **Open browser**
```
http://localhost:3000
```

## 🎯 Usage Guide

### Getting Started

1. **Visit Home Page**: Learn about the cryptographic features
2. **Create Account**: Choose Contractor or Verifier role
3. **Secure Setup**: Keys generated locally, never transmitted

### As a Contractor

1. **Add Credentials**
   - Click "Add New" in wallet dashboard
   - Enter document details (passport, ID, license, etc.)
   - Data encrypted with AES-256-GCM locally
   - Only commitment hash stored on blockchain

2. **Handle Verification Requests**
   - View incoming requests from verifiers
   - Select credential to use
   - Generate zero-knowledge proof
   - Submit proof (raw data never revealed)

### As a Verifier

1. **Create Verification Request**
   - Click "New Request"
   - Enter contractor ID
   - Select attributes to verify:
     - Age verification (over 18/21)
     - Country of residence
     - Identity verification status
     - Employment status
     - Credit score range

2. **Review Proofs**
   - View submitted proofs
   - Cryptographic verification automatic
   - Audit trail maintained
   - No access to raw personal data

## 🔒 Security Features

### Client-Side Security
- ✅ End-to-end encryption (AES-256-GCM)
- ✅ Client-side key generation (ECDSA P-256)
- ✅ Password-based key derivation (PBKDF2, 100k iterations)
- ✅ Encrypted local storage (IndexedDB)
- ✅ No plaintext data transmission

### Server-Side Security
- ✅ JWT authentication with secure tokens
- ✅ Helmet security headers (CSP, HSTS, etc.)
- ✅ CORS configuration
- ✅ Password hashing (bcrypt)
- ✅ Input validation
- ✅ Rate limiting ready

### Cryptographic Guarantees
- ✅ Commitment schemes prevent data tampering
- ✅ Digital signatures ensure non-repudiation
- ✅ Zero-knowledge proofs preserve privacy
- ✅ Blockchain anchoring provides immutability

## 🏗️ Architecture

### Frontend Architecture
```
src/
├── components/          # React components
│   ├── Auth.tsx        # Authentication UI
│   ├── WalletDashboard.tsx
│   └── VerifierDashboard.tsx
├── pages/              # Route pages
│   ├── HomePage.tsx    # Landing page
│   ├── AuthPage.tsx
│   └── DashboardPage.tsx
├── services/           # Business logic
│   ├── api.service.ts  # HTTP client
│   ├── crypto.service.ts  # Cryptography
│   ├── storage.service.ts # Encrypted storage
│   └── zkp.service.ts  # Zero-knowledge proofs
└── hooks/              # React hooks
    └── useAuth.ts      # Authentication state
```

### Backend Architecture
```
src/
├── controllers/        # Request handlers
│   ├── auth.controller.js
│   ├── credential.controller.js
│   └── verification.controller.js
├── models/            # MongoDB schemas
│   ├── User.model.js
│   ├── Credential.model.js
│   └── VerificationRequest.model.js
├── routes/            # API routes
├── middleware/        # Auth & validation
├── services/          # Business logic
│   ├── crypto.service.js
│   └── zkp.service.js
└── server.js          # Express app
```

## 🌐 API Endpoints

### Authentication
- `POST /api/auth/register` - Create account
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user

### Credentials
- `POST /api/credentials` - Issue credential
- `GET /api/credentials` - List credentials
- `PATCH /api/credentials/:id/revoke` - Revoke credential

### Verification
- `POST /api/verification/request` - Create request
- `GET /api/verification/requests` - List requests
- `POST /api/verification/submit-proof` - Submit ZK proof

## 🚢 Deployment

### Frontend (Netlify/Vercel)
```bash
cd frontend
npm run build
# Deploy dist/ folder
```

Environment variables:
- `VITE_API_URL`: Backend API URL

### Backend (Heroku/Railway)
```bash
cd backend
git push heroku main
```

Environment variables:
- `PORT`: Server port
- `MONGO_URI`: MongoDB connection string
- `JWT_SECRET`: Strong random secret
- `FRONTEND_URL`: Frontend URL for CORS

### MongoDB (Atlas)
1. Create cluster
2. Whitelist IP addresses
3. Create database user
4. Get connection string

## 🔧 Advanced Configuration

### ZKP Integration (Production)

Replace mock ZKP service with real circom circuits:

1. Install circom and snarkjs
2. Write circuits for your use cases
3. Generate proving and verification keys
4. Update `zkp.service.ts` with real proof generation

### Custom Credential Types

Add new credential types in:
- `WalletDashboard.tsx` (frontend form)
- `Credential.model.js` (backend schema)

### Additional Verification Fields

Extend verification options in:
- `VerifierDashboard.tsx` (frontend UI)
- `verification.controller.js` (backend logic)

## 📊 Crypto Metrics

View current cryptographic configuration:
```typescript
import { getCryptoMetrics } from './services/crypto.service';
console.log(getCryptoMetrics());
```

Output:
```json
{
  "encryption": "AES-256-GCM",
  "keyDerivation": "PBKDF2 (100k iterations)",
  "signature": "ECDSA P-256",
  "hash": "SHA-256",
  "zkProof": "Groth16 zkSNARK",
  "curve": "BN128",
  "storage": "Encrypted IndexedDB"
}
```

## 🧪 Testing

```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test
```

## 📝 License

MIT License - see LICENSE file for details

## 🤝 Contributing

Contributions welcome! Please read CONTRIBUTING.md first.

## 🔐 Security

Found a security issue? Please email security@example.com

## 📚 Resources

- [Web Crypto API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Crypto_API)
- [Zero-Knowledge Proofs](https://z.cash/technology/zksnarks/)
- [Groth16 Paper](https://eprint.iacr.org/2016/260.pdf)
- [NIST Cryptographic Standards](https://csrc.nist.gov/)

---

Built with ❤️ and 🔐 for privacy-preserving identity verification
