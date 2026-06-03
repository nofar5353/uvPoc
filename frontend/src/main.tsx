// Vite entry point. This file mounts the React app onto the DOM node
// declared in index.html (<div id="root"></div>).
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';

// StrictMode opts the tree into extra dev-time checks (double-invoking
// effects, deprecated API warnings). It only affects development, not
// production builds.
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
