import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// Mount to the div Hugo provides
const rootElement = document.getElementById('rubiks-listener-root');

if (rootElement) {
  ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  );
} else {
  // Fallback for local development (if index.html still has root)
  const localRoot = document.getElementById('root');
  if (localRoot) {
    ReactDOM.createRoot(localRoot).render(
      <React.StrictMode>
        <App />
      </React.StrictMode>,
    );
  } else {
    console.error('Hugo mount point #rubiks-listener-root not found!');
  }
}