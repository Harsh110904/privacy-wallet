# Setup script for KYC Wallet Application
Write-Host "Setting up KYC Wallet Application..." -ForegroundColor Green

# Install root dependencies
Write-Host "Installing root dependencies..." -ForegroundColor Yellow
npm install

# Install frontend dependencies
Write-Host "Installing frontend dependencies..." -ForegroundColor Yellow
cd frontend
npm install

# Install backend dependencies
Write-Host "Installing backend dependencies..." -ForegroundColor Yellow
cd ..\backend
npm install

# Create .env files if they don't exist
Write-Host "Setting up environment files..." -ForegroundColor Yellow

# Frontend .env
if (-not (Test-Path "..\frontend\.env")) {
    @"
    VITE_API_BASE_URL=http://localhost:5000/api
    VITE_WS_URL=ws://localhost:5000
    VITE_APP_NAME="KYC Wallet"
    "@ | Out-File -FilePath "..\frontend\.env" -Encoding utf8
}

# Backend .env
if (-not (Test-Path ".env")) {
    @"
    # Server Configuration
    PORT=5000
    NODE_ENV=development

    # MongoDB Connection
    MONGO_URI=mongodb://localhost:27017/kyc_wallet

    # JWT
    JWT_SECRET=your_jwt_secret_key_here
    JWT_EXPIRE=30d
    JWT_COOKIE_EXPIRE=30

    # Frontend URL (for CORS)
    FRONTEND_URL=http://localhost:5173

    # Logging
    LOG_LEVEL=info
    "@ | Out-File -FilePath ".env" -Encoding utf8
}

Write-Host "Setup complete!" -ForegroundColor Green
Write-Host "To start the application, run: npm start" -ForegroundColor Cyan
Write-Host "Frontend will be available at: http://localhost:5173" -ForegroundColor Cyan
Write-Host "Backend API will be available at: http://localhost:5000" -ForegroundColor Cyan
