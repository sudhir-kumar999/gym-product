import React from 'react';
import { useParams } from 'react-router-dom';
import { products } from '../data/mockData';
import { useCart } from '../hooks/useCart.jsx';
import { useDarkMode } from '../hooks/useDarkMode';

export const ProductDetails = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [addCartSuccess, setAddCartSuccess] = React.useState(false);
  const [isDark] = useDarkMode();
  const product = products.find(p => p.id === Number(id));

  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  if (!product) {
    return <div className="min-h-screen flex items-center justify-center text-2xl font-bold text-red-600">Product not found.</div>;
  }

  // Example offers, delivery, and specs (replace with real data if available)
  const offers = [
    '10% Instant Discount on Credit Cards',
    'Buy 2 Get 1 Free on select items',
    'Free shipping on orders over $100'
  ];
  const deliveryInfo = 'Delivery by Tomorrow, 9AM - 8PM | Free delivery to Your Location';
  const specs = [
    'Material: High-grade steel',
    'Warranty: 2 years',
    'Weight: Adjustable',
    'Color: Black',
    'Non-slip grip',
  ];
  const ratingBreakdown = [
    { stars: 5, count: 20 },
    { stars: 4, count: 14 },
    { stars: 3, count: 7 },
    { stars: 2, count: 2 },
    { stars: 1, count: 2 },
  ];

  // Example comments (replace with real data if available)
  const [comments, setComments] = React.useState(product.comments || [
    { user: 'Meera', rating: 4, text: 'Exceeded my expectations in every way.' },
    { user: 'Kabir', rating: 4, text: 'Exceeded my expectations in every way.' },
    { user: 'Trisha', rating: 4, text: 'Perfect for my daily workouts.' },
    { user: 'Anaya', rating: 5, text: 'Super comfortable and durable.' },
    { user: 'Trisha', rating: 5, text: 'Exceeded my expectations in every way.' },
    { user: 'Aanya', rating: 5, text: 'Super comfortable and durable.' },
    { user: 'Krishna', rating: 5, text: 'Easy to use and very effective.' },
    { user: 'Diya', rating: 4, text: 'Absolutely love this product! Highly recommended.' },
  ]);
  const [reviewForm, setReviewForm] = React.useState({ name: '', text: '', rating: 5 });
  const [reviewError, setReviewError] = React.useState('');

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!reviewForm.name || !reviewForm.text) {
      setReviewError('Please fill in your name and review.');
      return;
    }
    setComments([
      ...comments,
      { user: reviewForm.name, rating: reviewForm.rating, text: reviewForm.text }
    ]);
    setReviewForm({ name: '', text: '', rating: 5 });
    setReviewError('');
  };

  return (
    <div className={`min-h-screen bg-gray-50 dark:bg-gray-900 pt-16 pb-8 px-4 ${isDark ? 'dark' : ''}`}>
      <div className="max-w-7xl mx-auto  lg:px-8">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 flex flex-col md:flex-row gap-8 items-start">
          {/* Left: Image and badges */}
          <div className="flex-1 flex flex-col items-center w-full justify-center">
            <div className="relative w-full max-w-none mx-auto flex justify-center">
              <img src={product.image} alt={product.name} className="w-full h-96 md:h-80 object-cover rounded-2xl shadow-lg" />
              {/* Example badges */}
              <div className="absolute top-4 left-1/2 -translate-x-1/2 flex flex-col gap-2 items-center md:left-4 md:translate-x-0 md:items-start">
                <span className="px-4 py-1 bg-orange-600 text-white rounded-full font-bold text-sm shadow">Equipment</span>
                <span className="px-3 py-1 bg-white/90 text-gray-800 rounded-lg text-xs font-medium shadow">Fast Delivery</span>
                <span className="px-3 py-1 bg-white/90 text-gray-800 rounded-lg text-xs font-medium shadow">Easy Returns</span>
                <span className="px-3 py-1 bg-white/90 text-gray-800 rounded-lg text-xs font-medium shadow">Secure Payment</span>
                <span className="px-3 py-1 bg-white/90 text-pink-600 rounded-lg text-xs font-medium shadow">Best Seller</span>
              </div>
            </div>
            {/* Rating breakdown - below image on desktop only */}
            <div className="mt-8 w-full hidden md:block">
              <div className="text-3xl font-bold text-yellow-500 text-center mb-1">4.8★</div>
              <div className="text-center text-gray-700 dark:text-gray-300 mb-4">Overall Rating (45 reviews)</div>
              <div className="space-y-2">
                {ratingBreakdown.map(r => (
                  <div key={r.stars} className="flex items-center gap-2">
                    <span className="w-8 text-right font-bold text-gray-700 dark:text-gray-300">{r.stars}★</span>
                    <div className="flex-1 h-3 rounded bg-gray-200 dark:bg-gray-700 overflow-hidden">
                      <div className={`h-3 rounded bg-green-500`} style={{ width: `${r.count * 5}%` }}></div>
                    </div>
                    <span className="w-6 text-gray-500 text-sm">{r.count}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          {/* Right: Info, offers, delivery, specs */}
          <div className="flex-1 flex flex-col gap-6">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">{product.name}</h2>
              {/* Rating - desktop only, below name */}
              <div className="flex items-center gap-2 mb-2 hidden md:flex">
                <span className="text-yellow-500 font-bold text-lg">{product.rating}★</span>
                <span className="text-gray-500 text-sm">({product.reviews} reviews)</span>
                {product.inStock && <span className="ml-2 px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-semibold">In Stock</span>}
              </div>
              <div className="text-4xl font-bold text-green-700 dark:text-green-300 mb-4">₹{product.price}</div>
              {/* Description (already present in product.description if needed) */}
              {/* Rating - mobile only, below description */}
              <div className="flex items-center gap-2 mb-2 md:hidden">
                <span className="text-yellow-500 font-bold text-lg">{product.rating}★</span>
                <span className="text-gray-500 text-sm">({product.reviews} reviews)</span>
                {product.inStock && <span className="ml-2 px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-semibold">In Stock</span>}
              </div>
              <button
                className={`w-full py-4 rounded-lg font-bold text-lg transition-all duration-200 ${product.inStock ? 'bg-red-500 hover:bg-red-600 text-white' : 'bg-gray-300 dark:bg-gray-600 text-gray-500 cursor-not-allowed'}`}
                disabled={!product.inStock}
                onClick={() => {
                  addToCart(product);
                  setAddCartSuccess(true);
                  setTimeout(() => setAddCartSuccess(false), 1500);
                }}
              >
                {product.inStock ? 'Add to Cart' : 'Out of Stock'}
              </button>
              {addCartSuccess && (
                <div className="mt-2 text-green-600 dark:text-green-300 font-semibold text-center animate-pulse">Added to cart!</div>
              )}
            </div>
            {/* Offers */}
            <div className="bg-orange-50 dark:bg-orange-900/20 border-l-4 border-orange-400 p-4 rounded-lg mb-2">
              <h3 className="text-lg font-semibold text-orange-700 dark:text-orange-300 mb-2 flex items-center gap-2"><span>Available Offers</span></h3>
              <ul className="text-orange-800 dark:text-orange-200 text-sm list-disc pl-5 space-y-1">
                {offers.map((offer, i) => <li key={i}>{offer}</li>)}
              </ul>
            </div>
            {/* Delivery Info */}
            <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-400 p-4 rounded-lg mb-2">
              <h3 className="text-lg font-semibold text-blue-700 dark:text-blue-300 mb-2 flex items-center gap-2"><span>Delivery Info</span></h3>
              <div className="text-blue-800 dark:text-blue-200 text-sm">{deliveryInfo}</div>
            </div>
            {/* Specifications */}
            <div className="bg-gray-50 dark:bg-gray-900 border-l-4 border-gray-300 dark:border-gray-700 p-4 rounded-lg">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-2"><span>Specifications</span></h3>
              <ul className="text-gray-700 dark:text-gray-300 text-sm list-disc pl-5 space-y-1">
                {specs.map((spec, i) => <li key={i}>{spec}</li>)}
              </ul>
            </div>
            {/* Rating breakdown - below specification on mobile only */}
            <div className="mt-8 w-full md:hidden">
              <div className="text-3xl font-bold text-yellow-500 text-center mb-1">4.8★</div>
              <div className="text-center text-gray-700 dark:text-gray-300 mb-4">Overall Rating (45 reviews)</div>
              <div className="space-y-2">
                {ratingBreakdown.map(r => (
                  <div key={r.stars} className="flex items-center gap-2">
                    <span className="w-8 text-right font-bold text-gray-700 dark:text-gray-300">{r.stars}★</span>
                    <div className="flex-1 h-3 rounded bg-gray-200 dark:bg-gray-700 overflow-hidden">
                      <div className={`h-3 rounded bg-green-500`} style={{ width: `${r.count * 5}%` }}></div>
                    </div>
                    <span className="w-6 text-gray-500 text-sm">{r.count}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Comments & Ratings Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">Comments & Ratings</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {comments.length > 0 ? comments.map((c, i) => (
            <div key={i} className="flex items-start gap-4 bg-gray-100 dark:bg-gray-200/10 rounded-xl p-6 shadow-sm">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-orange-400 flex items-center justify-center text-white font-bold text-xl">
                {c.user[0]}
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-semibold text-gray-900 dark:text-white">{c.user}</span>
                  <span className="text-yellow-500 font-bold">{c.rating}★</span>
                </div>
                <p className="text-gray-700 dark:text-gray-300">{c.text}</p>
              </div>
            </div>
          )) : <div className="text-gray-500">No comments yet.</div>}
        </div>
        <form onSubmit={handleReviewSubmit} className="bg-white dark:bg-gray-800 rounded-2xl shadow p-8 max-w-2xl mx-auto flex flex-col gap-4">
          <h3 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">Add a Review</h3>
          <input
            type="text"
            placeholder="Your Name"
            className="p-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800"
            value={reviewForm.name}
            onChange={e => setReviewForm({ ...reviewForm, name: e.target.value })}
          />
          <textarea
            placeholder="Your Review"
            className="p-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 resize-none"
            value={reviewForm.text}
            onChange={e => setReviewForm({ ...reviewForm, text: e.target.value })}
          />
          <div className="flex items-center gap-2">
            <span className="font-semibold text-gray-900 dark:text-white">Rating:</span>
            <select
              className="p-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800"
              value={reviewForm.rating}
              onChange={e => setReviewForm({ ...reviewForm, rating: Number(e.target.value) })}
            >
              {[5, 4, 3, 2, 1].map(star => (
                <option key={star} value={star}>{star}★</option>
              ))}
            </select>
          </div>
          {reviewError && <div className="text-red-500 text-sm">{reviewError}</div>}
          <button type="submit" className="w-full py-3 bg-gradient-to-r from-red-500 to-orange-500 text-white rounded-xl font-bold text-lg shadow-lg hover:from-red-600 hover:to-orange-600 transition-all duration-300">Submit Review</button>
        </form>
      </div>
    </div>
  );
}; 