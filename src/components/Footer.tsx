import React from 'react';
import { Heart, Flag } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-beige-500 to-beige-600 rounded-lg flex items-center justify-center">
                <span className="text-white text-xl">🚌</span>
              </div>
              <div>
                <h3 className="text-xl font-display font-bold">Route.AI</h3>
                <p className="text-beige-300 text-sm">India</p>
              </div>
            </div>
            <p className="text-gray-300 mb-4 max-w-md">
              Intelligent School Bus Management System designed for Indian schools. 
              Revolutionizing transportation with AI-powered route optimization.
            </p>
            <div className="flex items-center space-x-2 text-sm text-gray-400">
              <Flag className="text-orange-500" size={16} />
              <Heart className="text-red-500" size={14} />
              <span>Made in India with Love</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><a href="#" className="hover:text-beige-300 transition-colors">Dashboard</a></li>
              <li><a href="#" className="hover:text-beige-300 transition-colors">Students</a></li>
              <li><a href="#" className="hover:text-beige-300 transition-colors">Buses</a></li>
              <li><a href="#" className="hover:text-beige-300 transition-colors">Routes</a></li>
              <li><a href="#" className="hover:text-beige-300 transition-colors">Map View</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><a href="#" className="hover:text-beige-300 transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-beige-300 transition-colors">Documentation</a></li>
              <li><a href="#" className="hover:text-beige-300 transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-beige-300 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-beige-300 transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>&copy; 2024 Route.AI India. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
