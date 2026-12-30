import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Analytics } from '@vercel/analytics/react'
import './index.css'
import App from './App.jsx'

// Bağlantı koparsa tarayıcı resmi bir daha istemiyor; kırık kalmasın diye üç kez yeniden deneriz
const denemeler = new Map();
window.addEventListener(
  "error",
  ({ target: el }) => {
    if (!(el instanceof HTMLImageElement) || !el.src.startsWith(location.origin)) return;
    const adres = el.src.split("?")[0];
    const n = (denemeler.get(adres) || 0) + 1;
    if (n > 3) return;
    denemeler.set(adres, n);
    setTimeout(() => {
      if (el.isConnected && el.src.split("?")[0] === adres) el.src = `${adres}?tekrar=${n}`;
    }, 600 * n);
  },
  true
);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <Analytics />
  </StrictMode>,
)
