# Deployment Guide

This guide covers deploying the BookShelf application to production.

## Backend Deployment

### Option 1: Heroku

1. Install Heroku CLI
2. Login: `heroku login`
3. Create app: `heroku create your-app-name`
4. Set environment variables:
   ```bash
   heroku config:set MongoDBURI=your_mongodb_uri
   heroku config:set JWT_SECRET=your_secret
   # ... add all other env variables
   ```
5. Deploy: `git push heroku main`

### Option 2: Railway

1. Connect GitHub repository
2. Add environment variables in Railway dashboard
3. Deploy automatically on push

### Option 3: Render

1. Create new Web Service
2. Connect repository
3. Set build command: `npm install`
4. Set start command: `npm start`
5. Add environment variables

## Frontend Deployment

### Option 1: Vercel

1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow prompts
4. Add environment variables in dashboard

### Option 2: Netlify

1. Connect GitHub repository
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Add environment variables

### Option 3: GitHub Pages

1. Build: `npm run build`
2. Install gh-pages: `npm install --save-dev gh-pages`
3. Add to package.json:
   ```json
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```
4. Deploy: `npm run deploy`

## Environment Variables

Ensure all environment variables are set in your hosting platform:

**Backend:**
- PORT
- MongoDBURI
- cloud_name
- api_key
- api_secret
- JWT_SECRET
- JWT_ADMIN_PASSWORD
- STRIPE_SECRET_KEY
- NODE_ENV=production

**Frontend:**
- VITE_API_URL (your backend URL)
- VITE_STRIPE_PUBLISHABLE_KEY

## Database Setup

Use MongoDB Atlas for production:
1. Create cluster
2. Set up network access
3. Create database user
4. Get connection string
5. Update MongoDBURI in environment variables

## Post-Deployment Checklist

- [ ] Test all API endpoints
- [ ] Verify payment processing
- [ ] Check image uploads
- [ ] Test authentication flow
- [ ] Verify CORS settings
- [ ] Check error handling
- [ ] Monitor logs
- [ ] Set up monitoring (optional)

## Security Considerations

- Use strong JWT secrets
- Enable HTTPS
- Set secure CORS origins
- Use environment variables (never commit secrets)
- Regular security updates
- Enable rate limiting (recommended)
