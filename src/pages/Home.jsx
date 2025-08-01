import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Star, Shield, Truck, Award, Play, ChevronLeft, ChevronRight } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { products, reviews } from '../data/mockData';

// Modal component for feature details
const FeatureModal = ({ feature, onClose }) => {
  if (!feature) return null;
  const details = {
    'Premium Quality': {
      title: 'Premium Quality',
      description: 'We source only the highest quality equipment and supplements, ensuring every product meets strict standards for performance, safety, and durability.',
      icon: '🛡️',
      image: 'https://cdn-icons-png.flaticon.com/512/190/190411.png',
      testimonial: '“The quality of the dumbbells and protein is unmatched. I trust this brand for all my fitness needs!”',
      stat: '10,000+ products quality checked',
      cta: { label: 'See Our Quality Promise', link: '/about' }
    },
    'Fast Shipping': {
      title: 'Fast Shipping',
      description: 'Enjoy free shipping on orders over $100 and lightning-fast delivery to your doorstep. We partner with top logistics providers to ensure your order arrives quickly and safely.',
      icon: '🚚',
      image: 'https://cdn-icons-png.flaticon.com/512/2921/2921822.png',
      testimonial: '“My order arrived in just 2 days! Super fast and reliable.”',
      stat: '98% of orders delivered within 3 days',
      cta: { label: 'Shop with Free Shipping', link: '/products' }
    },
    'Expert Approved': {
      title: 'Expert Approved',
      description: 'Our products are recommended by professional trainers and fitness experts. We work closely with industry leaders to curate a selection that supports your fitness journey.',
      icon: '🏅',
      image: 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png',
      testimonial: '“As a trainer, I recommend these products to all my clients.”',
      stat: '50+ certified trainers recommend us',
      cta: { label: 'Meet Our Experts', link: '/about' }
    },
    '5-Star Reviews': {
      title: '5-Star Reviews',
      description: 'Thousands of satisfied customers have rated our products 5 stars for quality, value, and service. Read real reviews and join our community of happy customers!',
      icon: '⭐',
      image: 'https://cdn-icons-png.flaticon.com/512/616/616489.png',
      testimonial: '“Best fitness store ever! 5 stars from me and my friends.”',
      stat: '4.9/5 average rating from 5,000+ reviews',
      cta: { label: 'Read Customer Reviews', link: '/products' }
    },
  };
  const { title, description, icon, image, testimonial, stat, cta } = details[feature] || {};
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl max-w-md w-full p-8 relative animate-fade-in-up">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-red-500 text-2xl font-bold">&times;</button>
        <div className="flex flex-col items-center text-center space-y-4">
          <img src={image} alt={title} className="w-20 h-20 mx-auto rounded-2xl shadow-lg mb-2" />
          <div className="text-6xl">{icon}</div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">{title}</h2>
          <p className="text-gray-700 dark:text-gray-300 text-lg">{description}</p>
          <div className="bg-gray-100 dark:bg-gray-800 rounded-xl p-4 mt-2">
            <span className="italic text-gray-600 dark:text-gray-300">{testimonial}</span>
          </div>
          <div className="text-green-600 dark:text-green-300 font-semibold text-lg mt-2">{stat}</div>
          <a href={cta.link} className="mt-4 inline-block px-6 py-3 bg-gradient-to-r from-red-500 to-orange-500 text-white rounded-xl font-bold shadow-lg hover:from-red-600 hover:to-orange-600 transition-all duration-300">{cta.label}</a>
        </div>
      </div>
    </div>
  );
};

// Video Popup Modal
const VideoModal = ({ open, onClose }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70">
      <div className="relative w-full max-w-2xl mx-auto p-4">
        <button onClick={onClose} className="absolute top-2 right-2 z-10 p-2 bg-white/80 rounded-full hover:bg-white transition" aria-label="Close Video">
          <svg xmlns='http://www.w3.org/2000/svg' className="h-6 w-6 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
        <div className="w-full max-w-2xl bg-black rounded-2xl overflow-hidden shadow-2xl aspect-[16/10] min-h-[300px] md:min-h-[400px]">
          <iframe
            src="https://www.youtube.com/embed/2tM1LFFxeKg?autoplay=1"
            title="Watch Our Story - Titan Fit Gym"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const featuredProducts = products.slice(0, 6);
  const [selectedFeature, setSelectedFeature] = useState(null);
  const navigate = useNavigate();
  const [showVideo, setShowVideo] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % reviews.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const features = [
    {
      icon: Shield,
      title: 'Premium Quality',
      description: 'Only the highest quality equipment and supplements',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Truck,
      title: 'Fast Shipping',
      description: 'Free shipping on orders over $100',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: Award,
      title: 'Expert Approved',
      description: 'Recommended by professional trainers',
      color: 'from-purple-500 to-violet-500'
    },
    {
      icon: Star,
      title: '5-Star Reviews',
      description: 'Trusted by thousands of satisfied customers',
      color: 'from-yellow-500 to-orange-500'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Video/Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.pexels.com/photos/1552249/pexels-photo-1552249.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Gym equipment"
            className="w-full h-full object-cover scale-110 animate-slow-zoom"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/50 to-black/70"></div>
          
          {/* Animated Particles */}
          <div className="absolute inset-0">
            {[...Array(20)].map((_, i) => (
              <div
                key={i}
                className="absolute w-2 h-2 bg-white/20 rounded-full animate-float"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 5}s`,
                  animationDuration: `${3 + Math.random() * 4}s`
                }}
              />
            ))}
          </div>
        </div>
        
        <div className={`relative z-10 text-center text-white max-w-6xl mx-auto px-4 transition-all duration-1000 ${
          isVisible ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-10'
        }`}>
          <div className="space-y-8">
            <h1 className="text-6xl md:text-8xl font-black leading-tight">
              <span className="block animate-slide-up">Transform Your</span>
              <span className="block bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500 bg-clip-text text-transparent animate-gradient-x animate-slide-up-delay">
                FITNESS
              </span>
              <span className="block text-4xl md:text-6xl font-light animate-slide-up-delay-2">
                Journey
              </span>
            </h1>
            
            <p className="text-xl md:text-3xl text-gray-200 max-w-4xl mx-auto leading-relaxed animate-fade-in-up">
              Premium equipment, supplements, and apparel for the 
              <span className="text-transparent bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text font-semibold"> dedicated athlete</span>
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center animate-fade-in-up-delay">
              <Link
                to="/products"
                className="group relative px-10 py-5 bg-gradient-to-r from-red-500 to-orange-500 text-white rounded-2xl font-bold text-xl hover:from-red-600 hover:to-orange-600 transform hover:scale-110 transition-all duration-300 shadow-2xl hover:shadow-red-500/25 overflow-hidden"
              >
                <span className="relative z-10 flex items-center">
                  Shop Now
                  <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-2 transition-transform duration-300" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-orange-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </Link>
              
              <button
                className="group flex items-center space-x-3 text-white hover:text-red-400 transition-all duration-300 transform hover:scale-105"
                onClick={() => setShowVideo(true)}
              >
                <div className="p-4 border-2 border-white/30 rounded-full group-hover:border-red-400 group-hover:bg-red-400/10 transition-all duration-300">
                  <Play className="h-6 w-6 ml-1" />
                </div>
                <span className="text-lg font-semibold">Watch Our Story</span>
              </button>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-5xl md:text-6xl font-black text-gray-900 dark:text-white">
              Why Choose 
              <span className="bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent"> Us?</span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              We're committed to helping you achieve your fitness goals with premium products and exceptional service
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map(({ icon: Icon, title, description, color }, index) => (
              <button
                key={title}
                type="button"
                onClick={() => setSelectedFeature(title)}
                className="group relative bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-lg hover:shadow-2xl transform hover:-translate-y-4 transition-all duration-500 border border-gray-100 dark:border-gray-700 overflow-hidden focus:outline-none focus:ring-4 focus:ring-red-200"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                {/* Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
                <div className="relative z-10 text-center space-y-4">
                  <div className={`w-20 h-20 mx-auto bg-gradient-to-br ${color} rounded-2xl flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 shadow-lg`}>
                    <Icon className="h-10 w-10 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-red-500 group-hover:to-orange-500 group-hover:bg-clip-text transition-all duration-300">
                    {title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                    {description}
                  </p>
                </div>
              </button>
            ))}
            {/* Feature Modal */}
            <FeatureModal feature={selectedFeature} onClose={() => setSelectedFeature(null)} />
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-white dark:bg-gray-900 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-5xl md:text-6xl font-black text-gray-900 dark:text-white">
              Featured 
              <span className="bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent"> Products</span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Hand-picked essentials for your fitness journey
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {featuredProducts.map((product, index) => (
              <div
                key={product.id}
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <ProductCard product={product} onClick={() => navigate(`/product/${product.id}`)} />
              </div>
            ))}
          </div>
          
          <div className="text-center">
            <Link
              to="/products"
              className="group inline-flex items-center px-10 py-5 bg-gradient-to-r from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 text-white dark:text-gray-900 rounded-2xl font-bold text-xl hover:from-gray-800 hover:to-gray-700 dark:hover:from-gray-100 dark:hover:to-white transform hover:scale-105 transition-all duration-300 shadow-2xl hover:shadow-gray-500/25"
            >
              View All Products
              <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-2 transition-transform duration-300" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Carousel */}
      <section className="py-20 bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50 dark:from-red-900/20 dark:via-orange-900/20 dark:to-yellow-900/20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-5xl md:text-6xl font-black text-gray-900 dark:text-white">
              What Our 
              <span className="bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent"> Customers Say</span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Real stories from real athletes
            </p>
          </div>
          
          <div className="relative max-w-4xl mx-auto">
            <div className="overflow-hidden rounded-3xl">
              <div 
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {reviews.map((review, index) => (
                  <div key={review.id} className="w-full flex-shrink-0 px-4">
                    <div className="bg-white dark:bg-gray-800 p-12 rounded-3xl shadow-2xl text-center space-y-6 border border-gray-100 dark:border-gray-700">
                      <div className="flex justify-center mb-6">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-8 w-8 ${
                              i < review.rating
                                ? 'text-yellow-400 fill-current'
                                : 'text-gray-300 dark:text-gray-600'
                            } animate-pulse`}
                            style={{ animationDelay: `${i * 100}ms` }}
                          />
                        ))}
                      </div>
                      
                      <blockquote className="text-2xl text-gray-700 dark:text-gray-300 italic leading-relaxed">
                        "{review.comment}"
                      </blockquote>
                      
                      <div className="flex items-center justify-center space-x-4">
                        <img
                          src={review.avatar}
                          alt={review.name}
                          className="w-16 h-16 rounded-full object-cover border-4 border-gradient-to-r from-red-500 to-orange-500"
                        />
                        <div>
                          <h4 className="text-xl font-bold text-gray-900 dark:text-white">
                            {review.name}
                          </h4>
                          <p className="text-gray-600 dark:text-gray-400">
                            Verified Customer
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Navigation */}
            <button
              onClick={() => setCurrentSlide((prev) => (prev - 1 + reviews.length) % reviews.length)}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 p-4 bg-white/90 dark:bg-gray-800/90 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
            >
              <ChevronLeft className="h-6 w-6 text-gray-700 dark:text-gray-300" />
            </button>
            
            <button
              onClick={() => setCurrentSlide((prev) => (prev + 1) % reviews.length)}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 p-4 bg-white/90 dark:bg-gray-800/90 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
            >
              <ChevronRight className="h-6 w-6 text-gray-700 dark:text-gray-300" />
            </button>
            
            {/* Dots */}
            <div className="flex justify-center space-x-3 mt-8">
              {reviews.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-4 h-4 rounded-full transition-all duration-300 ${
                    index === currentSlide
                      ? 'bg-gradient-to-r from-red-500 to-orange-500 scale-125'
                      : 'bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-red-600 via-red-500 to-orange-500 relative overflow-hidden">
        {/* Background Animation */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-black/20"></div>
          {[...Array(10)].map((_, i) => (
            <div
              key={i}
              className="absolute w-32 h-32 bg-white/5 rounded-full animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${5 + Math.random() * 5}s`
              }}
            />
          ))}
        </div>

        <div className="relative max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8 space-y-8">
          <h2 className="text-5xl md:text-7xl font-black text-white leading-tight">
            Ready to Transform?
          </h2>
          <p className="text-2xl text-red-100 max-w-2xl mx-auto leading-relaxed">
            Join thousands of athletes who trust Titan Fit for their fitness journey
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link
              to="/products"
              className="group px-10 py-5 bg-white text-red-600 rounded-2xl font-bold text-xl hover:bg-gray-100 transform hover:scale-110 transition-all duration-300 shadow-2xl hover:shadow-white/25"
            >
              <span className="flex items-center justify-center">
                Start Shopping
                <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-2 transition-transform duration-300" />
              </span>
            </Link>
            <Link
              to="/contact"
              className="group px-10 py-5 border-2 border-white text-white rounded-2xl font-bold text-xl hover:bg-white hover:text-red-600 transform hover:scale-110 transition-all duration-300"
            >
              Get Expert Advice
            </Link>
          </div>
        </div>
      </section>
      {/* Video Modal */}
      <VideoModal open={showVideo} onClose={() => setShowVideo(false)} />
    </div>
  );
};