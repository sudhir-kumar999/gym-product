import React, { useState } from 'react';
import { Star, ShoppingCart, Heart, Eye } from 'lucide-react';
import { useCart } from '../hooks/useCart.jsx';

export const ProductCard = ({ product, onClick }) => {
  const { addToCart } = useCart();
  const [isLiked, setIsLiked] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [addCartSuccess, setAddCartSuccess] = useState(false);

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product);
    setAddCartSuccess(true);
    setTimeout(() => setAddCartSuccess(false), 1500);
  };

  const handleLike = (e) => {
    e.stopPropagation();
    setIsLiked(!isLiked);
  };

  return (
    <div 
      className="group relative bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-4 transition-all duration-500 cursor-pointer overflow-hidden border border-gray-100 dark:border-gray-700"
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Overlay for Added! message */}
      {addCartSuccess && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/60 z-30">
          <span className="text-2xl font-bold text-green-400 bg-white/90 dark:bg-gray-900/90 px-6 py-3 rounded-xl shadow-xl animate-pulse">
            Added!
          </span>
        </div>
      )}
      {/* Image Container */}
      <div className="relative overflow-hidden aspect-square rounded-t-2xl">
        <img
          src={product.image}
          alt={product.name}
          className={`w-full h-full object-cover transition-all duration-700 ${
            isHovered ? 'scale-110 rotate-2' : 'scale-100'
          }`}
        />
        
        {/* Overlay */}
        <div className={`absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent transition-all duration-500 ${
          isHovered ? 'opacity-100' : 'opacity-0'
        }`} />
        
        {/* Stock Status */}
        {!product.inStock && (
          <div className="absolute inset-0 bg-black/70 flex items-center justify-center">
            <span className="text-white font-bold text-lg bg-red-500 px-4 py-2 rounded-full animate-pulse">
              Out of Stock
            </span>
          </div>
        )}
        
        {/* Category Badge */}
        <div className={`absolute top-4 left-4 bg-gradient-to-r from-red-500 to-orange-500 text-white px-3 py-1 rounded-full text-sm font-medium shadow-lg transition-all duration-500 ${
          isHovered ? 'transform -translate-y-1 scale-110' : ''
        }`}>
          {product.category}
        </div>
        
        {/* Action Buttons */}
        <div className={`absolute top-4 right-4 flex flex-col space-y-2 transition-all duration-500 ${
          isHovered ? 'transform translate-x-0 opacity-100' : 'transform translate-x-8 opacity-0'
        }`}>
          <button
            onClick={handleLike}
            className={`p-2 rounded-full backdrop-blur-md transition-all duration-300 transform hover:scale-110 ${
              isLiked 
                ? 'bg-red-500 text-white shadow-lg' 
                : 'bg-white/20 text-white hover:bg-white/30'
            }`}
          >
            <Heart className={`h-4 w-4 ${isLiked ? 'fill-current animate-pulse' : ''}`} />
          </button>
          
          <button
            onClick={onClick}
            className="p-2 rounded-full bg-white/20 backdrop-blur-md text-white hover:bg-white/30 transition-all duration-300 transform hover:scale-110"
          >
            <Eye className="h-4 w-4" />
          </button>
        </div>
        
        {/* Quick Add Button */}
        <div className={`absolute bottom-4 left-1/2 transform -translate-x-1/2 transition-all duration-500 ${
          isHovered && product.inStock ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`}>
          <button
            onClick={handleAddToCart}
            className="bg-gradient-to-r from-red-500 to-orange-500 text-white px-6 py-2 rounded-full font-medium shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center space-x-2"
          >
            <ShoppingCart className="h-4 w-4" />
            <span>Quick Add</span>
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 space-y-4">
        <div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-red-500 transition-colors duration-300 line-clamp-1">
            {product.name}
          </h3>
          
          <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        </div>

        {/* Rating */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`h-4 w-4 transition-all duration-300 ${
                  i < Math.floor(product.rating)
                    ? 'text-yellow-400 fill-current transform scale-110'
                    : 'text-gray-300 dark:text-gray-600'
                }`}
                style={{ animationDelay: `${i * 100}ms` }}
              />
            ))}
            <span className="text-sm text-gray-600 dark:text-gray-400 ml-2">
              ({product.reviews})
            </span>
          </div>
          
          <div className="text-right">
            <div className="text-2xl font-bold bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
              ₹{product.price}
            </div>
          </div>
        </div>

        {/* Add to Cart Button */}
        <button
          onClick={handleAddToCart}
          disabled={!product.inStock}
          className={`w-full py-3 rounded-xl font-medium transition-all duration-300 transform hover:scale-105 ${
            product.inStock
              ? 'bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 text-white shadow-lg hover:shadow-xl'
              : 'bg-gray-300 dark:bg-gray-600 text-gray-500 cursor-not-allowed'
          }`}
        >
          {product.inStock ? (
            <span className="flex items-center justify-center space-x-2">
              <ShoppingCart className="h-4 w-4" />
              <span>Add to Cart</span>
            </span>
          ) : (
            'Out of Stock'
          )}
        </button>
      </div>
    </div>
  );
};