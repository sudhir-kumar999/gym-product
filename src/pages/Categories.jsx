import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Dumbbell, Pill, Shirt, Watch, ArrowRight, TrendingUp, Star, Users } from 'lucide-react';
import { products } from '../data/mockData';
import { useCart } from '../hooks/useCart.jsx';

export const Categories = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredCategory, setHoveredCategory] = useState(null);
  // Add a navigation stack for back functionality
  const [navStack, setNavStack] = useState([]);
  const { addToCart, setIsCartOpen } = useCart();
  const [addCartSuccess, setAddCartSuccess] = useState(false);
  const navigate = useNavigate();
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  React.useEffect(() => {
    if (selectedProduct) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [selectedProduct]);

  const categories = [
    {
      id: 'equipment',
      name: 'Equipment',
      icon: Dumbbell,
      description: 'Professional gym equipment for serious training',
      color: 'from-red-500 to-orange-500',
      bgColor: 'from-red-50 to-orange-50 dark:from-red-900/20 dark:to-orange-900/20',
      image: 'https://images.pexels.com/photos/1552249/pexels-photo-1552249.jpeg?auto=compress&cs=tinysrgb&w=600',
      count: products.filter(p => p.category === 'Equipment').length,
      trending: true
    },
    {
      id: 'supplements',
      name: 'Supplements',
      icon: Pill,
      description: 'Premium nutrition supplements for optimal performance',
      color: 'from-green-500 to-emerald-500',
      bgColor: 'from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20',
      image: 'https://images.pexels.com/photos/4162449/pexels-photo-4162449.jpeg?auto=compress&cs=tinysrgb&w=600',
      count: products.filter(p => p.category === 'Supplements').length,
      trending: false
    },
    {
      id: 'apparel',
      name: 'Apparel',
      icon: Shirt,
      description: 'High-performance workout clothing and accessories',
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20',
      image: 'https://images.pexels.com/photos/8436737/pexels-photo-8436737.jpeg?auto=compress&cs=tinysrgb&w=600',
      count: products.filter(p => p.category === 'Apparel').length,
      trending: true
    },
    {
      id: 'accessories',
      name: 'Accessories',
      icon: Watch,
      description: 'Essential fitness accessories and gear',
      color: 'from-purple-500 to-violet-500',
      bgColor: 'from-purple-50 to-violet-50 dark:from-purple-900/20 dark:to-violet-900/20',
      image: 'https://images.pexels.com/photos/4162492/pexels-photo-4162492.jpeg?auto=compress&cs=tinysrgb&w=600',
      count: 12,
      trending: false
    }
  ];

  const featuredCategories = [
    {
      title: 'New Arrivals',
      description: 'Latest products just added to our collection',
      icon: TrendingUp,
      color: 'from-pink-500 to-rose-500',
      count: 8
    },
    {
      title: 'Best Sellers',
      description: 'Most popular products loved by our customers',
      icon: Star,
      color: 'from-yellow-500 to-orange-500',
      count: 15
    },
    {
      title: 'Staff Picks',
      description: 'Handpicked by our fitness experts',
      icon: Users,
      color: 'from-indigo-500 to-purple-500',
      count: 10
    }
  ];

  // Helper to go to a category
  const goToCategory = (cat) => {
    setNavStack((prev) => [...prev, hoveredCategory]);
    setHoveredCategory(cat);
  };

  // Helper to go back
  const goBack = () => {
    setHoveredCategory(navStack[navStack.length - 1] || null);
    setNavStack((prev) => prev.slice(0, -1));
  };

  // Main render logic
  return (
    <div className="min-h-screen pt-16 bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>

        <div className={`relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center transition-all duration-1000 ${
          isVisible ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-10'
        }`}>
          <div className="space-y-8">
            <h1 className="text-6xl md:text-7xl font-black text-gray-900 dark:text-white">
              Shop by 
              <span className="bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500 bg-clip-text text-transparent animate-gradient-x"> Category</span>
            </h1>
            <p className="text-2xl text-gray-600 dark:text-gray-400 max-w-4xl mx-auto leading-relaxed">
              Discover our comprehensive range of fitness products, carefully organized to help you find exactly what you need for your workout routine.
            </p>
          </div>
        </div>
      </section>

      {/* Main Categories (default view) */}
      {hoveredCategory === null && (
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mb-6">
                Main Categories
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400">
                Everything you need for your fitness journey
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {categories.map((category, index) => {
                const Icon = category.icon;
                return (
                  <div
                    key={category.id}
                    className="group relative overflow-hidden rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-4 cursor-pointer"
                    onClick={() => goToCategory(category.name)}
                    style={{ animationDelay: `${index * 200}ms` }}
                  >
                    {/* Background Image */}
                    <div className="relative h-80 overflow-hidden">
                      <img
                        src={category.image}
                        alt={category.name}
                        className="w-full h-full object-cover transition-all duration-700"
                      />
                      <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-80`} />
                      <div className="absolute inset-0 bg-black/20" />
                    </div>
                    {/* Content Overlay */}
                    <div className="absolute inset-0 flex flex-col justify-between p-8 text-white">
                      {/* Top Section */}
                      <div className="flex justify-between items-start">
                        <div className="p-4 bg-white/20 backdrop-blur-md rounded-2xl">
                          <Icon className="h-8 w-8" />
                        </div>
                        {category.trending && (
                          <div className="bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-sm font-bold animate-pulse">
                            Trending
                          </div>
                        )}
                      </div>
                      {/* Bottom Section */}
                      <div className="space-y-4">
                        <div>
                          <h3 className="text-3xl font-bold mb-2">{category.name}</h3>
                          <p className="text-lg opacity-90 mb-4">{category.description}</p>
                          <div className="flex items-center justify-between">
                            <span className="text-sm bg-white/20 backdrop-blur-md px-3 py-1 rounded-full">
                              {category.count} Products
                            </span>
                            <div className="flex items-center space-x-2">
                              <span className="font-medium">Shop Now</span>
                              <ArrowRight className="h-5 w-5" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Supplement Types (subcategory view) */}
      {hoveredCategory === 'supplements' && (
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <button onClick={goBack} className="mb-6 px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded-lg text-gray-700 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600 transition-all">&larr; Back</button>
            <h3 className="text-2xl font-bold mb-4 text-green-700 dark:text-green-300">Supplement Types</h3>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
              {['Protein', 'Pre-Workout', 'Vitamins', 'Creatine', 'BCAAs'].map((sub) => (
                <button
                  key={sub}
                  className="bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-200 rounded-xl px-4 py-3 font-semibold shadow hover:bg-green-200 dark:hover:bg-green-800 transition-all"
                  onClick={() => goToCategory(sub)}
                >
                  {sub}
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Supplements category products */}
      {hoveredCategory === 'Supplements' && (
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <button onClick={goBack} className="mb-6 px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded-lg text-gray-700 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600 transition-all">&larr; Back</button>
            <h4 className="text-xl font-bold mb-4 text-green-700 dark:text-green-300">Supplements</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {products.filter(p => p.category === 'Supplements').map(product => (
                <div
                  key={product.id}
                  className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 cursor-pointer hover:shadow-2xl transition-all"
                  onClick={() => setSelectedProduct(product)}
                >
                  <img src={product.image} alt={product.name} className="w-full h-40 object-cover rounded-xl mb-4" />
                  <h5 className="text-lg font-bold mb-2">{product.name}</h5>
                  <p className="text-gray-600 dark:text-gray-400 mb-2 line-clamp-2">{product.description}</p>
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="text-yellow-500 font-bold">{product.rating}★</span>
                    <span className="text-gray-500 text-sm">({product.reviews} reviews)</span>
                  </div>
                  <div className="text-xl font-bold text-green-700 dark:text-green-300">₹{product.price}</div>
                  <div className="flex items-center justify-between mt-4">
                    <button
                      className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${product.inStock ? 'bg-green-500 hover:bg-green-600 text-white' : 'bg-gray-300 dark:bg-gray-600 text-gray-500 cursor-not-allowed'}`}
                      disabled={!product.inStock}
                      onClick={(e) => {
                        e.stopPropagation();
                        addToCart(product);
                        setAddCartSuccess(product.id);
                        setIsCartOpen(true);
                        setTimeout(() => setAddCartSuccess(null), 1500);
                      }}
                    >
                      {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                    </button>
                    {addCartSuccess === product.id && (
                      <span className="ml-2 text-green-600 dark:text-green-300 font-semibold animate-pulse">Added!</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Non-supplement category products */}
      {['Equipment', 'Apparel', 'Accessories'].includes(hoveredCategory) && (
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <button onClick={goBack} className="mb-6 px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded-lg text-gray-700 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600 transition-all">&larr; Back</button>
            <h4 className="text-xl font-bold mb-4 text-blue-700 dark:text-blue-300">{hoveredCategory} Products</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {products.filter(p => p.category === hoveredCategory).map(product => (
                <div
                  key={product.id}
                  className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 cursor-pointer hover:shadow-2xl transition-all"
                  onClick={() => setSelectedProduct(product)}
                >
                  <img src={product.image} alt={product.name} className="w-full h-40 object-cover rounded-xl mb-4" />
                  <h5 className="text-lg font-bold mb-2">{product.name}</h5>
                  <p className="text-gray-600 dark:text-gray-400 mb-2 line-clamp-2">{product.description}</p>
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="text-yellow-500 font-bold">{product.rating}★</span>
                    <span className="text-gray-500 text-sm">({product.reviews} reviews)</span>
                  </div>
                  <div className="text-xl font-bold text-blue-700 dark:text-blue-300">₹{product.price}</div>
                  <div className="flex items-center justify-between mt-4">
                    <button
                      className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${product.inStock ? 'bg-green-500 hover:bg-green-600 text-white' : 'bg-gray-300 dark:bg-gray-600 text-gray-500 cursor-not-allowed'}`}
                      disabled={!product.inStock}
                      onClick={(e) => {
                        e.stopPropagation();
                        addToCart(product);
                        setAddCartSuccess(product.id);
                        setIsCartOpen(true);
                        setTimeout(() => setAddCartSuccess(null), 1500);
                      }}
                    >
                      {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                    </button>
                    {addCartSuccess === product.id && (
                      <span className="ml-2 text-green-600 dark:text-green-300 font-semibold animate-pulse">Added!</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Featured Collections and Category Stats (always visible) */}
      <section className="py-20 bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50 dark:from-red-900/20 dark:via-orange-900/20 dark:to-yellow-900/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mb-6">
              Featured Collections
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Curated selections for every fitness enthusiast
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredCategories.map((collection, index) => {
              const Icon = collection.icon;
              return (
                <Link
                  key={collection.title}
                  to="/products"
                  className="group bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-4 border border-gray-100 dark:border-gray-700 relative overflow-hidden"
                  style={{ animationDelay: `${index * 200}ms` }}
                >
                  {/* Background Gradient */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${collection.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
                  
                  <div className="relative z-10 text-center space-y-6">
                    <div className={`w-20 h-20 mx-auto bg-gradient-to-br ${collection.color} rounded-2xl flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 shadow-lg`}>
                      <Icon className="h-10 w-10 text-white" />
                    </div>
                    
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-red-500 group-hover:to-orange-500 group-hover:bg-clip-text transition-all duration-300">
                        {collection.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
                        {collection.description}
                      </p>
                      <div className="flex items-center justify-center space-x-2 text-sm text-gray-500 dark:text-gray-400">
                        <span>{collection.count} items</span>
                        <div className="w-1 h-1 bg-gray-400 rounded-full" />
                        <span>Updated daily</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-center space-x-2 text-red-500 font-medium group-hover:text-orange-500 transition-colors duration-300">
                      <span>Explore Collection</span>
                      <ArrowRight className="h-4 w-4 group-hover:translate-x-2 transition-transform duration-300" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Category Stats */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500 rounded-3xl p-12 text-white relative overflow-hidden">
            {/* Background Animation */}
            <div className="absolute inset-0">
              {[...Array(15)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-4 h-4 bg-white/10 rounded-full animate-float"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    animationDelay: `${Math.random() * 5}s`,
                    animationDuration: `${4 + Math.random() * 4}s`
                  }}
                />
              ))}
            </div>

            <div className="relative z-10 text-center space-y-8">
              <h2 className="text-4xl md:text-5xl font-black">
                Why Choose Our Categories?
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                {[
                  { number: '500+', label: 'Products Available' },
                  { number: '50+', label: 'Top Brands' },
                  { number: '24/7', label: 'Customer Support' },
                  { number: '99%', label: 'Satisfaction Rate' }
                ].map((stat, index) => (
                  <div
                    key={stat.label}
                    className="text-center space-y-2"
                    style={{ animationDelay: `${index * 200}ms` }}
                  >
                    <div className="text-4xl md:text-5xl font-black animate-bounce-in">
                      {stat.number}
                    </div>
                    <div className="text-lg opacity-90">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-8">
                <Link
                  to="/products"
                  className="inline-flex items-center space-x-3 bg-white text-red-500 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                >
                  <span>Browse All Products</span>
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 overflow-y-auto pt-16">
          <div className="fixed inset-0 bg-black bg-opacity-50 transition-opacity" onClick={() => setSelectedProduct(null)} />
          <div className="flex items-center justify-center min-h-screen px-0">
            <div className="bg-white dark:bg-gray-800 w-full h-full mx-auto shadow-xl z-10 overflow-y-auto">
              <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-8 p-8">
                {/* Left: Image & Category */}
                <div className="md:w-1/2 flex flex-col items-center justify-start">
                  <div className="relative w-full mb-4">
                    <img
                      src={selectedProduct.image}
                      alt={selectedProduct.name}
                      className="w-full h-96 object-cover rounded-xl border border-gray-200 dark:border-gray-700 shadow-md"
                    />
                    <span className="absolute top-4 left-4 bg-gradient-to-r from-red-500 to-orange-500 text-white px-3 py-1 rounded-full text-sm font-medium shadow-lg">
                      {selectedProduct.category}
                    </span>
                  </div>
                  {/* Overall Rating Below Image */}
                  <div className="mt-4 flex flex-col items-center w-full">
                    <span className="text-2xl font-bold text-yellow-500">{selectedProduct.rating}★</span>
                    <span className="text-gray-600 dark:text-gray-300 text-sm">Overall Rating ({selectedProduct.reviews} reviews)</span>
                  </div>
                </div>
                {/* Right: Details */}
                <div className="md:w-1/2 flex flex-col gap-6">
                  <div className="flex flex-col gap-2">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-1">{selectedProduct.name}</h2>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-yellow-500 font-bold text-lg">{selectedProduct.rating}★</span>
                      <span className="text-gray-500 text-sm">({selectedProduct.reviews} reviews)</span>
                      {selectedProduct.inStock ? (
                        <span className="ml-2 px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-semibold">In Stock</span>
                      ) : (
                        <span className="ml-2 px-2 py-1 bg-red-100 text-red-700 rounded text-xs font-semibold">Out of Stock</span>
                      )}
                    </div>
                  </div>
                  {/* Price & Add to Cart */}
                  <div className="sticky top-8 z-20 bg-white dark:bg-gray-800 rounded-lg shadow p-4 flex flex-col gap-2 border border-gray-200 dark:border-gray-700">
                    <div className="flex items-center justify-between">
                      <span className="text-3xl font-bold text-green-700 dark:text-green-300">₹{selectedProduct.price}</span>
                      <button
                        onClick={() => setSelectedProduct(null)}
                        disabled={!selectedProduct.inStock}
                        className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${selectedProduct.inStock ? 'bg-red-500 hover:bg-red-600 text-white transform hover:scale-105' : 'bg-gray-300 dark:bg-gray-600 text-gray-500 cursor-not-allowed'}`}
                      >
                        {selectedProduct.inStock ? 'Add to Cart' : 'Out of Stock'}
                      </button>
                    </div>
                  </div>
                  {/* Offers Section */}
                  <div className="bg-orange-50 dark:bg-orange-900/20 border-l-4 border-orange-400 p-4 rounded-lg mb-2">
                    <h3 className="text-lg font-semibold text-orange-700 dark:text-orange-300 mb-2 flex items-center gap-2"><span>Available Offers</span></h3>
                    <ul className="text-orange-800 dark:text-orange-200 text-sm list-disc pl-5 space-y-1">
                      <li>10% Instant Discount on Credit Cards</li>
                      <li>Buy 2 Get 1 Free on select items</li>
                      <li>Free shipping on orders over $100</li>
                    </ul>
                  </div>
                  {/* Delivery Info Section */}
                  <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-400 p-4 rounded-lg mb-2">
                    <h3 className="text-lg font-semibold text-blue-700 dark:text-blue-300 mb-2">Delivery Info</h3>
                    <div className="text-gray-700 dark:text-gray-300 text-sm">
                      Delivery by <span className="font-semibold">Tomorrow, 9AM - 8PM</span> | <span className="font-semibold">Free</span> delivery to <span className="font-semibold">Your Location</span>
                    </div>
                  </div>
                  {/* Specifications Section */}
                  <div className="bg-gray-50 dark:bg-gray-900/20 border border-gray-200 dark:border-gray-700 rounded-lg p-4 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Specifications</h3>
                    <ul className="text-gray-700 dark:text-gray-300 text-sm list-disc pl-5 space-y-1">
                      {selectedProduct.category === 'Equipment' && (<>
                        <li>Material: High-grade steel</li>
                        <li>Warranty: 2 years</li>
                        <li>Weight: Adjustable</li>
                        <li>Ergonomic design</li>
                      </>)}
                      {selectedProduct.category === 'Supplements' && (<>
                        <li>Type: {selectedProduct.subcategory || 'Protein'}</li>
                        <li>Lab-tested & certified</li>
                        <li>Net Weight: 1kg</li>
                        <li>Expiry: 18 months from MFG</li>
                      </>)}
                      {selectedProduct.category === 'Apparel' && (<>
                        <li>Material: Breathable polyester</li>
                        <li>Available Sizes: S, M, L, XL</li>
                        <li>Color: Multiple options</li>
                        <li>Moisture-wicking</li>
                      </>)}
                      {selectedProduct.category === 'Accessories' && (<>
                        <li>Durable & lightweight</li>
                        <li>Easy to use</li>
                        <li>Color: Black</li>
                        <li>Warranty: 1 year</li>
                      </>)}
                    </ul>
                  </div>
                  {/* Description Section */}
                  <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Product Description</h3>
                    <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed">
                      {selectedProduct.description}
                    </p>
                    <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed mt-2">
                      This product is designed to meet all your fitness needs with top-notch quality and performance. Enjoy unmatched durability, comfort, and style. Perfect for daily use, whether you are a beginner or a professional. Highly recommended by trainers and loved by customers for its reliability and value for money. Experience the difference and take your workouts to the next level!
                    </p>
                  </div>
                </div>
              </div>
              {/* Comments & Ratings Section */}
              <div className="max-w-6xl mx-auto px-8 pb-8">
                <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Comments & Ratings</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-96 overflow-y-auto">
                  {/* Dummy comments for now */}
                  <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-4 shadow-md border border-gray-200 dark:border-gray-600 flex gap-3 items-start">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-orange-400 flex items-center justify-center text-white font-bold text-lg">
                      {selectedProduct.name[0]}
                    </div>
                    <div>
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="font-semibold text-gray-900 dark:text-white">User</span>
                        <span className="text-yellow-500">5★</span>
                      </div>
                      <p className="text-gray-700 dark:text-gray-300 text-sm">Great product!</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};