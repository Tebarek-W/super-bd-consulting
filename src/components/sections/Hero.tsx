// components/sections/Hero.tsx
'use client';

import { motion } from 'framer-motion';
import { ArrowRight, TestTube, Building, Route } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function Hero() {
  const router = useRouter();

  const handleGetStarted = () => {
    router.push('/contact');
  };

  const handleOurServices = () => {
    router.push('/services');
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 to-primary-100 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-20 h-20 bg-accent-500 rounded-full blur-xl"></div>
        <div className="absolute top-40 right-20 w-32 h-32 bg-primary-500 rounded-full blur-xl"></div>
        <div className="absolute bottom-20 left-1/4 w-24 h-24 bg-accent-500 rounded-full blur-xl"></div>
      </div>

      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-900 mb-6"
            >
              Precision in Every{' '}
              <span className="text-accent-500">Test</span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-xl text-neutral-700 mb-8 max-w-2xl"
            >
              Leading geotechnical and material testing laboratory in Ethiopia, 
              providing precise, reliable, and timely testing services for construction, 
              infrastructure, and engineering sectors.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <button 
                onClick={handleGetStarted}
                className="btn-primary group"
              >
                Get Started
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
              <button 
                onClick={handleOurServices}
                className="btn-secondary group"
              >
                Our Services
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="grid grid-cols-3 gap-8 mt-12 pt-8 border-t border-neutral-300"
            >
              <div className="text-center">
                <div className="text-2xl font-bold text-primary-600">13+</div>
                <div className="text-sm text-neutral-600">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary-600">650+</div>
                <div className="text-sm text-neutral-600">Projects Completed</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary-600">100%</div>
                <div className="text-sm text-neutral-600">Client Satisfaction</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Visual Elements */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="relative"
          >
            <div className="relative bg-white rounded-2xl shadow-2xl p-8 transform rotate-1">
              {/* Service Icons Grid */}
              <div className="grid grid-cols-2 gap-6">
                {[
                  { icon: TestTube, label: 'Soil Testing', color: 'bg-accent-100 text-accent-600' },
                  { icon: Building, label: 'Concrete Analysis', color: 'bg-primary-100 text-primary-600' },
                  { icon: Route, label: 'Pavement Design', color: 'bg-accent-100 text-accent-600' },
                  { icon: TestTube, label: 'Material Research', color: 'bg-primary-100 text-primary-600' },
                ].map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 + index * 0.1 }}
                    className={`${item.color} p-4 rounded-xl text-center group cursor-pointer hover:shadow-lg transition-all duration-300 hover:-translate-y-1`}
                    onClick={handleOurServices}
                  >
                    <item.icon className="w-8 h-8 mx-auto mb-2 group-hover:scale-110 transition-transform duration-300" />
                    <div className="text-sm font-medium">{item.label}</div>
                  </motion.div>
                ))}
              </div>

              {/* Accreditation Badges */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.2, duration: 0.5 }}
                className="flex justify-center space-x-4 mt-8 pt-6 border-t border-neutral-200"
              >
                {['ISO 9001', 'ASTM', 'ERA'].map((badge) => (
                  <div
                    key={badge}
                    className="bg-primary-500 text-white px-3 py-1 rounded-full text-xs font-medium hover:bg-primary-600 transition-colors duration-300 cursor-default"
                  >
                    {badge}
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Floating Elements */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute -top-4 -left-4 bg-accent-500 text-white p-3 rounded-lg shadow-lg cursor-pointer hover:bg-accent-600 transition-colors duration-300"
              onClick={handleOurServices}
            >
              <TestTube className="w-6 h-6" />
            </motion.div>
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 2, repeat: Infinity, delay: 1 }}
              className="absolute -bottom-4 -right-4 bg-primary-500 text-white p-3 rounded-lg shadow-lg cursor-pointer hover:bg-primary-600 transition-colors duration-300"
              onClick={handleGetStarted}
            >
              <Building className="w-6 h-6" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}