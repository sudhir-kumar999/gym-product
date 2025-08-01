import React, { useState, useMemo } from 'react';
import { Search, Filter, SlidersHorizontal } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { products } from '../data/mockData';
import { useCart } from '../hooks/useCart.jsx';

export const Products = () => {
  const { addToCart, setIsCartOpen } = useCart();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [priceRange, setPriceRange] = useState('All');
  const [sortBy, setSortBy] = useState('name');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [addCartSuccess, setAddCartSuccess] = useState(false);

  const categories = ['All', 'Equipment', 'Supplements', 'Apparel'];
  const priceRanges = ['All', 'Under ₹500', '₹500 - ₹1000', '₹1000 - ₹2000', 'Over ₹2000'];
  const sortOptions = [
    { value: 'name', label: 'Name' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
    { value: 'rating', label: 'Rating' }
  ];

  const filteredAndSortedProducts = useMemo(() => {
    let filtered = products.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          product.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
      
      let matchesPrice = true;
      if (priceRange !== 'All') {
        switch (priceRange) {
          case 'Under ₹500':
            matchesPrice = product.price < 500;
            break;
          case '₹500 - ₹1000':
            matchesPrice = product.price >= 500 && product.price <= 1000;
            break;
          case '₹1000 - ₹2000':
            matchesPrice = product.price > 1000 && product.price <= 2000;
            break;
          case 'Over ₹2000':
            matchesPrice = product.price > 2000;
            break;
        }
      }
      
      return matchesSearch && matchesCategory && matchesPrice;
    });

    // Sort products
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'rating':
          return b.rating - a.rating;
        default:
          return a.name.localeCompare(b.name);
      }
    });

    return filtered;
  }, [searchTerm, selectedCategory, priceRange, sortBy]);

  React.useEffect(() => {
    if (selectedProduct) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [selectedProduct]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-28 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Our Products
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Discover premium fitness equipment, supplements, and apparel
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4 items-center">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>

            {/* Filter Toggle */}
            <button
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="flex items-center space-x-2 px-4 py-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
            >
              <SlidersHorizontal className="h-5 w-5" />
              <span>Filters</span>
            </button>
          </div>

          {/* Expanded Filters */}
          <div className={`mt-6 grid grid-cols-1 md:grid-cols-3 gap-4 transition-all duration-300 ${isFilterOpen ? 'block' : 'hidden'}`}>
            {/* Category Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Category
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full p-3 border border-gray-200 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              >
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>

            {/* Price Range Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Price Range
              </label>
              <select
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value)}
                className="w-full p-3 border border-gray-200 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              >
                {priceRanges.map(range => (
                  <option key={range} value={range}>{range}</option>
                ))}
              </select>
            </div>

            {/* Sort By */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Sort By
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full p-3 border border-gray-200 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              >
                {sortOptions.map(option => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600 dark:text-gray-400">
            Showing {filteredAndSortedProducts.length} of {products.length} products
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredAndSortedProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onClick={() => setSelectedProduct(product)}
            />
          ))}
        </div>

        {/* No Results */}
        {filteredAndSortedProducts.length === 0 && (
          <div className="text-center py-12">
            <Filter className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              No products found
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Try adjusting your search or filter criteria
            </p>
          </div>
        )}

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
                      {/* Product Highlights/Trust Badges */}
                      <div className="absolute left-4 top-24 flex flex-col gap-3">
                        <div className="flex items-center gap-2 bg-white/90 text-gray-900 px-3 py-1 rounded shadow border border-gray-200">
                          <svg className="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 10h2l1 2h13l1-2h2" /></svg>
                          <span className="text-xs font-medium">Fast Delivery</span>
                        </div>
                        <div className="flex items-center gap-2 bg-white/90 text-gray-900 px-3 py-1 rounded shadow border border-gray-200">
                          <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19 7v4a2 2 0 01-2 2H7a2 2 0 01-2-2V7" /></svg>
                          <span className="text-xs font-medium">Easy Returns</span>
                        </div>
                        <div className="flex items-center gap-2 bg-white/90 text-gray-900 px-3 py-1 rounded shadow border border-gray-200">
                          <svg className="w-4 h-4 text-yellow-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" /><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3" /></svg>
                          <span className="text-xs font-medium">Secure Payment</span>
                        </div>
                        <div className="flex items-center gap-2 bg-white/90 text-gray-900 px-3 py-1 rounded shadow border border-gray-200">
                          <svg className="w-4 h-4 text-pink-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 17l-5 3 1.9-6.1L4 9.5l6.2-.5L12 3l1.8 6 6.2.5-4.9 4.4L17 20z" /></svg>
                          <span className="text-xs font-medium">Best Seller</span>
                        </div>
                      </div>
                      {/* Overall Rating Below Image */}
                     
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
                    {/* Sticky Price & Add to Cart */}
                    <div className="sticky top-8 z-20 bg-white dark:bg-gray-800 rounded-lg shadow p-4 flex flex-col gap-2 border border-gray-200 dark:border-gray-700">
                      <div className="flex items-center justify-between">
                        <span className="text-3xl font-bold text-green-700 dark:text-green-300">₹{selectedProduct.price}</span>
                        <button
                          onClick={() => {
                            if (selectedProduct.inStock) {
                              addToCart(selectedProduct);
                              setAddCartSuccess(true);
                              setIsCartOpen && setIsCartOpen(true);
                              setTimeout(() => setAddCartSuccess(false), 1500);
                            }
                          }}
                          disabled={!selectedProduct.inStock}
                          className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${selectedProduct.inStock ? 'bg-red-500 hover:bg-red-600 text-white transform hover:scale-105' : 'bg-gray-300 dark:bg-gray-600 text-gray-500 cursor-not-allowed'}`}
                        >
                          {selectedProduct.inStock ? (addCartSuccess ? 'Added!' : 'Add to Cart') : 'Out of Stock'}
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


                <div className="mb-8 flex flex-col items-center w-full">
                        <span className="text-2xl font-bold text-yellow-500">{selectedProduct.rating}★</span>
                        <span className="text-gray-600 dark:text-gray-300 text-sm">Overall Rating ({selectedProduct.reviews} reviews)</span>
                        {/* Ratings Breakdown Bar Chart */}
                        <div className="mt-4 w-full max-w-xs">
                          {(() => {
                            // Dummy breakdown, but total matches selectedProduct.reviews
                            const total = selectedProduct.reviews || 1000;
                            // Example: 5* = 45%, 4* = 30%, 3* = 15%, 2* = 5%, 1* = 5%
                            const breakdown = [
                              Math.round(total * 0.45),
                              Math.round(total * 0.30),
                              Math.round(total * 0.15),
                              Math.round(total * 0.05),
                              total - (Math.round(total * 0.45) + Math.round(total * 0.30) + Math.round(total * 0.15) + Math.round(total * 0.05)),
                            ];
                            const max = Math.max(...breakdown);
                            const barColors = [
                              'bg-green-600',
                              'bg-green-400',
                              'bg-gray-300',
                              'bg-yellow-400',
                              'bg-red-400',
                            ];
                            return (
                              <div className="flex flex-col gap-1">
                                {[5, 4, 3, 2, 1].map((star, i) => (
                                  <div key={star} className="flex items-center gap-2">
                                    <span className="w-4 text-xs font-semibold text-gray-700 dark:text-gray-200">{star}★</span>
                                    <div className="flex-1 h-3 rounded bg-gray-200 dark:bg-gray-700 overflow-hidden">
                                      <div className={`${barColors[i]} h-3 rounded`} style={{ width: `${(breakdown[i] / max) * 100}%` }}></div>
                                    </div>
                                    <span className="w-10 text-xs text-gray-600 dark:text-gray-300 text-right">{breakdown[i]}</span>
                                  </div>
                                ))}
                              </div>
                            );
                          })()}
                        </div>
                      </div>



                {/* Comments & Ratings Section (Flipkart style) */}
                <div className="max-w-6xl mx-auto px-8 pb-8">
                  <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Comments & Ratings</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-96 overflow-y-auto">
                    {(() => {
                      const positiveComments = [
                        "Absolutely love this product! Highly recommended.",
                        "Exceeded my expectations in every way.",
                        "Fantastic quality and great value for money.",
                        "Will definitely buy again!",
                        "Super comfortable and durable.",
                        "Customer service was excellent.",
                        "Perfect for my daily workouts.",
                        "Looks even better in person!",
                        "Easy to use and very effective.",
                        "A must-have for fitness enthusiasts.",
                        "Shipping was fast and packaging was great.",
                        "Five stars!",
                        "My friends are all buying it now.",
                        "The best purchase I've made this year.",
                        "Very happy with my order!"
                      ];
                      const indianNames = [
                        "Aarav", "Vivaan", "Aditya", "Vihaan", "Arjun", "Sai", "Reyansh", "Ayaan", "Krishna", "Ishaan",
                        "Shaurya", "Atharv", "Dhruv", "Kabir", "Ritvik", "Aarohi", "Anaya", "Siya", "Pari", "Navya",
                        "Aadhya", "Myra", "Ira", "Anvi", "Prisha", "Riya", "Aanya", "Sara", "Ishita", "Saanvi",
                        "Meera", "Diya", "Aaradhya", "Vanya", "Trisha", "Kiara", "Tara", "Advika", "Aarya", "Mira",
                        "Laksh", "Om", "Yash", "Rudra", "Aryan", "Ansh", "Dev", "Kabir", "Samarth", "Rohan"
                      ];
                      // Generate 50 dummy comments with random positive text and random Indian names
                      const dummyComments = Array.from({ length: 50 }, (_, i) => ({
                        user: indianNames[Math.floor(Math.random() * indianNames.length)],
                        rating: Math.floor(Math.random() * 2) + 4, // 4 or 5 stars
                        text: positiveComments[Math.floor(Math.random() * positiveComments.length)]
                      }));
                      const allComments = [
                        ...(selectedProduct.comments || []),
                        ...dummyComments
                      ].slice(0, 50);
                      return allComments.length > 0 ? allComments.map((c, i) => (
                        <div key={i} className="bg-gray-100 dark:bg-gray-700 rounded-lg p-4 shadow-md border border-gray-200 dark:border-gray-600 flex gap-3 items-start">
                          {/* Avatar/Initials */}
                          <div className="flex-shrink-0 w-10 h-10 rounded-full bg-orange-400 flex items-center justify-center text-white font-bold text-lg">
                            {c.user[0]}
                          </div>
                          <div>
                            <div className="flex items-center space-x-2 mb-1">
                              <span className="font-semibold text-gray-900 dark:text-white">{c.user}</span>
                              <span className="text-yellow-500">{c.rating}★</span>
                            </div>
                            <p className="text-gray-700 dark:text-gray-300 text-sm">{c.text}</p>
                          </div>
                        </div>
                      )) : <div className="text-gray-500">No comments yet.</div>;
                    })()}
                  </div>
                </div>
                {/* Add Review Section */}
                <div className="max-w-6xl mx-auto px-8 pb-8">
                  <h2 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">Add a Review</h2>
                  <form className="space-y-2 md:w-1/2">
                    <input type="text" placeholder="Your Name" className="w-full p-2 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white" />
                    <textarea placeholder="Your Review" className="w-full p-2 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white" rows={2} />
                    <button type="button" className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded font-medium">Submit</button>
                  </form>
                </div>
                {/* Suggested Products Section */}
                <div className="max-w-6xl mx-auto px-8 pb-12">
                  <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Suggested Products</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                    {(() => {
                      // Get all products except the current one
                      const suggestions = products.filter(p => p.id !== selectedProduct.id);
                      // Shuffle and pick 4
                      for (let i = suggestions.length - 1; i > 0; i--) {
                        const j = Math.floor(Math.random() * (i + 1));
                        [suggestions[i], suggestions[j]] = [suggestions[j], suggestions[i]];
                      }
                      return suggestions.slice(0, 4).map(product => (
                        <div key={product.id} className="bg-white dark:bg-gray-800 rounded-xl shadow p-4 border border-gray-200 dark:border-gray-700 cursor-pointer hover:shadow-lg transition" onClick={() => setSelectedProduct(product)}>
                          <img src={product.image} alt={product.name} className="w-full h-32 object-cover rounded-lg mb-2" />
                          <div className="flex flex-col gap-1">
                            <span className="text-xs font-semibold text-gray-500 dark:text-gray-400">{product.category}</span>
                            <span className="font-bold text-gray-900 dark:text-white line-clamp-1">{product.name}</span>
                            <span className="text-green-700 dark:text-green-300 font-bold">₹{product.price}</span>
                          </div>
                        </div>
                      ));
                    })()}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};