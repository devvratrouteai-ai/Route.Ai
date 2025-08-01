import React from 'react';
import { motion } from 'framer-motion';
import { 
  Home, 
  LayoutDashboard, 
  Users, 
  Bus, 
  Route, 
  Map, 
  Settings,
  Info,
  Phone,
  LogIn
} from 'lucide-react';
import { Authenticated, Unauthenticated } from 'convex/react';
import { SignOutButton } from '../SignOutButton';

interface NavbarProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
}

export default function Navbar({ currentPage, setCurrentPage }: NavbarProps) {
  const publicNavItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'about', label: 'About', icon: Info },
    { id: 'contact', label: 'Contact', icon: Phone },
  ];

  const privateNavItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'students', label: 'Students', icon: Users },
    { id: 'buses', label: 'Buses', icon: Bus },
    { id: 'route-optimization', label: 'Routes', icon: Route },
    { id: 'map', label: 'Map', icon: Map },
    { id: 'school-setup', label: 'Setup', icon: Settings },
  ];

  return (
    <nav className="bg-white shadow-lg border-b border-beige-200">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <motion.div
            className="flex items-center space-x-3 cursor-pointer"
            onClick={() => setCurrentPage('home')}
            whileHover={{ scale: 1.05 }}
          >
            <div className="w-10 h-10 bg-gradient-to-r from-beige-500 to-beige-600 rounded-lg flex items-center justify-center">
              <span className="text-white text-xl">🚌</span>
            </div>
            <div>
              <h1 className="text-xl font-display font-bold text-gray-900">Route.AI</h1>
              <p className="text-xs text-beige-600 -mt-1">India</p>
            </div>
          </motion.div>

          {/* Navigation Items */}
          <div className="hidden md:flex items-center space-x-1">
            <Unauthenticated>
              {publicNavItems.map((item) => {
                const Icon = item.icon;
                return (
                  <motion.button
                    key={item.id}
                    onClick={() => setCurrentPage(item.id)}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                      currentPage === item.id
                        ? 'bg-beige-100 text-beige-700'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Icon size={18} />
                    <span className="font-medium">{item.label}</span>
                  </motion.button>
                );
              })}
              <motion.button
                onClick={() => setCurrentPage('login')}
                className="flex items-center space-x-2 px-4 py-2 bg-beige-600 text-white rounded-lg hover:bg-beige-700 transition-colors ml-4"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <LogIn size={18} />
                <span className="font-medium">Sign In</span>
              </motion.button>
            </Unauthenticated>

            <Authenticated>
              {privateNavItems.map((item) => {
                const Icon = item.icon;
                return (
                  <motion.button
                    key={item.id}
                    onClick={() => setCurrentPage(item.id)}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                      currentPage === item.id
                        ? 'bg-beige-100 text-beige-700'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Icon size={18} />
                    <span className="font-medium">{item.label}</span>
                  </motion.button>
                );
              })}
              <div className="ml-4">
                <SignOutButton />
              </div>
            </Authenticated>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <Authenticated>
              <SignOutButton />
            </Authenticated>
            <Unauthenticated>
              <motion.button
                onClick={() => setCurrentPage('login')}
                className="flex items-center space-x-2 px-3 py-2 bg-beige-600 text-white rounded-lg hover:bg-beige-700 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <LogIn size={16} />
                <span className="text-sm font-medium">Sign In</span>
              </motion.button>
            </Unauthenticated>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden pb-4">
          <div className="flex flex-wrap gap-2">
            <Unauthenticated>
              {publicNavItems.map((item) => {
                const Icon = item.icon;
                return (
                  <motion.button
                    key={item.id}
                    onClick={() => setCurrentPage(item.id)}
                    className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors text-sm ${
                      currentPage === item.id
                        ? 'bg-beige-100 text-beige-700'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Icon size={16} />
                    <span>{item.label}</span>
                  </motion.button>
                );
              })}
            </Unauthenticated>

            <Authenticated>
              {privateNavItems.map((item) => {
                const Icon = item.icon;
                return (
                  <motion.button
                    key={item.id}
                    onClick={() => setCurrentPage(item.id)}
                    className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors text-sm ${
                      currentPage === item.id
                        ? 'bg-beige-100 text-beige-700'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Icon size={16} />
                    <span>{item.label}</span>
                  </motion.button>
                );
              })}
            </Authenticated>
          </div>
        </div>
      </div>
    </nav>
  );
}
