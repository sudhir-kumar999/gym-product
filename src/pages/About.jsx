import React, { useState, useEffect } from 'react';
import { Award, Users, Target, Heart, Play, CheckCircle } from 'lucide-react';
import { trainers } from '../data/mockData';

export const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeTab, setActiveTab] = useState('mission');

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const stats = [
    { number: '10,000+', label: 'Happy Customers', icon: Users, color: 'from-blue-500 to-cyan-500' },
    { number: '5 Years', label: 'In Business', icon: Award, color: 'from-green-500 to-emerald-500' },
    { number: '99%', label: 'Customer Satisfaction', icon: Target, color: 'from-purple-500 to-violet-500' },
    { number: '24/7', label: 'Customer Support', icon: Heart, color: 'from-red-500 to-pink-500' }
  ];

  const values = [
    {
      title: 'Integrity',
      description: 'We are honest and transparent in all our dealings, building trust with every interaction.',
      icon: '🤝'
    },
    {
      title: 'Innovation',
      description: 'We continuously seek new and better ways to serve our customers and improve their experience.',
      icon: '💡'
    },
    {
      title: 'Excellence',
      description: 'We strive for the highest quality in our products, services, and customer relationships.',
      icon: '⭐'
    },
    {
      title: 'Inclusivity',
      description: 'We welcome people of all fitness levels and backgrounds in our community.',
      icon: '🌍'
    },
    {
      title: 'Sustainability',
      description: 'We are committed to environmentally responsible practices in our operations.',
      icon: '🌱'
    },
    {
      title: 'Support',
      description: 'We are dedicated to helping our customers achieve their fitness goals.',
      icon: '💪'
    }
  ];

  const achievements = [
    'Industry Leader in Fitness Equipment',
    'Award-Winning Customer Service',
    'Certified Organic Supplements',
    'Global Shipping Network',
    'Expert Training Programs',
    'Community of 50,000+ Athletes'
  ];

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.pexels.com/photos/1431282/pexels-photo-1431282.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Fitness team"
            className="w-full h-full object-cover scale-110 animate-slow-zoom"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/50 to-black/70"></div>
          
          {/* Animated Elements */}
          <div className="absolute inset-0">
            {[...Array(15)].map((_, i) => (
              <div
                key={i}
                className="absolute w-3 h-3 bg-white/20 rounded-full animate-float"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 5}s`,
                  animationDuration: `${4 + Math.random() * 4}s`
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
              <span className="block animate-slide-up">About</span>
              <span className="block bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500 bg-clip-text text-transparent animate-gradient-x animate-slide-up-delay">
                Titan Fit
              </span>
            </h1>
            
            <p className="text-2xl md:text-3xl text-gray-200 max-w-4xl mx-auto leading-relaxed animate-fade-in-up">
              Empowering your fitness journey with 
              <span className="text-transparent bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text font-semibold"> premium equipment</span> and 
              <span className="text-transparent bg-gradient-to-r from-orange-400 to-yellow-400 bg-clip-text font-semibold"> expert guidance</span>
            </p>
            
            <div className="flex justify-center animate-fade-in-up-delay">
              <button className="group flex items-center space-x-4 text-white hover:text-red-400 transition-all duration-300 transform hover:scale-105">
                <div className="p-6 border-2 border-white/30 rounded-full group-hover:border-red-400 group-hover:bg-red-400/10 transition-all duration-300 group-hover:scale-110">
                  <Play className="h-8 w-8 ml-1" />
                </div>
                <span className="text-xl font-semibold">Watch Our Story</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Tabs */}
      <section className="py-20 bg-white dark:bg-gray-900 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-black text-gray-900 dark:text-white mb-6">
              Our 
              <span className="bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent"> Story</span>
            </h2>
          </div>

          {/* Tab Navigation */}
          <div className="flex justify-center mb-12">
            <div className="bg-gray-100 dark:bg-gray-800 rounded-2xl p-2 flex space-x-2">
              {['mission', 'vision', 'achievements'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 ${
                    activeTab === tab
                      ? 'bg-gradient-to-r from-red-500 to-orange-500 text-white shadow-lg'
                      : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                  }`}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Tab Content */}
          <div className="max-w-4xl mx-auto">
            {activeTab === 'mission' && (
              <div className="animate-fade-in space-y-8">
                <div className="text-center space-y-6">
                  <h3 className="text-4xl font-bold text-gray-900 dark:text-white">Our Mission</h3>
                  <p className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed">
                    At Titan Fit, we believe that everyone deserves access to high-quality fitness equipment and supplements. 
                    Our mission is to provide premium products that help you achieve your fitness goals, whether you're a beginner 
                    starting your journey or a professional athlete pushing your limits.
                  </p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
                  {[
                    { icon: Award, title: 'Quality First', desc: 'We carefully select and test every product' },
                    { icon: Users, title: 'Community Focused', desc: 'Supporting each other\'s fitness goals' },
                    { icon: Heart, title: 'Customer Care', desc: 'Your success is our success' }
                  ].map(({ icon: Icon, title, desc }, index) => (
                    <div
                      key={title}
                      className="text-center space-y-4 p-6 bg-gray-50 dark:bg-gray-800 rounded-2xl hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2"
                      style={{ animationDelay: `${index * 200}ms` }}
                    >
                      <div className="w-16 h-16 mx-auto bg-gradient-to-r from-red-500 to-orange-500 rounded-2xl flex items-center justify-center">
                        <Icon className="h-8 w-8 text-white" />
                      </div>
                      <h4 className="text-xl font-bold text-gray-900 dark:text-white">{title}</h4>
                      <p className="text-gray-600 dark:text-gray-400">{desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'vision' && (
              <div className="animate-fade-in space-y-8">
                <div className="text-center space-y-6">
                  <h3 className="text-4xl font-bold text-gray-900 dark:text-white">Our Vision</h3>
                  <p className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed">
                    To become the world's most trusted fitness brand, inspiring millions to transform their lives through 
                    fitness. We envision a world where premium fitness equipment and expert guidance are accessible to everyone, 
                    regardless of their fitness level or background.
                  </p>
                </div>
                
                <div className="bg-gradient-to-r from-red-50 to-orange-50 dark:from-red-900/20 dark:to-orange-900/20 rounded-3xl p-8 mt-12">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                    <div>
                      <img
                        src="https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=600"
                        alt="Future vision"
                        className="rounded-2xl shadow-lg"
                      />
                    </div>
                    <div className="space-y-6">
                      <h4 className="text-2xl font-bold text-gray-900 dark:text-white">The Future of Fitness</h4>
                      <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                        We're building more than just a store - we're creating a global community of fitness enthusiasts 
                        who support, motivate, and inspire each other to reach new heights.
                      </p>
                      <ul className="space-y-3">
                        {['Global Fitness Community', 'Innovative Products', 'Sustainable Practices', 'Expert Guidance'].map((item, index) => (
                          <li key={item} className="flex items-center space-x-3">
                            <CheckCircle className="h-5 w-5 text-green-500" />
                            <span className="text-gray-700 dark:text-gray-300">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'achievements' && (
              <div className="animate-fade-in space-y-8">
                <div className="text-center space-y-6">
                  <h3 className="text-4xl font-bold text-gray-900 dark:text-white">Our Achievements</h3>
                  <p className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed">
                    Over the years, we've built a reputation for excellence and innovation in the fitness industry.
                  </p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
                  {achievements.map((achievement, index) => (
                    <div
                      key={achievement}
                      className="flex items-center space-x-4 p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100 dark:border-gray-700"
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-orange-500 rounded-xl flex items-center justify-center flex-shrink-0">
                        <CheckCircle className="h-6 w-6 text-white" />
                      </div>
                      <span className="text-lg font-semibold text-gray-900 dark:text-white">{achievement}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50 dark:from-red-900/20 dark:via-orange-900/20 dark:to-yellow-900/20 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map(({ number, label, icon: Icon, color }, index) => (
              <div
                key={label}
                className="text-center group hover:transform hover:-translate-y-4 transition-all duration-500"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className={`w-24 h-24 mx-auto mb-6 bg-gradient-to-br ${color} rounded-3xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 shadow-lg group-hover:shadow-2xl`}>
                  <Icon className="h-12 w-12 text-white" />
                </div>
                <div className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-red-500 group-hover:to-orange-500 group-hover:bg-clip-text transition-all duration-300">
                  {number}
                </div>
                <div className="text-lg text-gray-600 dark:text-gray-400 font-medium">
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-5xl md:text-6xl font-black text-gray-900 dark:text-white">
              Meet Our 
              <span className="bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent"> Expert Team</span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Our certified professionals are here to guide your fitness journey with expertise and passion
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {trainers.map((trainer, index) => (
              <div
                key={trainer.id}
                className="group bg-white dark:bg-gray-800 rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transform hover:-translate-y-6 transition-all duration-500 border border-gray-100 dark:border-gray-700"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={trainer.image}
                    alt={trainer.name}
                    className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  {/* Floating Badge */}
                  <div className="absolute top-6 right-6 bg-gradient-to-r from-red-500 to-orange-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg transform group-hover:scale-110 transition-transform duration-300">
                    {trainer.experience}
                  </div>
                </div>
                
                <div className="p-8 space-y-4">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-red-500 transition-colors duration-300">
                      {trainer.name}
                    </h3>
                    <p className="text-lg font-semibold bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
                      {trainer.specialty}
                    </p>
                  </div>
                  
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                    {trainer.bio}
                  </p>
                  
                  <button className="w-full py-3 bg-gradient-to-r from-red-500 to-orange-500 text-white rounded-xl hover:from-red-600 hover:to-orange-600 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl font-medium">
                    View Profile
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-5xl md:text-6xl font-black text-gray-900 dark:text-white">
              Our 
              <span className="bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent"> Values</span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              The principles that guide everything we do and shape our commitment to excellence
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div
                key={value.title}
                className="group bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100 dark:border-gray-700 relative overflow-hidden"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-red-500/5 to-orange-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <div className="relative z-10 space-y-4">
                  <div className="text-4xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                    {value.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white group-hover:text-red-500 transition-colors duration-300">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};