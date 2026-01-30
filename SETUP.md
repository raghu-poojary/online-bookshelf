# Setup Guide

This guide will help you set up the BookShelf application on your local machine.

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- MongoDB account (local or Atlas)
- Stripe account
- Cloudinary account

## Step-by-Step Setup

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/bookstore-app.git
cd bookstore-app
```

### 2. Backend Setup

```bash
cd Backend
npm install
```

Copy `.env.example` to `.env` and fill in your credentials:

```bash
cp .env.example .env
```

Edit `.env` with your actual values:
- MongoDB connection string
- Cloudinary credentials
- JWT secrets
- Stripe secret key

### 3. Frontend Setup

```bash
cd ../Frontend
npm install
```

Copy `.env.example` to `.env` if needed:

```bash
cp .env.example .env
```

### 4. Start the Application

**Terminal 1 - Backend:**
```bash
cd Backend
npm start
```

**Terminal 2 - Frontend:**
```bash
cd Frontend
npm run dev
```

### 5. Access the Application

- Frontend: http://localhost:5173
- Backend API: http://localhost:4001

## Troubleshooting

### MongoDB Connection Issues
- Verify your connection string
- Check if MongoDB Atlas IP whitelist includes your IP
- Ensure network access is enabled

### Stripe Issues
- Use test keys for development
- Verify API keys are correct
- Check Stripe dashboard for logs

### Cloudinary Issues
- Verify cloud name, API key, and secret
- Check upload presets
- Verify image formats are supported

## Need Help?

Open an issue on GitHub or contact the maintainer.
