import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, MessageCircle, Users, Award } from 'lucide-react';

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [focusedField, setFocusedField] = useState('');

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
    
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  const contactInfo = [
    {
      icon: Phone,
      title: 'Phone',
      details: '+1 (555) 123-4567',
      subtext: 'Mon-Fri 9am-6pm EST',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Mail,
      title: 'Email',
      details: 'info@fitgearpro.com',
      subtext: 'We respond within 24 hours',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: MapPin,
      title: 'Address',
      details: '123 Fitness Street',
      subtext: 'Gym City, GC 12345',
      color: 'from-purple-500 to-violet-500'
    },
    {
      icon: Clock,
      title: 'Business Hours',
      details: 'Mon-Fri: 9am-6pm',
      subtext: 'Saturday: 10am-4pm',
      color: 'from-orange-500 to-red-500'
    }
  ];

  const features = [
    {
      icon: MessageCircle,
      title: 'Live Chat Support',
      description: 'Get instant help from our fitness experts'
    },
    {
      icon: Users,
      title: 'Community Forum',
      description: 'Connect with fellow fitness enthusiasts'
    },
    {
      icon: Award,
      title: 'Expert Consultation',
      description: 'Free fitness and nutrition advice'
    }
  ];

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

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16 space-y-6">
            <h1 className="text-6xl md:text-7xl font-black text-gray-900 dark:text-white">
              Get In 
              <span className="bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent"> Touch</span>
            </h1>
            <p className="text-2xl text-gray-600 dark:text-gray-400 max-w-4xl mx-auto leading-relaxed">
              Have questions about our products or need fitness advice? We're here to help you achieve your goals.
            </p>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {features.map(({ icon: Icon, title, description }, index) => (
              <div
                key={title}
                className="text-center group hover:transform hover:-translate-y-2 transition-all duration-300"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-r from-red-500 to-orange-500 rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-12 transition-all duration-300 shadow-lg">
                  <Icon className="h-10 w-10 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-red-500 transition-colors duration-300">
                  {title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Information */}
          <div className="space-y-12">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">
                Contact Information
              </h2>
              <div className="space-y-6">
                {contactInfo.map(({ icon: Icon, title, details, subtext, color }, index) => (
                  <div
                    key={title}
                    className="group flex items-start space-x-6 p-6 bg-white dark:bg-gray-800 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100 dark:border-gray-700"
                    style={{ animationDelay: `${index * 150}ms` }}
                  >
                    <div className={`p-4 bg-gradient-to-br ${color} rounded-2xl group-hover:scale-110 group-hover:rotate-12 transition-all duration-300 shadow-lg`}>
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-red-500 transition-colors duration-300">
                        {title}
                      </h3>
                      <p className="text-lg text-gray-900 dark:text-white font-semibold">
                        {details}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                        {subtext}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive Map */}
            <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl overflow-hidden border border-gray-100 dark:border-gray-700">
              <div className="h-80 bg-gradient-to-br from-red-500 via-orange-500 to-yellow-500 flex items-center justify-center relative overflow-hidden">
                {/* Animated Background */}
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
                
                <div className="relative text-center text-white space-y-4">
                  <div className="w-20 h-20 mx-auto bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center animate-pulse">
                    <MapPin className="h-10 w-10" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">Find Us Here</p>
                    <p className="text-lg opacity-90">123 Fitness Street, Gym City</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-10 border border-gray-100 dark:border-gray-700">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">
              Send Us a Message
            </h2>
            
            {isSubmitted && (
              <div className="mb-8 p-6 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 border-2 border-green-200 dark:border-green-800 rounded-2xl animate-fade-in">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-green-800 dark:text-green-200 font-semibold">
                    Thank you for your message! We'll get back to you soon.
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="relative group">
                  <label className={`block text-sm font-semibold mb-3 transition-colors duration-300 ${
                    focusedField === 'name' ? 'text-red-500' : 'text-gray-700 dark:text-gray-300'
                  }`}>
                    Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('name')}
                    onBlur={() => setFocusedField('')}
                    required
                    className={`w-full px-6 py-4 border-2 rounded-2xl focus:ring-4 focus:ring-red-500/20 bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-all duration-300 text-lg ${
                      focusedField === 'name'
                        ? 'border-red-500 transform scale-105'
                        : 'border-gray-300 dark:border-gray-600 hover:border-red-300'
                    }`}
                    placeholder="Your full name"
                  />
                </div>

                <div className="relative group">
                  <label className={`block text-sm font-semibold mb-3 transition-colors duration-300 ${
                    focusedField === 'email' ? 'text-red-500' : 'text-gray-700 dark:text-gray-300'
                  }`}>
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('email')}
                    onBlur={() => setFocusedField('')}
                    required
                    className={`w-full px-6 py-4 border-2 rounded-2xl focus:ring-4 focus:ring-red-500/20 bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-all duration-300 text-lg ${
                      focusedField === 'email'
                        ? 'border-red-500 transform scale-105'
                        : 'border-gray-300 dark:border-gray-600 hover:border-red-300'
                    }`}
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>

              <div className="relative group">
                <label className={`block text-sm font-semibold mb-3 transition-colors duration-300 ${
                  focusedField === 'subject' ? 'text-red-500' : 'text-gray-700 dark:text-gray-300'
                }`}>
                  Subject *
                </label>
                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('subject')}
                  onBlur={() => setFocusedField('')}
                  required
                  className={`w-full px-6 py-4 border-2 rounded-2xl focus:ring-4 focus:ring-red-500/20 bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-all duration-300 text-lg ${
                    focusedField === 'subject'
                      ? 'border-red-500 transform scale-105'
                      : 'border-gray-300 dark:border-gray-600 hover:border-red-300'
                  }`}
                >
                  <option value="">Select a subject</option>
                  <option value="general">General Inquiry</option>
                  <option value="product">Product Question</option>
                  <option value="support">Customer Support</option>
                  <option value="partnership">Partnership</option>
                  <option value="feedback">Feedback</option>
                </select>
              </div>

              <div className="relative group">
                <label className={`block text-sm font-semibold mb-3 transition-colors duration-300 ${
                  focusedField === 'message' ? 'text-red-500' : 'text-gray-700 dark:text-gray-300'
                }`}>
                  Message *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('message')}
                  onBlur={() => setFocusedField('')}
                  required
                  rows={6}
                  className={`w-full px-6 py-4 border-2 rounded-2xl focus:ring-4 focus:ring-red-500/20 bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-all duration-300 resize-none text-lg ${
                    focusedField === 'message'
                      ? 'border-red-500 transform scale-105'
                      : 'border-gray-300 dark:border-gray-600 hover:border-red-300'
                  }`}
                  placeholder="Tell us how we can help you..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full flex items-center justify-center space-x-3 py-5 px-8 rounded-2xl font-bold text-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-2xl ${
                  isSubmitting
                    ? 'bg-gray-400 cursor-not-allowed'
                    : 'bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600'
                } text-white`}
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-6 w-6" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};