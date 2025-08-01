import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, Send, MessageCircle } from 'lucide-react';
import { toast } from 'sonner';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    school: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the form data to your backend
    toast.success('Message sent successfully! We\'ll get back to you soon.');
    setFormData({ name: '', email: '', school: '', message: '' });
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email Us",
      content: "devvrat.smartbus@gmail.com",
      description: "Send us an email anytime",
      action: "mailto:devvrat.smartbus@gmail.com"
    },
    {
      icon: Phone,
      title: "Call Us",
      content: "+91-9876543210",
      description: "Mon-Fri 9AM-6PM IST",
      action: "tel:+919876543210"
    },
    {
      icon: MapPin,
      title: "Location",
      content: "Rajasthan, India",
      description: "Serving schools nationwide",
      action: null
    },
    {
      icon: Clock,
      title: "Support Hours",
      content: "9:00 AM - 6:00 PM",
      description: "Monday to Friday",
      action: null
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
              Get in <span className="text-beige-600">Touch</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Ready to transform your school's transportation? We're here to help you get started.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info, index) => {
              const Icon = info.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  className="card text-center hover:shadow-xl transition-all duration-300"
                >
                  <div className="w-14 h-14 bg-gradient-to-r from-beige-500 to-beige-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <Icon className="text-white" size={24} />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {info.title}
                  </h3>
                  {info.action ? (
                    <a 
                      href={info.action}
                      className="text-beige-600 font-medium hover:text-beige-700 transition-colors"
                    >
                      {info.content}
                    </a>
                  ) : (
                    <p className="text-beige-600 font-medium">{info.content}</p>
                  )}
                  <p className="text-gray-500 text-sm mt-1">{info.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20 bg-gradient-to-br from-beige-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="card">
                <h2 className="text-2xl font-display font-bold text-gray-900 mb-6">
                  Send us a Message
                </h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="input-field"
                      placeholder="Enter your full name"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="input-field"
                      placeholder="Enter your email"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      School Name
                    </label>
                    <input
                      type="text"
                      value={formData.school}
                      onChange={(e) => setFormData({ ...formData, school: e.target.value })}
                      className="input-field"
                      placeholder="Enter your school name"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Message *
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="input-field resize-none"
                      placeholder="Tell us about your requirements..."
                    />
                  </div>
                  
                  <motion.button
                    type="submit"
                    className="w-full btn-primary flex items-center justify-center space-x-2"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Send size={20} />
                    <span>Send Message</span>
                  </motion.button>
                </form>
              </div>
            </motion.div>

            {/* Additional Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              {/* Founder Info */}
              <div className="card">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  Meet the Founder
                </h3>
                <div className="flex items-start space-x-4">
                  <div className="w-16 h-16 bg-gradient-to-r from-beige-500 to-beige-600 rounded-full flex items-center justify-center">
                    <span className="text-white text-lg font-bold">DB</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Devvrat Bhuriya</h4>
                    <p className="text-beige-600 text-sm mb-2">Founder & CEO</p>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Passionate about leveraging technology to solve real-world 
                      transportation challenges in Indian schools and communities.
                    </p>
                  </div>
                </div>
              </div>

              {/* FAQ */}
              <div className="card">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  Quick Answers
                </h3>
                <div className="space-y-4">
                  {[
                    {
                      q: "How quickly can we get started?",
                      a: "Most schools are up and running within 24-48 hours of signup."
                    },
                    {
                      q: "Do you provide training?",
                      a: "Yes! We offer comprehensive training and ongoing support."
                    },
                    {
                      q: "What's the pricing model?",
                      a: "We offer flexible pricing based on school size and requirements."
                    }
                  ].map((faq, index) => (
                    <div key={index} className="border-l-4 border-beige-400 pl-4">
                      <h5 className="font-medium text-gray-900 mb-1">{faq.q}</h5>
                      <p className="text-gray-600 text-sm">{faq.a}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div className="bg-gradient-to-r from-beige-500 to-beige-600 rounded-xl p-6 text-white">
                <div className="flex items-center space-x-3 mb-4">
                  <MessageCircle size={24} />
                  <h3 className="text-lg font-semibold">Need Immediate Help?</h3>
                </div>
                <p className="text-beige-100 mb-4">
                  Our team is standing by to answer your questions and help you get started.
                </p>
                <a 
                  href="tel:+919876543210"
                  className="inline-flex items-center space-x-2 bg-white text-beige-600 px-4 py-2 rounded-lg font-medium hover:bg-beige-50 transition-colors"
                >
                  <Phone size={16} />
                  <span>Call Now</span>
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
