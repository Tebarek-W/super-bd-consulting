// components/sections/Certifications.tsx
'use client';

import { motion } from 'framer-motion';
import { Award, Shield, CheckCircle, FileCheck } from 'lucide-react';

const certifications = [
  {
    icon: Award,
    title: 'ISO 9001:2015 Certified',
    description: 'International Quality Management System Certification',
    validity: 'Valid through 2025',
    scope: 'Geotechnical Investigation & Material Testing Services'
  },
  {
    icon: Shield,
    title: 'ERA Accredited',
    description: 'Ethiopian Roads Authority Accreditation',
    validity: 'Current',
    scope: 'Road Construction Material Quality Control'
  },
  {
    icon: FileCheck,
    title: 'ASTM Compliant',
    description: 'American Society for Testing and Materials Standards',
    validity: 'Ongoing Compliance',
    scope: 'Laboratory Testing Procedures'
  },
  {
    icon: CheckCircle,
    title: 'Professional Engineer',
    description: 'National Metrology Institute of Ethiopia',
    validity: 'Registered 2020',
    scope: 'Engineering Practice License'
  }
];

const accreditationBodies = [
  'International Organization for Standardization',
  'Ethiopian Roads Authority',
  'American Society for Testing and Materials',
  'National Metrology Institute of Ethiopia',
  'Ethiopian Association of Civil Engineers'
];

export default function Certifications() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-primary-900 mb-4">
            Accreditations & Certifications
          </h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
            Our commitment to quality is demonstrated through international 
            certifications and local accreditations that ensure the highest 
            standards in all our testing procedures.
          </p>
        </motion.div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="card p-6 text-center group hover:border-primary-300 transition-all duration-300"
            >
              <div className="bg-primary-100 text-primary-600 p-4 rounded-2xl inline-block mb-4 group-hover:bg-accent-100 group-hover:text-accent-600 transition-colors">
                <cert.icon className="w-8 h-8" />
              </div>
              
              <h3 className="text-lg font-semibold text-primary-900 mb-2">
                {cert.title}
              </h3>
              
              <p className="text-neutral-600 text-sm mb-4">
                {cert.description}
              </p>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-neutral-500">Validity:</span>
                  <span className="text-primary-700 font-medium">{cert.validity}</span>
                </div>
                <div className="text-left">
                  <span className="text-neutral-500">Scope:</span>
                  <p className="text-primary-700 font-medium mt-1">{cert.scope}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Accreditation Bodies */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="card p-8"
        >
          <h3 className="text-2xl font-bold text-primary-900 mb-6 text-center">
            Recognized by Leading Bodies
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {accreditationBodies.map((body, index) => (
              <motion.div
                key={body}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-center space-x-3 p-4 bg-primary-50 rounded-lg"
              >
                <CheckCircle className="w-5 h-5 text-accent-500 flex-shrink-0" />
                <span className="text-primary-900 font-medium">{body}</span>
              </motion.div>
            ))}
          </div>

          {/* Quality Commitment */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="mt-8 pt-6 border-t border-neutral-200 text-center"
          >
            <h4 className="text-lg font-semibold text-primary-900 mb-3">
              Our Quality Commitment
            </h4>
            <p className="text-neutral-600 max-w-2xl mx-auto">
              We maintain rigorous quality control procedures, regular equipment calibration, 
              and continuous staff training to ensure all testing meets or exceeds 
              international standards and client expectations.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}