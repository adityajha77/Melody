import React from 'react';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-gradient-to-t from-black to-zinc-900 text-gray-300 py-10 px-6 sm:px-10 mt-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* About Section */}
        <div className="col-span-full md:col-span-1">
          <h3 className="text-xl font-bold text-white mb-4">Melody AI</h3>
          <p className="text-sm leading-relaxed">
            Your personalized AI-powered music journey. Discover, stream, and create with cutting-edge sound. Experience music like never before.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
          <ul className="space-y-2">
            <li><a href="/home" className="hover:text-primary transition-colors duration-200 text-sm">Home</a></li>
            <li><a href="/search" className="hover:text-primary transition-colors duration-200 text-sm">Search</a></li>
            <li><a href="/library" className="hover:text-primary transition-colors duration-200 text-sm">Your Library</a></li>
            <li><a href="/premium" className="hover:text-primary transition-colors duration-200 text-sm">Go Premium</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">Contact Us</h4>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-primary" />
              <span>info@melodyai.com</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-primary" />
              <span>+1 (555) 123-4567</span>
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-primary" />
              <span>123 AI Music Lane, Sound City, ML 90210</span>
            </li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">Follow Us</h4>
          <div className="flex space-x-4">
            <a href="https://facebook.com/melodyai" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-primary transition-colors duration-200">
              <Facebook className="h-6 w-6" />
            </a>
            <a href="https://twitter.com/melodyai" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-primary transition-colors duration-200">
              <Twitter className="h-6 w-6" />
            </a>
            <a href="https://instagram.com/melodyai" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-primary transition-colors duration-200">
              <Instagram className="h-6 w-6" />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-800 mt-10 pt-8 text-center text-sm text-gray-500">
        &copy; {new Date().getFullYear()} Melody AI. All rights reserved.
      </div>
    </footer>
  );
};
