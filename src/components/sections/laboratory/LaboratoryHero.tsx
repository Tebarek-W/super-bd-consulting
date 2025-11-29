// components/sections/laboratory/LaboratoryHero.tsx
'use client';

import { motion } from 'framer-motion';
import { Microscope, Beaker, TestTube, ArrowDown } from 'lucide-react';

export default function LaboratoryHero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 to-primary-100 overflow-hidden pt-20">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-5">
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
                <Microscope className="w-8 h-8" />
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-900">
                Advanced Laboratory
              </h1>
            </motion.div>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-xl text-neutral-700 mb-8 max-w-2xl"
            >
              State-of-the-art testing facility equipped with cutting-edge instruments 
              and staffed by certified professionals for precise material analysis.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <button className="btn-primary group">
                Schedule Testing
                <ArrowDown className="w-4 h-4 ml-2 group-hover:translate-y-1 transition-transform" />
              </button>
              <button className="btn-secondary">
                View Equipment
              </button>
            </motion.div>

            {/* Lab Features */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="grid grid-cols-2 gap-6 mt-12 pt-8 border-t border-neutral-300"
            >
              {[
                { icon: Beaker, label: 'Chemical Analysis', value: '100+' },
                { icon: TestTube, label: 'Physical Tests', value: '50+' },
                { icon: Microscope, label: 'Microscopy', value: 'Advanced' },
                { icon: Beaker, label: 'Quality Standards', value: 'ISO 9001' }
              ].map((feature, index) => (
                <div key={feature.label} className="text-center lg:text-left">
                  <div className="flex items-center justify-center lg:justify-start space-x-2 mb-2">
                    <feature.icon className="w-5 h-5 text-accent-500" />
                    <div className="text-2xl font-bold text-primary-600">{feature.value}</div>
                  </div>
                  <div className="text-sm text-neutral-600">{feature.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Laboratory Visual */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="bg-white rounded-2xl shadow-2xl p-8 transform rotate-1">
              {/* Equipment Grid */}
              <div className="grid grid-cols-2 gap-6 mb-8">
                {[
                  { name: 'Triaxial Tester', status: 'Calibrated', color: 'bg-green-100 text-green-600' },
                  { name: 'Compression Machine', status: 'Operational', color: 'bg-blue-100 text-blue-600' },
                  { name: 'Spectrometer', status: 'Active', color: 'bg-purple-100 text-purple-600' },
                  { name: 'Density Gauge', status: 'Ready', color: 'bg-orange-100 text-orange-600' }
                ].map((equipment, index) => (
                  <motion.div
                    key={equipment.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className={`${equipment.color} p-4 rounded-xl text-center`}
                  >
                    <div className="text-sm font-semibold mb-1">{equipment.name}</div>
                    <div className="text-xs opacity-75">{equipment.status}</div>
                  </motion.div>
                ))}
              </div>

              {/* Accreditation Badges */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 }}
                className="flex justify-center space-x-3"
              >
                {['ISO 9001', 'ASTM', 'AASHTO', 'BS'].map((badge) => (
                  <div
                    key={badge}
                    className="bg-primary-500 text-white px-3 py-1 rounded-full text-xs font-medium"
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
              className="absolute -top-4 -left-4 bg-accent-500 text-white p-3 rounded-lg shadow-lg"
            >
              <TestTube className="w-6 h-6" />
            </motion.div>
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 2, repeat: Infinity, delay: 1 }}
              className="absolute -bottom-4 -right-4 bg-primary-500 text-white p-3 rounded-lg shadow-lg"
            >
              <Beaker className="w-6 h-6" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}