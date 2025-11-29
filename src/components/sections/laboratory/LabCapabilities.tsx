// components/sections/laboratory/LabCapabilities.tsx
'use client';

import { motion } from 'framer-motion';
import { Microscope, TestTube, Beaker, Gauge, Shield, Clock } from 'lucide-react';

const capabilities = [
  {
    icon: TestTube,
    title: 'Soil Testing',
    description: 'Comprehensive soil analysis and classification',
    tests: [
      'Soil Classification (USCS)',
      'Compaction Testing',
      'Permeability Tests',
      'Shear Strength Analysis',
      'Consolidation Testing'
    ],
    standards: ['ASTM D698', 'ASTM D1557', 'ASTM D3080']
  },
  {
    icon: Beaker,
    title: 'Concrete & Cement',
    description: 'Quality control and performance testing',
    tests: [
      'Compressive Strength',
      'Slump Test',
      'Density & Absorption',
      'Chemical Analysis',
      'Durability Testing'
    ],
    standards: ['ASTM C39', 'ASTM C143', 'ASTM C642']
  },
  {
    icon: Gauge,
    title: 'Asphalt & Bitumen',
    description: 'Pavement material testing and quality assurance',
    tests: [
      'Marshall Stability',
      'Asphalt Content',
      'Gradation Analysis',
      'Penetration Test',
      'Softening Point'
    ],
    standards: ['ASTM D6926', 'ASTM D6927', 'ASTM D5']
  },
  {
    icon: Microscope,
    title: 'Aggregate Testing',
    description: 'Construction aggregate quality assessment',
    tests: [
      'Gradation Analysis',
      'Specific Gravity',
      'Los Angeles Abrasion',
      'Flakiness Index',
      'Soundness Test'
    ],
    standards: ['ASTM C136', 'ASTM C127', 'ASTM C131']
  },
  {
    icon: Shield,
    title: 'Environmental Testing',
    description: 'Soil and water quality assessment',
    tests: [
      'pH Measurement',
      'Contaminant Analysis',
      'Heavy Metal Testing',
      'Organic Content',
      'Water Quality'
    ],
    standards: ['EPA Methods', 'ASTM D1293', 'ISO 5667']
  },
  {
    icon: Clock,
    title: 'Field Testing',
    description: 'On-site investigation and in-situ testing',
    tests: [
      'Plate Load Test',
      'Field Density',
      'CBR Testing',
      'Pile Integrity',
      'Seismic Refraction'
    ],
    standards: ['ASTM D1194', 'ASTM D1556', 'ASTM D4429']
  }
];

export default function LabCapabilities() {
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
            Laboratory Capabilities
          </h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
            Our state-of-the-art laboratory is equipped to perform a wide range of 
            geotechnical and material tests following international standards.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {capabilities.map((capability, index) => (
            <motion.div
              key={capability.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="card p-6 group hover:border-primary-300 transition-all duration-300"
            >
              <div className="flex items-start space-x-4 mb-4">
                <div className="bg-primary-100 text-primary-600 p-3 rounded-lg group-hover:bg-accent-100 group-hover:text-accent-600 transition-colors">
                  <capability.icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-primary-900 mb-2">
                    {capability.title}
                  </h3>
                  <p className="text-neutral-600">
                    {capability.description}
                  </p>
                </div>
              </div>

              {/* Tests */}
              <div className="mb-4">
                <h4 className="font-semibold text-primary-800 mb-2">Available Tests:</h4>
                <ul className="space-y-1">
                  {capability.tests.map((test, idx) => (
                    <li key={idx} className="flex items-start space-x-2 text-sm text-neutral-700">
                      <div className="w-1.5 h-1.5 bg-accent-500 rounded-full mt-1.5 flex-shrink-0"></div>
                      <span>{test}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Standards */}
              <div>
                <h4 className="font-semibold text-primary-800 mb-2">Standards Followed:</h4>
                <div className="flex flex-wrap gap-2">
                  {capability.standards.map((standard, idx) => (
                    <span
                      key={idx}
                      className="bg-primary-50 text-primary-700 px-2 py-1 rounded text-xs font-medium"
                    >
                      {standard}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Quality Assurance */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 card p-8"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold text-primary-900 mb-4">
                Quality Assurance & Accreditation
              </h3>
              <p className="text-neutral-600 mb-6 leading-relaxed">
                Our laboratory maintains rigorous quality control procedures with 
                regular equipment calibration, staff training, and adherence to 
                international standards to ensure accurate and reliable test results.
              </p>
              <div className="space-y-3">
                {[
                  'ISO 9001:2015 Certified Quality Management',
                  'Regular equipment calibration and maintenance',
                  'Trained and certified laboratory technicians',
                  'Multi-level quality verification process',
                  'Documented testing procedures and protocols'
                ].map((feature, idx) => (
                  <div key={idx} className="flex items-center space-x-3">
                    <Shield className="w-5 h-5 text-accent-500" />
                    <span className="text-neutral-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-primary-50 rounded-xl p-6 text-center">
              <h4 className="text-lg font-semibold text-primary-900 mb-4">Accreditations</h4>
              <div className="grid grid-cols-2 gap-4">
                {['ISO 9001', 'ASTM', 'AASHTO', 'BS', 'ERA', 'NMIE'].map((accreditation, idx) => (
                  <div
                    key={accreditation}
                    className="bg-white p-4 rounded-lg border border-neutral-200"
                  >
                    <div className="text-sm font-medium text-primary-900">{accreditation}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}