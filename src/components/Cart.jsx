import React, { useState } from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '../hooks/useCart.jsx';

export const Cart = () => {
  const {
    cartItems,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    getTotalPrice,
    clearCart
  } = useCart();
  const [showCheckout, setShowCheckout] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', address: '' });
  const [formError, setFormError] = useState('');

  if (!isCartOpen && !showCheckout && !orderComplete) return null;

  const handleCheckout = (e) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.address) {
      setFormError('Please fill all fields.');
      return;
    }
    setFormError('');
    setOrderComplete(true);
    clearCart();
    setTimeout(() => {
      setOrderComplete(false);
      setShowCheckout(false);
      setIsCartOpen(false);
      setForm({ name: '', phone: '', address: '' });
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm pt-8">
      {/* Checkout Modal Overlay */}
      {showCheckout && !orderComplete && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70">
          <form onSubmit={handleCheckout} className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl p-8 w-full max-w-md mx-auto flex flex-col gap-4 relative z-[10000]">
            <button type="button" onClick={() => setShowCheckout(false)} className="absolute top-2 right-2 p-2 bg-gray-100 dark:bg-gray-800 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-all">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-700 dark:text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
            <h2 className="text-2xl font-bold mb-2 text-center">Shipping Details</h2>
            <input type="text" placeholder="Full Name" className="p-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
            <input type="tel" placeholder="Phone Number" className="p-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
            <textarea placeholder="Address" className="p-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 resize-none" value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} />
            {formError && <div className="text-red-500 text-sm text-center">{formError}</div>}
            <button type="submit" className="w-full py-3 bg-gradient-to-r from-red-500 to-orange-500 text-white rounded-xl font-bold text-lg shadow-lg hover:from-red-600 hover:to-orange-600 transition-all duration-300">Place Order</button>
          </form>
        </div>
      )}
      {/* Order Complete Overlay */}
      {orderComplete && (
        <div className="fixed inset-0 z-[10001] flex items-center justify-center bg-black/70">
          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl p-8 w-full max-w-md mx-auto flex flex-col items-center gap-4 z-[10002]">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-green-500 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
            <h2 className="text-2xl font-bold mb-2 text-center">Order Completed!</h2>
            <p className="text-gray-700 dark:text-gray-300 text-center">Thank you for your purchase. Your order has been placed successfully.</p>
          </div>
        </div>
      )}
      {/* Cart Panel */}
      {isCartOpen && (
        <div className="relative w-full max-w-4xl bg-white dark:bg-gray-900 rounded-2xl shadow-2xl flex flex-col md:flex-row overflow-hidden animate-fade-in-up items-center justify-center mx-auto my-auto">
          {/* Close Button - always visible at top right */}
          <button
            onClick={() => setIsCartOpen(false)}
            className="absolute top-2 right-2 md:top-4 md:right-4 p-3 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 shadow-lg rounded-full hover:bg-red-100 dark:hover:bg-red-900/30 transition-all z-50"
            aria-label="Close Cart"
            title="Close Cart"
            style={{ zIndex: 100 }}
          >
            <X className="h-8 w-8 text-red-500 font-bold" />
          </button>

          {/* Empty Cart */}
          {cartItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center w-full py-24 px-8 text-center">
              <img src="https://img.icons8.com/ios-filled/200/cccccc/shopping-cart.png" alt="Empty Cart" className="w-32 h-32 mb-6 opacity-60" />
              <h2 className="text-2xl font-bold text-gray-700 dark:text-gray-200 mb-2">Your cart is empty</h2>
              <p className="text-gray-500 dark:text-gray-400 mb-6">Add some products to get started!</p>
              <button
                onClick={() => setIsCartOpen(false)}
                className="px-6  py-3 bg-gradient-to-r from-red-500 to-orange-500 text-white rounded-xl font-bold shadow-lg hover:from-red-600 hover:to-orange-600 transition-all duration-300"
              >
                Start Shopping
              </button>
            </div>
          ) : (
            <>
              {/* Cart Items List */}
              <div className="flex-1 p-8 overflow-y-auto min-w-[320px] max-w-[60%] pt-20">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                  <ShoppingBag className="h-6 w-6 text-red-500" />
                  My Cart ({cartItems.length})
                </h2>
                <div className="space-y-6">
                  {cartItems.map((item, index) => (
                    <div
                      key={item.product.id}
                      className="flex items-center gap-4 bg-gray-50 dark:bg-gray-800 p-4 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 relative"
                    >
                      {/* Remove (X) button for mobile */}
                      <button
                        onClick={() => removeFromCart(item.product.id)}
                        className="absolute top-2 right-2 md:hidden p-2 rounded-full bg-red-100 dark:bg-red-900/20 text-red-500 hover:bg-red-200 dark:hover:bg-red-800 z-20"
                        aria-label="Remove from cart"
                      >
                        <X className="h-5 w-5" />
                      </button>
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-20 h-20 object-cover rounded-lg border border-gray-200 dark:border-gray-700"
                      />
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-gray-900 dark:text-white text-base truncate">
                          {item.product.name}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">₹{item.product.price} each</p>
                        <div className="flex items-center gap-2 mt-2">
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                            className="p-1 bg-gray-200 dark:bg-gray-700 rounded-full hover:bg-gray-300 dark:hover:bg-gray-600 transition-all"
                          >
                            <Minus className="h-4 w-4" />
                          </button>
                          <span className="w-8 text-center font-semibold">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                            className="p-1 bg-gray-200 dark:bg-gray-700 rounded-full hover:bg-gray-300 dark:hover:bg-gray-600 transition-all"
                          >
                            <Plus className="h-4 w-4" />
                          </button>
                          {/* Existing remove button for desktop */}
                          <button
                            onClick={() => removeFromCart(item.product.id)}
                            className="hidden md:inline p-1 bg-red-100 dark:bg-red-900/20 text-red-500 rounded-full hover:bg-red-200 dark:hover:bg-red-800 transition-all"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                      <div className="text-lg font-bold text-red-500">₹{(item.product.price * item.quantity).toFixed(2)}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Summary & Payment */}
              <div className="w-full max-w-md bg-gray-50 dark:bg-gray-900 border-l border-gray-200 dark:border-gray-700 p-8 flex flex-col justify-between min-h-full">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Order Summary</h3>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-700 dark:text-gray-300">Subtotal</span>
                    <span className="font-semibold text-gray-900 dark:text-white">₹{getTotalPrice().toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-700 dark:text-gray-300">Shipping</span>
                    <span className="font-semibold text-green-600 dark:text-green-300">Free</span>
                  </div>
                  <div className="flex justify-between items-center mb-4 border-t border-gray-200 dark:border-gray-700 pt-4">
                    <span className="text-lg font-bold text-gray-900 dark:text-white">Total</span>
                    <span className="text-2xl font-bold bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">₹{getTotalPrice().toFixed(2)}</span>
                  </div>
                  <button onClick={() => { console.log('Checkout button clicked'); setShowCheckout(true); }} className="w-full py-4 bg-gradient-to-r from-red-500 to-orange-500 text-white rounded-xl font-bold text-lg shadow-lg hover:from-red-600 hover:to-orange-600 transition-all duration-300 mb-4">
                    Checkout Securely
                  </button>
                  <button
                    onClick={clearCart}
                    className="w-full py-3 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-300 font-medium mb-4"
                  >
                    Clear Cart
                  </button>
                </div>
                <div className="mt-6">
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Payment Options</h4>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="radio" name="payment" defaultChecked className="form-radio text-red-500" />
                      <span>Credit/Debit Card</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="radio" name="payment" className="form-radio text-red-500" />
                      <span>UPI</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="radio" name="payment" className="form-radio text-red-500" />
                      <span>Cash on Delivery</span>
                    </label>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};