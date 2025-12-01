# Final Steps for Constant Hosting

You are almost there. To have this running constantly on your public website (`taydenwhite.github.io`), you need to move the backend off your laptop and onto the cloud, then update your website to point to it.

## Step 1: Deploy the Backend (The "Listener")
Your backend (Node.js) needs to run 24/7 to listen to Twitter. GitHub Pages cannot do this (it only hosts static files).

**Action:** Deploy `twitter-backend` to a free host like **Render**.
1.  Push your `realtime-twitter` project to a GitHub repository.
2.  Go to [dashboard.render.com](https://dashboard.render.com/).
3.  Click **New +** -> **Web Service**.
4.  Connect your GitHub repository.
5.  Settings:
    *   **Root Directory**: `twitter-backend`
    *   **Build Command**: `npm install`
    *   **Start Command**: `node server.js`
    *   **Environment Variables** (Scroll down to "Advanced"):
        *   Key: `TWITTER_BEARER_TOKEN`
        *   Value: *(Paste your actual Twitter Bearer Token here)*
6.  Click **Create Web Service**.
7.  **Wait for it to deploy.** Render will give you a URL like `https://rubiks-listener-xyz.onrender.com`. **Copy this URL.**

## Step 2: Update Your Website Config
Now tell your Hugo site to look at the *real* backend, not `localhost`.

1.  Open `/Users/taydenwhite/taydenwhite.github.io/content/en/Projects/Rubik's Cubing/_index.md`
2.  Change the shortcode URL:
    ```markdown
    {{< rubiks-listener apiUrl="https://rubiks-listener-xyz.onrender.com" >}}
    ```
    *(Replace the URL with the one you got from Render).*

## Step 3: Commit and Publish Your Website
Send the changes (including the new JS/CSS files I generated) to GitHub.

**Run these commands in your terminal:**

```bash
cd /Users/taydenwhite/taydenwhite.github.io

# Add the new JS/CSS files and the content update
git add static/js/rubiks-listener.js static/js/rubiks-listener.css
git add "content/en/Projects/Rubik's Cubing/_index.md"
git add layouts/shortcodes/rubiks-listener.html

# Commit
git commit -m "Add live Rubik's Cube listener"

# Push to GitHub
git push origin main
```

**Done!**
*   **Backend:** Running on Render, listening to Twitter.
*   **Frontend:** Hosted on GitHub Pages, connecting to Render.
*   **Result:** Anyone visiting your site will see the real-time stream.

