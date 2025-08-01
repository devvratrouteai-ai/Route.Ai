import React from 'react';
import { motion } from 'framer-motion';
import { Target, Users, Award, Globe, Heart, Lightbulb } from 'lucide-react';

export default function AboutPage() {
  const values = [
    {
      icon: Target,
      title: "Mission-Driven",
      description: "Committed to making school transportation safer and more efficient across India"
    },
    {
      icon: Users,
      title: "Student-Centric",
      description: "Every feature designed with student safety and convenience as the top priority"
    },
    {
      icon: Award,
      title: "Excellence",
      description: "Delivering world-class technology solutions tailored for Indian schools"
    },
    {
      icon: Globe,
      title: "Scalable",
      description: "Built to serve schools from small towns to major metropolitan areas"
    },
    {
      icon: Heart,
      title: "Community",
      description: "Supporting local communities by improving educational infrastructure"
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "Continuously evolving with the latest technology and user feedback"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-beige-50 to-beige-100">
      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl font-display font-bold text-gray-900 mb-6">
              About <span className="text-beige-600">SmartBus India</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Transforming school transportation across India with intelligent technology, 
              ensuring every student reaches school safely and efficiently.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  SmartBus India was born from a simple observation: school transportation 
                  in India needed a technological revolution. Traditional route planning 
                  was inefficient, parents worried about their children's safety, and 
                  schools struggled with rising fuel costs.
                </p>
                <p>
                  Founded by <strong className="text-gray-900">Devvrat Bhuriya</strong>, 
                  a passionate technologist with deep roots in Rajasthan, SmartBus India 
                  combines cutting-edge AI with local insights to create solutions that 
                  truly work for Indian schools.
                </p>
                <p>
                  Today, we're proud to serve hundreds of schools across India, from 
                  bustling metros to small towns, helping them optimize routes, reduce 
                  costs, and most importantly, keep students safe.
                </p>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="bg-gradient-to-r from-beige-400 to-beige-500 rounded-2xl p-8 text-white">
                <div className="text-6xl mb-4">🚌</div>
                <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
                <p className="text-beige-100">
                  To become India's most trusted school transportation platform, 
                  ensuring every student's journey to education is safe, efficient, 
                  and stress-free for families.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gradient-to-br from-beige-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-6">
              Our Values
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The principles that guide everything we do at SmartBus India
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  className="card hover:shadow-xl transition-all duration-300"
                >
                  <div className="w-14 h-14 bg-gradient-to-r from-beige-500 to-beige-600 rounded-xl flex items-center justify-center mb-6">
                    <Icon className="text-white" size={24} />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {value.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-8">
              Meet Our Founder
            </h2>
            
            <div className="bg-gradient-to-r from-beige-100 to-beige-200 rounded-2xl p-8 md:p-12">
              <div className="w-24 h-24 bg-gradient-to-r from-beige-500 to-beige-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-white text-2xl font-bold">DB</span>
              </div>
              
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Devvrat Bhuriya</h3>
              <p className="text-beige-600 font-medium mb-6">Founder & CEO</p>
              
              <p className="text-gray-700 leading-relaxed mb-6">
                "Having grown up in Rajasthan, I witnessed firsthand the challenges schools 
                face in managing student transportation. SmartBus India is my commitment to 
                leveraging technology for the betterment of education and student safety 
                across our beautiful country."
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a 
                  href="mailto:devvrat.smartbus@gmail.com"
                  className="btn-primary"
                >
                  Get in Touch
                </a>
                <a 
                  href="tel:+919876543210"
                  className="btn-secondary"
                >
                  Call Now
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-20 bg-gradient-to-r from-beige-500 to-beige-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-12">
              Our Impact Across India
            </h2>
            
            <div className="grid md:grid-cols-4 gap-8">
              {[
                { number: "500+", label: "Schools Served", icon: "🏫" },
                { number: "50,000+", label: "Students Safe", icon: "👨‍🎓" },
                { number: "15+", label: "States Covered", icon: "🗺️" },
                { number: "30%", label: "Cost Reduction", icon: "💰" }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-4xl mb-4">{stat.icon}</div>
                  <div className="text-3xl md:text-4xl font-bold mb-2">{stat.number}</div>
                  <div className="text-beige-100">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
