import React from 'react';
import { motion } from 'framer-motion';
import { 
  Bus, 
  MapPin, 
  Users, 
  Route, 
  Shield, 
  Clock,
  CheckCircle,
  ArrowRight,
  Sparkles,
  Heart,
  Flag
} from 'lucide-react';
import { Authenticated, Unauthenticated } from 'convex/react';

interface HomepageProps {
  onNavigate?: (page: string) => void;
}

export default function Homepage({ onNavigate }: HomepageProps) {
  const features = [
    {
      icon: Users,
      title: "Student Management",
      description: "Comprehensive student database with address geocoding and parent contact management."
    },
    {
      icon: Bus,
      title: "Fleet Management",
      description: "Manage your bus fleet with driver assignments, capacity tracking, and maintenance schedules."
    },
    {
      icon: Route,
      title: "AI Route Optimization",
      description: "Intelligent route planning that groups students by area and optimizes pickup sequences."
    },
    {
      icon: MapPin,
      title: "Real-time Tracking",
      description: "Interactive maps showing student locations, bus routes, and real-time positioning."
    },
    {
      icon: Shield,
      title: "Safety First",
      description: "Built-in safety features including emergency contacts and route monitoring."
    },
    {
      icon: Clock,
      title: "Time Management",
      description: "Automated scheduling with pickup time estimation and delay notifications."
    }
  ];

  const stats = [
    { number: "1,000+", label: "Students Managed" },
    { number: "50+", label: "Buses Tracked" },
    { number: "25+", label: "Schools Connected" },
    { number: "99.9%", label: "Uptime" }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-beige-50 via-white to-beige-100 py-20 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center justify-center space-x-2 mb-6">
                <div className="w-16 h-16 bg-gradient-to-r from-beige-500 to-beige-600 rounded-2xl flex items-center justify-center">
                  <span className="text-white text-3xl">🚌</span>
                </div>
                <div className="text-left">
                  <h1 className="text-4xl md:text-6xl font-display font-bold text-gray-900">
                    Route.AI
                  </h1>
                  <p className="text-beige-600 font-medium">India</p>
                </div>
              </div>
              
              <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-6">
                Intelligent School Bus Management System
              </h2>
              
              <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                Revolutionize your school transportation with AI-powered route optimization, 
                real-time tracking, and comprehensive fleet management designed for Indian schools.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Authenticated>
                  <motion.button
                    onClick={() => onNavigate?.('dashboard')}
                    className="btn-primary text-lg px-8 py-4 flex items-center space-x-2"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span>Go to Dashboard</span>
                    <ArrowRight size={20} />
                  </motion.button>
                </Authenticated>
                
                <Unauthenticated>
                  <motion.button
                    onClick={() => onNavigate?.('login')}
                    className="btn-primary text-lg px-8 py-4 flex items-center space-x-2"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span>Get Started</span>
                    <ArrowRight size={20} />
                  </motion.button>
                </Unauthenticated>

                <motion.button
                  onClick={() => onNavigate?.('about')}
                  className="btn-secondary text-lg px-8 py-4"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Learn More
                </motion.button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-beige-600 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h3 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4">
              Powerful Features for Modern Schools
            </h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Everything you need to manage your school transportation efficiently and safely.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="card hover:shadow-xl transition-all duration-300"
                >
                  <div className="w-12 h-12 bg-gradient-to-r from-beige-500 to-beige-600 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="text-white" size={24} />
                  </div>
                  <h4 className="text-xl font-semibold text-gray-900 mb-3">
                    {feature.title}
                  </h4>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* AI Features Section */}
      <section className="py-20 bg-gradient-to-r from-purple-50 to-blue-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <div className="flex items-center justify-center space-x-3 mb-6">
              <Sparkles className="text-purple-600" size={32} />
              <h3 className="text-3xl md:text-4xl font-display font-bold text-gray-900">
                AI-Powered Intelligence
              </h3>
            </div>
            
            <p className="text-lg text-gray-600 mb-12">
              Our advanced AI algorithms optimize routes based on student locations, 
              traffic patterns, and geographical clustering for maximum efficiency.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
              <div className="bg-white rounded-xl p-6 shadow-lg">
                <div className="flex items-center space-x-3 mb-4">
                  <MapPin className="text-purple-600" size={24} />
                  <h4 className="text-xl font-semibold">Smart Grouping</h4>
                </div>
                <p className="text-gray-600">
                  Automatically groups students by area, colony, or sector within 2km radius 
                  for optimal route planning.
                </p>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-lg">
                <div className="flex items-center space-x-3 mb-4">
                  <Bus className="text-blue-600" size={24} />
                  <h4 className="text-xl font-semibold">Dynamic Capacity</h4>
                </div>
                <p className="text-gray-600">
                  Automatically adjusts bus capacity (30-52 students) and creates new buses 
                  when groups exceed limits.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-beige-500 to-beige-600">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto"
          >
            <h3 className="text-3xl md:text-4xl font-display font-bold text-white mb-6">
              Ready to Transform Your School Transportation?
            </h3>
            <p className="text-xl text-beige-100 mb-8">
              Join schools across India who trust Route.AI for their transportation needs.
            </p>
            
            <Unauthenticated>
              <motion.button
                onClick={() => onNavigate?.('login')}
                className="bg-white text-beige-600 font-semibold px-8 py-4 rounded-lg text-lg hover:bg-beige-50 transition-colors flex items-center space-x-2 mx-auto"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span>Start Free Trial</span>
                <ArrowRight size={20} />
              </motion.button>
            </Unauthenticated>
          </motion.div>
        </div>
      </section>

      {/* Made in India Section */}
      <section className="py-12 bg-white border-t border-gray-200">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="flex items-center justify-center space-x-3 mb-4">
              <Flag className="text-orange-500" size={24} />
              <Heart className="text-red-500" size={20} />
              <span className="text-lg font-semibold text-gray-700">
                Made in India with Love
              </span>
            </div>
            <p className="text-gray-600">
              Proudly developed for Indian schools, understanding local needs and challenges.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
