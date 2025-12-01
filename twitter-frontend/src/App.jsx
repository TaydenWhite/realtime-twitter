import React, { useState, useEffect } from 'react';
import io from 'socket.io-client';
import './App.css';

// Get API URL from Hugo-injected global variable, or fallback to localhost/env
const API_URL = window.RUBIKS_API_URL || import.meta.env.VITE_API_URL || 'http://localhost:3001';

function App() {
  const [tweets, setTweets] = useState([]);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    const socket = io(API_URL);

    socket.on('connect', () => {
      setConnected(true);
      console.log('Connected to stream backend');
    });

    socket.on('disconnect', () => {
      setConnected(false);
      console.log('Disconnected from stream backend');
    });

    socket.on('tweet', (tweet) => {
      const newTweet = { ...tweet.data, user: tweet.includes.users[0] };
      setTweets(currentTweets => [newTweet, ...currentTweets]);
    });
    
    return () => { 
      socket.disconnect(); 
    };
  }, []);

  return (
    <div className="App">
      <header className="stream-header">
        <h3>Real-Time Rubik's Cube Stream</h3>
        <div className={`status-indicator ${connected ? 'connected' : 'disconnected'}`}>
          <span className="status-dot"></span>
          {connected ? 'Live' : 'Connecting...'}
        </div>
      </header>
      
      <div className="tweet-container">
        {tweets.length === 0 ? (
          <div className="empty-state">
            <p>Waiting for new tweets...</p>
            <small>Listening for "Rubik's Cube", "GAN 365", etc.</small>
          </div>
        ) : (
          <div className="tweet-list">
            {tweets.map((tweet) => (
              <Tweet key={tweet.id} tweet={tweet} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function Tweet({ tweet }) {
  return (
    <div className="tweet-card">
      <div className="tweet-header">
        <img 
          src={tweet.user?.profile_image_url} 
          alt={tweet.user?.name} 
          className="user-avatar"
          onError={(e) => {e.target.style.display='none'}} // Hide broken images
        />
        <div className="user-info">
          <span className="name">{tweet.user?.name}</span>
          <span className="username">@{tweet.user?.username}</span>
        </div>
      </div>
      <div className="tweet-body">
        <p>{tweet.text}</p>
      </div>
    </div>
  );
}

export default App;