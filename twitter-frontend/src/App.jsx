// src/App.jsx
import React, { useState, useEffect } from 'react';
import io from 'socket.io-client';
import './App.css'; // We'll add some basic styles

// Connect to your backend server
const socket = io('http://localhost:3001');

function App() {
  // Store tweets in state
  const [tweets, setTweets] = useState([]);

  // This useEffect hook runs once when the component mounts
  useEffect(() => {
    // Listen for 'tweet' events from the backend
    socket.on('tweet', (tweet) => {
      // The 'tweet' object has 'data' (the tweet) and 'includes' (user info)
      const newTweet = { ...tweet.data, user: tweet.includes.users[0] };

      // Add new tweets to the *start* of the list
      setTweets(currentTweets => [newTweet, ...currentTweets]);
    });

    // Clean up the socket connection when the component unmounts
    return () => {
      socket.disconnect();
    };
  }, []); // The empty array [] means this effect runs only once

  return (
    <div className="App">
      <h1>Real-Time Twitter Stream</h1>
      <div className="tweet-list">
        {tweets.map((tweet) => (
          <Tweet key={tweet.id} tweet={tweet} />
        ))}
      </div>
    </div>
  );
}

// A simple component to render a single tweet
function Tweet({ tweet }) {
  return (
    <div className="tweet">
      <img src={tweet.user.profile_image_url} alt={`${tweet.user.name}'s avatar`} />
      <div className="tweet-content">
        <strong>{tweet.user.name}</strong>
        <span className="username">@{tweet.user.username}</span>
        <p>{tweet.text}</p>
      </div>
    </div>
  );
}

export default App;