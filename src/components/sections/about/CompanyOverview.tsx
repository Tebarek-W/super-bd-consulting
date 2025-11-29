// components/sections/about/CompanyOverview.tsx
'use client';

import { motion } from 'framer-motion';
import { MapPin, Calendar, Users } from 'lucide-react';

export default function CompanyOverview() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h1 className="text-4xl md:text-5xl font-bold text-primary-900 mb-6">
              About Super-BD Consulting Engineering
            </h1>
            <p className="text-lg text-neutral-700 mb-8 leading-relaxed">
              Super-BD Consulting Engineering is a leading geotechnical and material testing 
              laboratory committed to providing precise, reliable, and timely testing services 
              for the construction, infrastructure, and engineering sectors in Ethiopia.
            </p>
            
            <div className="space-y-4 mb-8">
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-accent-500" />
                <span className="text-neutral-700"><strong>Location:</strong> Hawassa, Ethiopia</span>
              </div>
              <div className="flex items-center space-x-3">
                <Calendar className="w-5 h-5 text-accent-500" />
                <span className="text-neutral-700"><strong>Established:</strong> 13+ Years in Operation</span>
              </div>
              <div className="flex items-center space-x-3">
                <Users className="w-5 h-5 text-accent-500" />
                <span className="text-neutral-700"><strong>Team:</strong> Licensed Engineers & Certified Technicians</span>
              </div>
            </div>

            <div className="prose prose-lg text-neutral-700">
              <p>
                We specialize in soil, rock, aggregate, asphalt, and concrete testing to ensure 
                compliance with industry standards and project requirements. Our state-of-the-art 
                laboratory facilities and experienced team enable us to deliver accurate results 
                that build the foundation for safe and successful construction projects.
              </p>
            </div>
          </motion.div>

          {/* Visual */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="bg-gradient-to-br from-primary-500 to-accent-500 rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-6">Our Expertise</h3>
              
              <div className="space-y-4">
                {[
                  'Soil Classification & Compaction Testing',
                  'Concrete Strength & Durability Analysis',
                  'Asphalt Quality & Performance Testing',
                  'Aggregate Gradation & Properties',
                  'Geotechnical Site Investigations',
                  'Environmental Contaminant Analysis'
                ].map((expertise, index) => (
                  <motion.div
                    key={expertise}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-center space-x-3"
                  >
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                    <span>{expertise}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Accreditation Badges */}
            <div className="flex justify-center space-x-4 mt-8">
              {['ISO 9001', 'ERA', 'ASTM', 'AASHTO'].map((badge) => (
                <div
                  key={badge}
                  className="bg-white border border-neutral-200 px-4 py-2 rounded-lg shadow-sm"
                >
                  <span className="text-sm font-medium text-neutral-700">{badge}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}