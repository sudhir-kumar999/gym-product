import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, Sun, Moon, Menu, X, Dumbbell } from 'lucide-react';
import { useCart } from '../hooks/useCart.jsx';

export const Navbar = ({ isDark, toggleDark }) => {
  const location = useLocation();
  const { getTotalItems, setIsCartOpen } = useCart();
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showRegisterDropdown, setShowRegisterDropdown] = useState(false);
  const registerRef = useRef();
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const profileRef = useRef();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (registerRef.current && !registerRef.current.contains(event.target)) {
        setShowRegisterDropdown(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setShowProfileDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const isActive = (path) => location.pathname === path;

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/products', label: 'Products' },
    { path: '/categories', label: 'Categories' },
    { path: '/chat', label: 'Chat With AI' },
    // About and Contact removed from desktop nav, now only in Profile dropdown
  ];

  return (
    <nav className={
      `fixed top-0 left-0 right-0 z-[9999] transition-all duration-500 bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl shadow-lg border-b border-gray-200/50 dark:border-gray-700/50`
    }>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="p-2 bg-gradient-to-r from-red-500 to-orange-500 rounded-xl transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-300 shadow-lg group-hover:shadow-xl">
              <Dumbbell className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent group-hover:from-orange-500 group-hover:to-red-500 transition-all duration-300">
              Titan Fit
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`relative px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 group ${
                  isActive(link.path)
                    ? 'text-red-500 bg-red-50 dark:bg-red-900/20 shadow-md'
                    : 'text-gray-700 dark:text-gray-300 hover:text-red-500 hover:bg-gray-50 dark:hover:bg-gray-800/50'
                }`}
              >
                {link.label}
                <span className={`absolute bottom-0 left-1/2 transform -translate-x-1/2 h-0.5 bg-gradient-to-r from-red-500 to-orange-500 transition-all duration-300 ${
                  isActive(link.path) ? 'w-full' : 'w-0 group-hover:w-full'
                }`} />
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-2">
            {/* Desktop Register/Profile Dropdowns */}
            <div className="hidden md:flex items-center space-x-2">
              {/* Register Dropdown */}
              <div className="relative" ref={registerRef}>
                <button
                  onClick={() => setShowRegisterDropdown((v) => !v)}
                  className="px-4 py-2 bg-gradient-to-r from-red-500 to-orange-500 text-white rounded-xl hover:from-red-600 hover:to-orange-600 transition-all duration-300 font-medium shadow-lg"
                >
                  Register
                </button>
                {showRegisterDropdown && (
                  <div className="absolute right-0 mt-2 w-40 bg-white dark:bg-gray-900 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 z-50 animate-fade-in-up">
                    <Link
                      to="/login"
                      className="block px-6 py-3 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-t-xl transition-colors duration-200"
                      onClick={() => setShowRegisterDropdown(false)}
                    >
                      Log In
                    </Link>
                    <Link
                      to="/signup"
                      className="block px-6 py-3 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-b-xl transition-colors duration-200"
                      onClick={() => setShowRegisterDropdown(false)}
                    >
                      Sign Up
                    </Link>
                  </div>
                )}
              </div>
              {/* Profile Dropdown */}
              <div className="relative" ref={profileRef}>
                <button
                  onClick={() => setShowProfileDropdown((v) => !v)}
                  className="px-4 py-2 bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-xl hover:from-gray-800 hover:to-gray-700 transition-all duration-300 font-medium shadow-lg ml-2"
                >
                  Profile
                </button>
                {showProfileDropdown && (
                  <div className="absolute right-0 mt-2 w-40 bg-white dark:bg-gray-900 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 z-50 animate-fade-in-up">
                    <Link
                      to="/about"
                      className="block px-6 py-3 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-t-xl transition-colors duration-200"
                      onClick={() => setShowProfileDropdown(false)}
                    >
                      About
                    </Link>
                    <Link
                      to="/contact"
                      className="block px-6 py-3 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-b-xl transition-colors duration-200"
                      onClick={() => setShowProfileDropdown(false)}
                    >
                      Contact Us
                    </Link>
                  </div>
                )}
              </div>
            </div>
            {/* Dark Mode Toggle */}
            <button
              onClick={toggleDark}
              className="p-3 rounded-xl text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-300 transform hover:scale-110 hover:rotate-12"
            >
              {isDark ? 
                <Sun className="h-5 w-5 animate-spin" /> : 
                <Moon className="h-5 w-5 animate-pulse" />
              }
            </button>

            {/* Cart */}
            <button
              onClick={() => { console.log('Cart button clicked'); setIsCartOpen(true); }}
              className="relative p-3 rounded-xl text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-300 transform hover:scale-110 group"
            >
              <ShoppingCart className="h-5 w-5 group-hover:animate-bounce" />
              {getTotalItems() > 0 && (
                <span className="absolute -top-1 -right-1 bg-gradient-to-r from-red-500 to-orange-500 text-white text-xs rounded-full h-6 w-6 flex items-center justify-center animate-pulse shadow-lg transform scale-110">
                  {getTotalItems()}
                </span>
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="md:hidden p-3 rounded-xl text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-300 transform hover:scale-110"
            >
              {isMobileOpen ? 
                <X className="h-5 w-5 animate-spin" /> : 
                <Menu className="h-5 w-5" />
              }
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className={`md:hidden fixed inset-0 z-[9999] transition-all duration-500 ease-in-out ${
          isMobileOpen 
            ? 'opacity-100 pointer-events-auto' 
            : 'opacity-0 pointer-events-none'
        }`}>
          {/* Close Button at top right */}
          <button
            onClick={() => setIsMobileOpen(false)}
            className="absolute top-4 right-4 p-3 bg-gray-100 dark:bg-gray-800 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-all z-50"
            aria-label="Close Menu"
          >
            <X className="h-6 w-6 text-gray-700 dark:text-gray-300" />
          </button>
          <div className="h-screen overflow-y-auto py-4 space-y-2 bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl rounded-none shadow-xl border-none pt-16">
            {navLinks.map((link, index) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsMobileOpen(false)}
                className={`block px-4 py-3 rounded-xl text-base font-medium transition-all duration-300 transform hover:scale-105 ${
                  isActive(link.path)
                    ? 'text-red-500 bg-red-50 dark:bg-red-900/20 shadow-md mx-2'
                    : 'text-gray-700 dark:text-gray-300 hover:text-red-500 hover:bg-gray-50 dark:hover:bg-gray-800 mx-2'
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {link.label}
              </Link>
            ))}
            {/* Mobile Register/Profile Dropdowns */}
            <div className="pt-4 mt-4 border-t border-gray-200 dark:border-gray-700 space-y-2">
              <Link
                to="/login"
                onClick={() => setIsMobileOpen(false)}
                className="block px-4 py-3 rounded-xl text-base font-medium text-gray-700 dark:text-gray-300 hover:text-red-500 hover:bg-gray-50 dark:hover:bg-gray-800 mx-2 transition-all duration-300"
              >
                Log In
              </Link>
              <Link
                to="/signup"
                onClick={() => setIsMobileOpen(false)}
                className="block px-4 py-3 rounded-xl text-base font-medium bg-gradient-to-r from-red-500 to-orange-500 text-white hover:from-red-600 hover:to-orange-600 mx-2 transition-all duration-300 text-center"
              >
                Sign Up
              </Link>
              <Link
                to="/contact"
                onClick={() => setIsMobileOpen(false)}
                className="block px-4 py-3 rounded-xl text-base font-medium text-gray-700 dark:text-gray-300 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900 mx-2 transition-all duration-300"
              >
                Contact Us
              </Link>
              <Link
                to="/about"
                onClick={() => setIsMobileOpen(false)}
                className="block px-4 py-3 rounded-xl text-base font-medium text-gray-700 dark:text-gray-300 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900 mx-2 transition-all duration-300"
              >
                About
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};