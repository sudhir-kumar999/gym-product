import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Products } from './pages/Products';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { Categories } from './pages/Categories';
import { Login } from './pages/Login';
import { Signup } from './pages/Signup';
import { CartProvider } from './context/CartContext';
import { useDarkMode } from './hooks/useDarkMode';
import { ProductDetails } from './pages/ProductDetails';
import ChatWithAI from './pages/ChatWithAI';
import ChatWithAIPopup from './components/ChatWithAIPopup';
import { useEffect } from 'react';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

function App({ location }) {
  const [isDark, setIsDark] = useDarkMode();
  // Remove isProductDetails logic

  return (
    <CartProvider>
      <div className={`min-h-screen ${isDark ? 'dark' : ''}`}>
        <div className="bg-white dark:bg-gray-900 transition-colors duration-300">
          <ScrollToTop />
          <Navbar isDark={isDark} toggleDark={() => setIsDark(!isDark)} />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/products" element={<Products />} />
              <Route path="/categories" element={<Categories />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/product/:id"  element={<ProductDetails />} />
              <Route path="/chat" element={<ChatWithAI />} />
            </Routes>
          </main>
          <Footer />
          <ChatWithAIPopup />
        </div>
      </div>
    </CartProvider>
  );
}

export default App;