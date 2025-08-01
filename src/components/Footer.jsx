import React from 'react';
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin, Dumbbell, Heart } from 'lucide-react';

export const Footer = () => {
  const socialLinks = [
    { icon: Facebook, href: '#', color: 'hover:text-blue-500' },
    { icon: Twitter, href: '#', color: 'hover:text-sky-500' },
    { icon: Instagram, href: '#', color: 'hover:text-pink-500' },
    { icon: Youtube, href: '#', color: 'hover:text-red-500' }
  ];

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3 group">
              <div className="p-3 bg-gradient-to-r from-red-500 to-orange-500 rounded-xl transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 shadow-lg">
                <Dumbbell className="h-8 w-8 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">
                Titan Fit
              </span>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Your ultimate destination for premium fitness equipment, supplements, and apparel. 
              Transform your fitness journey with us.
            </p>
            <div className="flex items-center space-x-2 text-sm text-gray-400">
              <Heart className="h-4 w-4 text-red-500 animate-pulse" />
              <span>Made with passion for fitness enthusiasts</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-white relative">
              Quick Links
              <div className="absolute bottom-0 left-0 w-12 h-0.5 bg-gradient-to-r from-red-500 to-orange-500 rounded-full"></div>
            </h3>
            <ul className="space-y-3">
              {['Home', 'Products', 'About Us', 'Contact', 'FAQ', 'Blog'].map((link, index) => (
                <li key={link}>
                  <a 
                    href="#" 
                    className="text-gray-400 hover:text-white transition-all duration-300 transform hover:translate-x-2 inline-block group"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <span className="relative">
                      {link}
                      <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-red-500 to-orange-500 group-hover:w-full transition-all duration-300"></span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-white relative">
              Categories
              <div className="absolute bottom-0 left-0 w-12 h-0.5 bg-gradient-to-r from-red-500 to-orange-500 rounded-full"></div>
            </h3>
            <ul className="space-y-3">
              {['Equipment', 'Supplements', 'Apparel', 'Accessories', 'Sale Items', 'New Arrivals'].map((category, index) => (
                <li key={category}>
                  <a 
                    href="#" 
                    className="text-gray-400 hover:text-white transition-all duration-300 transform hover:translate-x-2 inline-block group"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <span className="relative">
                      {category}
                      <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-red-500 to-orange-500 group-hover:w-full transition-all duration-300"></span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-white relative">
              Get In Touch
              <div className="absolute bottom-0 left-0 w-12 h-0.5 bg-gradient-to-r from-red-500 to-orange-500 rounded-full"></div>
            </h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3 group">
                <div className="p-2 bg-red-500/20 rounded-lg group-hover:bg-red-500/30 transition-all duration-300">
                  <Phone className="h-5 w-5 text-red-400" />
                </div>
                <span className="text-gray-400 group-hover:text-white transition-colors duration-300">
                  +1 (555) 123-4567
                </span>
              </div>
              <div className="flex items-center space-x-3 group">
                <div className="p-2 bg-orange-500/20 rounded-lg group-hover:bg-orange-500/30 transition-all duration-300">
                  <Mail className="h-5 w-5 text-orange-400" />
                </div>
                <span className="text-gray-400 group-hover:text-white transition-colors duration-300">
                  info@fitgearpro.com
                </span>
              </div>
              <div className="flex items-center space-x-3 group">
                <div className="p-2 bg-blue-500/20 rounded-lg group-hover:bg-blue-500/30 transition-all duration-300">
                  <MapPin className="h-5 w-5 text-blue-400" />
                </div>
                <span className="text-gray-400 group-hover:text-white transition-colors duration-300">
                  123 Fitness St, Gym City, GC 12345
                </span>
              </div>
            </div>

            {/* Social Links */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-white">Follow Us</h4>
              <div className="flex space-x-3">
                {socialLinks.map(({ icon: Icon, href, color }, index) => (
                  <a
                    key={index}
                    href={href}
                    className={`p-3 bg-gray-800 hover:bg-gray-700 rounded-xl transition-all duration-300 transform hover:scale-110 hover:-translate-y-1 ${color} group shadow-lg hover:shadow-xl`}
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <Icon className="h-5 w-5 group-hover:animate-pulse" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter */}
        <div className="mt-16 pt-8 border-t border-gray-800">
          <div className="text-center space-y-6">
            <h3 className="text-2xl font-bold text-white">
              Stay Updated with Our Latest Offers
            </h3>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Subscribe to our newsletter and get exclusive deals, fitness tips, and product updates delivered to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row max-w-md mx-auto space-y-3 sm:space-y-0 sm:space-x-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-300"
              />
              <button className="px-6 py-3 bg-gradient-to-r from-red-500 to-orange-500 text-white rounded-xl hover:from-red-600 hover:to-orange-600 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl font-medium">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-gray-800 text-center">
          <p className="text-gray-400 text-sm">
            © 2025 Titan Fit. All rights reserved. Built with 
            <Heart className="inline h-4 w-4 text-red-500 mx-1 animate-pulse" />
            for fitness enthusiasts worldwide.
          </p>
        </div>
      </div>
    </footer>
  );
};