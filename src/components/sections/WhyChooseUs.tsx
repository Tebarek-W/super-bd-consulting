// components/sections/WhyChooseUs.tsx
'use client';

import { motion } from 'framer-motion';
import { Award, Clock, Users, Shield } from 'lucide-react';

const features = [
  {
    icon: Award,
    title: 'ISO 9001 Certified',
    description: 'Internationally recognized quality management system ensuring consistent service excellence.'
  },
  {
    icon: Clock,
    title: 'Fast Turnaround',
    description: 'Timely reporting and efficient processes to keep your projects on schedule and within budget.'
  },
  {
    icon: Users,
    title: 'Expert Team',
    description: 'Licensed geotechnical engineers and certified technicians with extensive industry experience.'
  },
  {
    icon: Shield,
    title: 'ASTM Compliant',
    description: 'All testing procedures follow international standards including ASTM, AASHTO, and BS.'
  }
];

export default function WhyChooseUs() {
  return (
    <section className="section-padding bg-primary-50">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-primary-900 mb-6">
              Why Choose Super-BD Consulting?
            </h2>
            <p className="text-lg text-neutral-700 mb-8">
              With over 13 years of industry experience and state-of-the-art laboratory facilities, 
              we deliver unmatched precision and reliability in every project.
            </p>
            
            <div className="space-y-6">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start space-x-4"
                >
                  <div className="bg-white p-3 rounded-lg shadow-sm">
                    <feature.icon className="w-6 h-6 text-accent-500" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-primary-900 mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-neutral-600">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              ))}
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
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <div className="aspect-video bg-gradient-to-br from-primary-100 to-accent-100 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl font-bold text-primary-600 mb-2">13+</div>
                  <div className="text-lg text-neutral-700">Years of Excellence</div>
                </div>
              </div>
              
              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-6 mt-8">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary-600">650+</div>
                  <div className="text-sm text-neutral-600">Buildings Tested</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary-600">50+</div>
                  <div className="text-sm text-neutral-600">Road Projects</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary-600">100%</div>
                  <div className="text-sm text-neutral-600">Accuracy</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary-600">24/7</div>
                  <div className="text-sm text-neutral-600">Support</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}