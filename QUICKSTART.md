# 🚀 Quick Start Guide

Get your Privacy-Preserving KYC Wallet running in 5 minutes!

## Prerequisites Check

```bash
node --version  # Should be 16+
mongod --version  # Should be 4.4+
```

## Step 1: Start MongoDB

```bash
mongod
```

Leave this terminal running.

## Step 2: Start Backend (New Terminal)

```bash
cd backend
npm install
npm run dev
```

You should see:
```
MongoDB connected
Server running on port 5001
```

## Step 3: Start Frontend (New Terminal)

```bash
cd frontend
npm install
npm run dev
```

You should see:
```
VITE ready in XXX ms
➜  Local:   http://localhost:3000/
```

## Step 4: Open Browser

Visit: **http://localhost:3000**

## Step 5: Create Your First Account

1. Click "Get Started" on the home page
2. Choose your role:
   - **Contractor**: If you want to store credentials
   - **Verifier**: If you want to verify others
3. Enter email and password
4. Click "Create Account"

## Step 6: Try It Out!

### As a Contractor:

1. Click "Add New" to create a credential
2. Fill in the form (use test data)
3. Submit - your data is encrypted locally!
4. View your encrypted credential in the wallet

### As a Verifier:

1. Click "New Request"
2. Enter a contractor ID (you'll need to create a contractor account first)
3. Select fields to verify
4. Submit request

### Generate a Proof (Contractor):

1. View pending verification requests
2. Click "Submit Zero-Knowledge Proof"
3. Proof is generated without revealing your data!

## 🎉 You're Done!

Your privacy-preserving KYC system is now running with:
- ✅ AES-256-GCM encryption
- ✅ Zero-knowledge proofs
- ✅ Blockchain anchoring
- ✅ Full privacy guarantees

## Common Issues

### Port Already in Use

If port 5001 or 3000 is busy:

**Backend:**
```bash
# Edit backend/.env
PORT=5002  # Change to any free port
```

**Frontend:**
```bash
# Edit frontend/vite.config.ts
server: { port: 3001 }  # Change to any free port
```

### MongoDB Not Running

```bash
# Start MongoDB
mongod

# Or on Windows:
net start MongoDB
```

### Dependencies Not Installing

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

## Next Steps

- 📖 Read [README.md](README.md) for full documentation
- 🔐 Check [FEATURES.md](FEATURES.md) for complete feature list
- 🚢 See [DEPLOYMENT.md](DEPLOYMENT.md) for production deployment

## Need Help?

- Check the browser console (F12) for errors
- Check backend terminal for server errors
- Ensure MongoDB is running
- Verify ports are not in use

---

Happy coding! 🔐✨
