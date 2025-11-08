import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// Initialize theme from storage or system preference before app renders
(() => {
  try {
    const stored = localStorage.getItem('theme');
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const mode = stored === 'dark' || stored === 'light' ? stored : prefersDark ? 'dark' : 'light';
    if (mode === 'dark') document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  } catch {}
})();

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);