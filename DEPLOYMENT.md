# Vercel Deployment Guide

## Prerequisites
1. Make sure you have the OpenAI API key ready
2. Your code is pushed to GitHub

## Deployment Steps

### 1. Connect to Vercel
- Go to [vercel.com](https://vercel.com)
- Sign in with GitHub
- Click "New Project"
- Import your GitHub repository

### 2. Configure Environment Variables
In your Vercel project settings, add these environment variables:
- `OPENAI_API_KEY`: Your OpenAI API key (sk-...)

### 3. Deploy
- Vercel will automatically detect the configuration from `vercel.json`
- The frontend will be built from the root `package.json`
- The backend will be deployed as serverless functions

### 4. Verify Deployment
- Frontend: Your Vercel URL (e.g., `https://your-app.vercel.app`)
- Backend API: `https://your-app.vercel.app/api/`
- API Docs: `https://your-app.vercel.app/api/docs`

## How it Works
- Frontend requests go to `/api/*` and are routed to the Python backend
- Static files (React app) are served from the root
- The backend runs as serverless functions on Vercel

## Troubleshooting
- Check Vercel function logs for backend errors
- Ensure environment variables are set correctly
- Verify all dependencies are in `backend/requirements.txt`
