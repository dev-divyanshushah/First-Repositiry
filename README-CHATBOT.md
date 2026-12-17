# Ei8 AI Assistant — Setup & Deployment Guide

This guide covers configuring the Google Gemini API key, running the Ei8 website with the AI chatbot locally, and deploying to production.

## 1. Obtain & Configure Your Gemini API Key (Free Tier)

1. Sign in to [Google AI Studio](https://aistudio.google.com/apikey) and create a free-tier API key (do not link a paid billing account if you want to stay on the ₹0 free tier).
2. In the `ei8-main/` directory, copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
3. Open `.env` and set `GEMINI_API_KEY`:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   GEMINI_MODEL=gemini-2.5-flash
   PORT=5000
   CORS_ORIGIN=http://localhost:3000
   ```
4. Never commit `.env` to Git (it is already listed in `.gitignore`).

## 2. Run Locally

Start both the Express AI backend (`http://localhost:5000`) and the React dev server (`http://localhost:3000`) together:

```bash
npm run dev
```

Or run them in separate terminals:
- Backend: `npm run server`
- Frontend: `npm start` (proxies `/api/*` to `http://localhost:5000` via `"proxy"` in `package.json`)

## 3. Architecture Overview

- **Frontend (`src/components/Chatbot/`)**:
  - `Ei8Chatbot.jsx`: Lazy-loaded floating widget (`React.lazy` in `src/App.js`) across all routes.
  - `MarkdownMessage.jsx`: Renders Markdown, GFM tables, fenced code blocks with copy button, and internal React Router links.
- **Backend (`server/`)**:
  - `server/index.js`: Express API (`POST /api/chat`, `GET /api/health`) with input validation, sanitization, payload size limits (`24kb`), CORS, and per-IP rate limiting.
  - `server/knowledgeBase.js`: Structured Ei8 website knowledge base and lightweight RAG retriever.
  - `server/aiService.js`: Google Gemini (`@google/genai`) integration with server-side system prompt, context windowing, bounded output tokens, and timeout/quota error handling.

## 4. Production Deployment

### Option A: Single Node.js Server (Recommended)
1. Build the React frontend:
   ```bash
   npm run build
   ```
2. Set environment variables on your host (Render, Railway, Fly.io, AWS, Azure, etc.):
   - `NODE_ENV=production`
   - `GEMINI_API_KEY=<your-key>`
   - `GEMINI_MODEL=gemini-2.5-flash`
   - `PORT=5000` (or the host's assigned `PORT`)
   - `CORS_ORIGIN=https://your-domain.com`
3. Start the server:
   ```bash
   npm run server
   ```
   When `NODE_ENV=production` and `build/` exists, `server/index.js` serves the React app and handles `/api/chat` from the same origin.

### Option B: Separate Frontend & Backend
If you host the static `build/` on Vercel, Netlify, or S3/CloudFront:
- Deploy `server/` as a Node.js service.
- Set `CORS_ORIGIN` on the backend to your frontend URL.
- Configure your frontend host's rewrite/proxy rule so `/api/*` forwards to your backend URL.
