// server.js
require('dotenv').config(); // Load environment variables
const http = require('http');
const express = require('express');
const { Server } = require("socket.io");
const { TwitterApi } = require('twitter-api-v2');

const app = express();
const server = http.createServer(app);

// Health check endpoint for deployment platforms
app.get('/health', (req, res) => {
  res.status(200).send('OK');
});

// Attach socket.io to the server, allowing CORS for your React app
const io = new Server(server, {
  cors: {
    origin: [
      "http://localhost:3000", // Local development
      "http://localhost:5173", // Vite local development
      "http://localhost:1313", // Hugo local development
      "https://taydenwhite.github.io" // Production frontend
    ],
    methods: ["GET", "POST"]
  }
});

const PORT = process.env.PORT || 3001; // Port for your backend
const twitterClient = new TwitterApi(process.env.TWITTER_BEARER_TOKEN);

// This is the rule for the stream
//const rules = [{ value: '#javascript lang:en' }]; // Listen for #javascript tweets in English
const rules = [{ value: '("Rubik\'s Cube" OR "GAN 365" OR "new rubiks cube" OR "rubiks") lang:en' }];

async function initializeStream() {
  try {
    // Get and delete any existing rules
    const existingRules = await twitterClient.v2.streamRules();
    if (existingRules.data) {
      await twitterClient.v2.updateStreamRules({
        delete: { ids: existingRules.data.map(rule => rule.id) }
      });
    }

    // Add our new rule
    await twitterClient.v2.updateStreamRules({
      add: rules
    });

    console.log('Stream rules updated. Connecting to stream...');

    // Connect to the stream
    const stream = await twitterClient.v2.searchStream({
      'tweet.fields': ['author_id', 'created_at'],
      'expansions': ['author_id'],
      'user.fields': ['name', 'username', 'profile_image_url']
    });

    // Turn on auto-reconnect
    stream.autoReconnect = true;

    // Listen for data
    stream.on('data event', (tweet) => {
      console.log('Got a tweet:', tweet.data.text);
      // Emit the tweet data to all connected clients
      io.emit('tweet', tweet); 
    });

  } catch (error) {
    console.error('Error with Twitter Stream:', error);
  }
}

// On a new client connection...
io.on('connection', (socket) => {
  console.log('A user connected!');
  socket.on('disconnect', () => {
    console.log('User disconnected');
  });
});

server.listen(PORT, () => {
  console.log(`Backend server listening on *:${PORT}`);
  initializeStream(); // Start the stream when the server starts
});