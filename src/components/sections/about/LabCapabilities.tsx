
'use client';

import { motion } from 'framer-motion';
import { CheckCircle, Award, Clock, Users } from 'lucide-react';

const capabilities = [
  {
    icon: Award,
    title: 'Accredited Laboratory',
    description: 'Our facility follows international standards including ASTM, AASHTO, and BS',
    features: ['ISO 9001 Certified', 'ERA Accredited', 'ASTM Compliant']
  },
  {
    icon: Clock,
    title: 'Quick Turnaround',
    description: 'Efficient processes ensuring timely reporting for project schedules',
    features: ['24-48 hour standard reporting', 'Express service available', 'Online result access']
  },
  {
    icon: Users,
    title: 'Expert Team',
    description: 'Licensed engineers and certified technicians with extensive expertise',
    features: ['13+ years average experience', 'Continuous training', 'Multi-disciplinary expertise']
  },
  {
    icon: CheckCircle,
    title: 'Quality Assurance',
    description: 'Rigorous quality control procedures for accurate and reliable results',
    features: ['Multi-level verification', 'Calibrated equipment', 'Documented procedures']
  }
];

export default function LabCapabilities() {
  return (
    <section className="section-padding bg-primary-50">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-primary-900 mb-4">
            Laboratory Capabilities
          </h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
            State-of-the-art testing facilities equipped with advanced instruments 
            and staffed by experienced professionals.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {capabilities.map((capability, index) => (
            <motion.div
              key={capability.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="card p-6"
            >
              <div className="flex items-start space-x-4">
                <div className="bg-primary-100 text-primary-600 p-3 rounded-lg">
                  <capability.icon className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-primary-900 mb-2">
                    {capability.title}
                  </h3>
                  <p className="text-neutral-600 mb-4">
                    {capability.description}
                  </p>
                  <ul className="space-y-2">
                    {capability.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center space-x-2 text-sm text-neutral-700">
                        <CheckCircle className="w-4 h-4 text-accent-500" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
