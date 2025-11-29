// components/sections/services/ServicesHero.tsx
'use client';

import { motion } from 'framer-motion';
import { TestTube2, ArrowDown } from 'lucide-react';

export default function ServicesHero() {
  return (
    <section className="section-padding bg-gradient-to-br from-primary-50 to-primary-100">
      <div className="container-custom text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex justify-center mb-6">
            <div className="bg-primary-500 text-white p-4 rounded-2xl">
              <TestTube2 className="w-8 h-8" />
            </div>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-900 mb-6">
            Our Services
          </h1>
          
          <p className="text-xl text-neutral-700 max-w-3xl mx-auto mb-8">
            Comprehensive geotechnical and material testing services following international 
            standards including ASTM, AASHTO, and BS for construction projects across Ethiopia.
          </p>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex justify-center mt-12"
          >
            <ArrowDown className="w-6 h-6 text-primary-500" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}