import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './index.css';
import { BrowserRouter as Router, useLocation } from 'react-router-dom';
import React from 'react';
import { CartProvider } from './hooks/useCart.jsx';

function AppWithRouter() {
  const location = useLocation();
  return <App location={location} />;
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Router>
      <CartProvider>
        <AppWithRouter />
      </CartProvider>
    </Router>
  </StrictMode>
);