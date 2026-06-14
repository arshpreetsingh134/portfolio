import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App.jsx';

const hideBoot = () => {
  const b = document.getElementById('boot');
  const rootEl = document.querySelector('#root');
  if (b && rootEl && rootEl.childElementCount > 0) {
    b.style.opacity = '0';
    setTimeout(() => b && b.remove(), 420);
  } else {
    setTimeout(hideBoot, 60);
  }
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);

if (document.fonts) {
  document.fonts.ready.then(() => setTimeout(hideBoot, 80));
}
setTimeout(hideBoot, 1500);
