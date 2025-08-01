import React, { createContext, useContext } from 'react';
import { useCart } from '../hooks/useCart.jsx';
import { Cart } from '../components/Cart';

const CartContext = createContext(null);

export const useCartContext = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCartContext must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const cart = useCart();

  return (
    <CartContext.Provider value={cart}>
      {children}
      <Cart />
    </CartContext.Provider>
  );
};