import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App';

try {
  window.localStorage.removeItem('smofbar-theme');
  document.documentElement.classList.remove('dark');
  document.documentElement.style.colorScheme = 'light';
} catch {
  // ignore storage errors
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
