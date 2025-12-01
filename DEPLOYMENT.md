# Deployment Guide

This project consists of two parts that need to be deployed separately:
1. **Backend**: Node.js server (needs to run constantly).
2. **Frontend**: React app (static files).

## Part 1: Deploying the Backend (e.g., Render.com)

Since GitHub Pages only hosts static sites, you need a separate host for the Node.js backend. [Render](https://render.com) is a good option with a free tier that supports WebSockets.

1.  **Push your code to GitHub**: Make sure this entire project is in a GitHub repository.
2.  **Create a Web Service on Render**:
    *   Connect your GitHub account.
    *   Select your repository.
    *   **Root Directory**: `twitter-backend`
    *   **Build Command**: `npm install`
    *   **Start Command**: `node server.js`
    *   **Environment Variables**: Add these in the Render dashboard:
        *   `TWITTER_BEARER_TOKEN`: Your actual Twitter API Bearer Token.
        *   `PORT`: `3001` (or leave blank, Render sets this automatically).

Once deployed, Render will give you a URL (e.g., `https://rubiks-listener.onrender.com`). Copy this URL.

## Part 2: Deploying the Frontend (GitHub Pages)

The frontend will connect to your new backend URL and can be hosted on GitHub Pages.

1.  **Update Frontend Config**:
    *   In your local development, create a `.env` file in `twitter-frontend/` (or set it in your build pipeline).
    *   Add: `VITE_API_URL=https://your-backend-url.onrender.com` (replace with your actual backend URL).

2.  **Build and Deploy**:
    *   If you are deploying to `taydenwhite.github.io/realtime-twitter` (a project page):
        *   Update `vite.config.js` to include `base: '/realtime-twitter/'`.
    *   Run `npm run build` inside `twitter-frontend`.
    *   This creates a `dist` folder. You can upload the contents of `dist` to your GitHub Pages repo.

## Part 3: Embedding in your Website

Once the frontend is live (e.g., at `https://taydenwhite.github.io/rubiks-listener`), you can embed it into your main site (`taydenwhite.github.io`) using an iframe.

```html
<iframe 
  src="https://taydenwhite.github.io/rubiks-listener" 
  width="100%" 
  height="600px" 
  style="border: none; border-radius: 8px;"
></iframe>
```

Alternatively, since your main site is likely also React or HTML, you can copy the `App.jsx` logic directly into your main site's codebase, ensuring you install `socket.io-client` and point it to your backend URL.

