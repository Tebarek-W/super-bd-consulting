// components/sections/services/AllServices.tsx
'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { 
  TestTube2, 
  Building2, 
  Mountain, 
  Trees, 
  FileText,
  ArrowRight,
  CheckCircle
} from 'lucide-react';

const services = [
  {
    icon: TestTube2,
    title: 'Soil Investigation',
    description: 'Comprehensive soil testing and analysis for construction projects.',
    features: [
      'Soil classification and characterization',
      'Compaction and density testing',
      'Permeability and consolidation tests',
      'Triaxial shear strength testing',
      'California Bearing Ratio (CBR)'
    ],
    standards: ['ASTM D698', 'ASTM D1557', 'ASTM D3080'],
    href: '/services/soil-investigation'
  },
  {
    icon: Building2,
    title: 'Concrete & Asphalt Testing',
    description: 'Quality control and performance testing for construction materials.',
    features: [
      'Concrete compressive strength testing',
      'Asphalt mix design and quality control',
      'Aggregate gradation and properties',
      'Steel reinforcement testing',
      'Durability and permeability tests'
    ],
    standards: ['ASTM C39', 'ASTM C136', 'ASTM D6926'],
    href: '/services/concrete-testing'
  },
  {
    icon: Mountain,
    title: 'Geotechnical Investigation',
    description: 'Site investigations for foundations, slopes, and earthworks.',
    features: [
      'Borehole logging and sampling',
      'Foundation design parameters',
      'Slope stability analysis',
      'Settlement predictions',
      'Seismic refraction surveys'
    ],
    standards: ['ASTM D1586', 'ASTM D2487', 'BS 5930'],
    href: '/services/geotechnical-investigation'
  },
  {
    icon: Trees,
    title: 'Quarry & Field Testing',
    description: 'On-site material assessment and field testing services.',
    features: [
      'Plate load testing',
      'In-situ density testing',
      'Field CBR testing',
      'Quarry material assessment',
      'Pile integrity testing'
    ],
    standards: ['ASTM D1194', 'ASTM D1556', 'ASTM D4429'],
    href: '/services/quarry-testing'
  },
  {
    icon: TestTube2,
    title: 'Environmental Testing',
    description: 'Environmental compliance and contaminant analysis.',
    features: [
      'Soil contaminant analysis',
      'Water quality assessment',
      'Environmental impact studies',
      'Waste material characterization',
      'Remediation monitoring'
    ],
    standards: ['EPA methods', 'ASTM D1293', 'ISO 5667'],
    href: '/services/environmental-testing'
  },
  {
    icon: FileText,
    title: 'Consulting & Reporting',
    description: 'Expert analysis and comprehensive reporting services.',
    features: [
      'Geotechnical investigation reports',
      'Material suitability analysis',
      'Compliance reporting',
      'Technical advisory services',
      'Expert witness services'
    ],
    standards: ['ISO 9001', 'Project Specifications'],
    href: '/services/consulting'
  }
];

export default function AllServices() {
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
            Comprehensive Testing Services
          </h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
            From soil investigation to environmental testing, we provide end-to-end solutions 
            for all your geotechnical and material testing needs.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="card p-6 group hover:border-primary-300 hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-start space-x-4 mb-4">
                <div className="bg-primary-100 text-primary-600 p-3 rounded-lg group-hover:bg-accent-100 group-hover:text-accent-600 transition-colors">
                  <service.icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-primary-900 mb-2">
                    {service.title}
                  </h3>
                  <p className="text-neutral-600">
                    {service.description}
                  </p>
                </div>
              </div>

              {/* Features */}
              <div className="mb-4">
                <h4 className="font-semibold text-primary-800 mb-3">Key Features:</h4>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start space-x-2">
                      <CheckCircle className="w-4 h-4 text-accent-500 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-neutral-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Standards */}
              <div className="mb-6">
                <h4 className="font-semibold text-primary-800 mb-2">Standards:</h4>
                <div className="flex flex-wrap gap-2">
                  {service.standards.map((standard, idx) => (
                    <span
                      key={idx}
                      className="bg-primary-50 text-primary-700 px-2 py-1 rounded text-xs font-medium"
                    >
                      {standard}
                    </span>
                  ))}
                </div>
              </div>

              <Link
                href={service.href}
                className="inline-flex items-center text-primary-600 hover:text-accent-600 font-medium group/link"
              >
                Learn More
                <ArrowRight className="w-4 h-4 ml-1 group-hover/link:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}