// components/sections/laboratory/EquipmentShowcase.tsx
'use client';

import { motion } from 'framer-motion';

const equipment = [
  {
    name: 'Triaxial Compression Tester',
    category: 'Soil Testing',
    description: 'Advanced testing equipment for determining soil shear strength parameters under various confining pressures.',
    features: ['Automated data acquisition', 'Multiple test configurations', 'High precision measurements']
  },
  {
    name: 'Universal Testing Machine',
    category: 'Concrete Testing',
    description: 'Computer-controlled system for compressive and tensile strength testing of concrete and other construction materials.',
    features: ['1000kN capacity', 'Digital control system', 'Real-time data logging']
  },
  {
    name: 'Core Drilling Equipment',
    category: 'Field Testing',
    description: 'Portable and stationary core drilling machines for obtaining undisturbed samples from concrete and asphalt.',
    features: ['Diamond-tipped bits', 'Various diameter options', 'Precision depth control']
  },
  {
    name: 'Atomic Absorption Spectrometer',
    category: 'Environmental Testing',
    description: 'Advanced analytical instrument for precise measurement of metal contaminants in soil and water samples.',
    features: ['Multi-element analysis', 'Low detection limits', 'Automated sample processing']
  },
  {
    name: 'Field Density Tester',
    category: 'Field Testing',
    description: 'Nuclear density gauge for rapid in-situ measurement of soil density and moisture content.',
    features: ['Non-destructive testing', 'Instant results', 'Calibrated for local conditions']
  },
  {
    name: 'Asphalt Mix Design Equipment',
    category: 'Asphalt Testing',
    description: 'Complete suite of equipment for asphalt mix design, performance testing, and quality control.',
    features: ['Gyratory compactor', 'Marshall stability tester', 'Performance grading system']
  }
];

export default function EquipmentShowcase() {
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
            State-of-the-Art Equipment
          </h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
            Our laboratory is equipped with modern testing instruments to ensure accurate 
            and reliable results for all your project requirements.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {equipment.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="card p-6 group hover:border-primary-300 transition-all duration-300"
            >
              <div className="mb-4">
                <span className="inline-block bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm font-medium mb-2">
                  {item.category}
                </span>
                <h3 className="text-xl font-semibold text-primary-900 mb-3">
                  {item.name}
                </h3>
                <p className="text-neutral-600 mb-4">
                  {item.description}
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="font-semibold text-primary-800 text-sm">Key Features:</h4>
                <ul className="space-y-1">
                  {item.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start space-x-2 text-sm text-neutral-700">
                      <div className="w-1.5 h-1.5 bg-accent-500 rounded-full mt-1.5 flex-shrink-0"></div>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}