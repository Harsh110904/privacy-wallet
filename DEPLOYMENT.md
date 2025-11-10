# Deployment Guide

## Backend (Heroku/Railway)

1. Set environment variables:
```
PORT=5000
NODE_ENV=production
MONGO_URI=<your-mongodb-atlas-uri>
JWT_SECRET=<strong-random-secret>
JWT_EXPIRE=30d
FRONTEND_URL=<your-frontend-url>
```

2. Deploy:
```bash
cd backend
git push heroku main
```

## Frontend (Netlify/Vercel)

1. Build command: `npm run build`
2. Publish directory: `dist`
3. Environment variables:
```
VITE_API_URL=<your-backend-url>/api
```

## MongoDB Atlas

1. Create cluster
2. Whitelist IP addresses
3. Create database user
4. Get connection string

## Security Checklist

- [ ] Use HTTPS in production
- [ ] Set strong JWT_SECRET
- [ ] Configure CSP headers
- [ ] Enable secure cookies
- [ ] Whitelist CORS origins
- [ ] Use MongoDB Atlas with auth
- [ ] Enable rate limiting
- [ ] Add input validation
