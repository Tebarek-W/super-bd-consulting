// components/sections/testimonials/TestimonialsHero.tsx
'use client';

import { motion } from 'framer-motion';
import { Star, Quote, Users, Award, ThumbsUp, ArrowDown } from 'lucide-react';

export default function TestimonialsHero() {
  const satisfactionStats = [
    { icon: Star, value: '98%', label: 'Client Satisfaction' },
    { icon: Users, value: '650+', label: 'Projects Completed' },
    { icon: Award, value: '100%', label: 'On-Time Delivery' },
    { icon: ThumbsUp, value: '95%', label: 'Repeat Clients' }
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 to-primary-100 overflow-hidden pt-20">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-accent-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/3 right-1/3 w-40 h-40 bg-primary-500 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 w-24 h-24 bg-accent-500 rounded-full blur-3xl"></div>
      </div>

      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="flex items-center justify-center lg:justify-start space-x-3 mb-6"
            >
              <div className="bg-primary-500 text-white p-3 rounded-2xl">
                <Quote className="w-8 h-8" />
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-900">
                Client Testimonials
              </h1>
            </motion.div>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-xl text-neutral-700 mb-8 max-w-2xl"
            >
              Discover what our clients say about working with us. Their success 
              stories and satisfaction are the true measure of our commitment to 
              excellence in geotechnical engineering.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12"
            >
              <button className="btn-primary group">
                Read Testimonials
                <ArrowDown className="w-4 h-4 ml-2 group-hover:translate-y-1 transition-transform" />
              </button>
              <button className="btn-secondary">
                Share Your Experience
              </button>
            </motion.div>

            {/* Satisfaction Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="grid grid-cols-2 gap-6"
            >
              {satisfactionStats.map((stat, index) => (
                <div key={stat.label} className="text-center lg:text-left">
                  <div className="flex items-center justify-center lg:justify-start space-x-3 mb-2">
                    <stat.icon className="w-6 h-6 text-accent-500" />
                    <div className="text-2xl font-bold text-primary-600">{stat.value}</div>
                  </div>
                  <div className="text-sm text-neutral-600">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Featured Testimonial */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="bg-white rounded-2xl shadow-2xl p-8 transform rotate-1">
              <Quote className="w-12 h-12 text-primary-200 absolute top-4 right-4" />
              
              {/* Rating */}
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>

              {/* Testimonial Content */}
              <blockquote className="text-lg text-neutral-700 mb-6 italic leading-relaxed">
                "Super-BD provided exceptional geotechnical investigation services for our 
                Jigjiga Bypass Road Project. Their detailed reporting and timely delivery 
                helped us maintain our project schedule while ensuring quality standards."
              </blockquote>

              {/* Client Info */}
              <div className="border-t border-neutral-200 pt-4">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-accent-500 rounded-full flex items-center justify-center text-white font-bold">
                    YC
                  </div>
                  <div>
                    <div className="font-semibold text-primary-900">Yirgalem Construction PLC</div>
                    <div className="text-sm text-neutral-600">Project Manager</div>
                    <div className="text-sm text-accent-600 font-medium">Jigjiga Bypass Road Project</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute -top-4 -left-4 bg-accent-500 text-white p-3 rounded-lg shadow-lg"
            >
              <Star className="w-6 h-6" />
            </motion.div>
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 2, repeat: Infinity, delay: 1 }}
              className="absolute -bottom-4 -right-4 bg-primary-500 text-white p-3 rounded-lg shadow-lg"
            >
              <Users className="w-6 h-6" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}