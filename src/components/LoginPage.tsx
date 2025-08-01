import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Lock, ArrowRight, Eye, EyeOff } from 'lucide-react';
import { SignInForm } from '../SignInForm';

interface LoginPageProps {
  onBack: () => void;
}

export default function LoginPage({ onBack }: LoginPageProps) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-beige-50 via-beige-100 to-beige-200 flex items-center justify-center p-4">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-32 h-32 bg-beige-400 rounded-full"></div>
        <div className="absolute bottom-20 right-20 w-24 h-24 bg-beige-500 rounded-full"></div>
        <div className="absolute top-1/2 left-10 w-16 h-16 bg-beige-300 rounded-full"></div>
        <div className="absolute top-1/3 right-1/3 w-20 h-20 bg-beige-400 rounded-full"></div>
      </div>

      <div className="w-full max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center relative z-10">
        {/* Left Side - Branding */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center lg:text-left"
        >
          <div className="mb-8">
            <motion.div
              className="w-20 h-20 bg-gradient-to-r from-beige-500 to-beige-600 rounded-2xl flex items-center justify-center mx-auto lg:mx-0 mb-6"
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
            >
              <span className="text-white text-3xl">🚌</span>
            </motion.div>
            <h1 className="text-4xl lg:text-5xl font-display font-bold text-gray-900 mb-4">
              Welcome to <span className="text-beige-600">SmartBus</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Sign in to access your school's transportation management dashboard
            </p>
          </div>

          {/* Features List */}
          <div className="space-y-4">
            {[
              "🗺️ Real-time route optimization",
              "👥 Comprehensive student management", 
              "📱 Mobile-responsive dashboard",
              "🔒 Secure data protection"
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                className="flex items-center space-x-3 text-gray-700"
              >
                <span className="text-lg">{feature.split(' ')[0]}</span>
                <span>{feature.substring(2)}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right Side - Login Form */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full max-w-md mx-auto"
        >
          <div className="card">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-display font-bold text-gray-900 mb-2">
                Sign In to Your Account
              </h2>
              <p className="text-gray-600">
                Enter your credentials to access the dashboard
              </p>
            </div>

            <SignInForm />

            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600">
                Don't have an account?{' '}
                <button className="text-beige-600 hover:text-beige-700 font-medium">
                  Contact us for setup
                </button>
              </p>
            </div>
          </div>

          <motion.button
            onClick={onBack}
            className="mt-6 w-full btn-secondary flex items-center justify-center space-x-2"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <span>← Back to Home</span>
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}
