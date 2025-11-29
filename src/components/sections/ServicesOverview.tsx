// components/sections/ServicesOverview.tsx
'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { 
  TestTube2, 
  Building2, 
  Mountain, 
  Trees, 
  FileText, 
  ArrowRight 
} from 'lucide-react';

const services = [
  {
    icon: TestTube2,
    title: 'Soil Investigation',
    description: 'Comprehensive soil classification, compaction, permeability, and shear strength testing.',
    href: '/services/soil-investigation'
  },
  {
    icon: Building2,
    title: 'Concrete & Asphalt Testing',
    description: 'Strength testing, quality assessment, and compliance verification for construction materials.',
    href: '/services/concrete-testing'
  },
  {
    icon: Mountain,
    title: 'Geotechnical Investigation',
    description: 'Detailed site investigations for foundations, slopes, and earthworks.',
    href: '/services/geotechnical-investigation'
  },
  {
    icon: Trees,
    title: 'Quarry & Field Testing',
    description: 'On-site material assessment, plate load testing, and in-situ density measurements.',
    href: '/services/quarry-testing'
  },
  {
    icon: TestTube2,
    title: 'Environmental Testing',
    description: 'Contaminant analysis and soil/water quality assessment for environmental compliance.',
    href: '/services/environmental-testing'
  },
  {
    icon: FileText,
    title: 'Consulting & Reporting',
    description: 'Expert analysis, interpretation, and comprehensive reporting services.',
    href: '/services/consulting'
  }
];

export default function ServicesOverview() {
  return (
    <section id="services" className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-primary-900 mb-4">
            Our Specialized Services
          </h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
            Comprehensive geotechnical and material testing services tailored to meet 
            the highest industry standards and project requirements.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="card p-6 group hover:border-primary-300 transition-all duration-300"
            >
              <div className="flex items-start space-x-4">
                <div className="bg-primary-100 text-primary-600 p-3 rounded-lg group-hover:bg-accent-100 group-hover:text-accent-600 transition-colors">
                  <service.icon className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-primary-900 mb-2">
                    {service.title}
                  </h3>
                  <p className="text-neutral-600 mb-4">
                    {service.description}
                  </p>
                  <Link
                    href={service.href}
                    className="inline-flex items-center text-primary-600 hover:text-accent-600 font-medium group/link"
                  >
                    Learn More
                    <ArrowRight className="w-4 h-4 ml-1 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link href="/services" className="btn-primary">
            View All Services
          </Link>
        </motion.div>
      </div>
    </section>
  );
}