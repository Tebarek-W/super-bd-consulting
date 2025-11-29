// components/sections/IndustriesServed.tsx
'use client';

import { motion } from 'framer-motion';
import { Building, Route, GitBranch, Plane, Droplets, Factory, Home, Trees } from 'lucide-react';

const industries = [
  {
    icon: Building,
    title: 'Construction & Building',
    description: 'Multi-story buildings, commercial complexes, and residential structures',
    projects: '650+ Buildings',
    services: ['Foundation Design', 'Concrete Testing', 'Soil Investigation']
  },
  {
    icon: Route,
    title: 'Road & Transportation',
    description: 'Highways, urban roads, and transportation infrastructure projects',
    projects: '50+ Road Projects',
    services: ['Pavement Design', 'Material Quality Control', 'Subgrade Analysis']
  },
  {
    icon: GitBranch,
    title: 'Bridges & Infrastructure',
    description: 'Bridge construction, river crossings, and structural engineering',
    projects: '15+ Bridge Projects',
    services: ['Foundation Investigation', 'Structural Integrity', 'Material Testing']
  },
  {
    icon: Plane,
    title: 'Aviation & Airports',
    description: 'Airfield expansion, runway construction, and terminal buildings',
    projects: '5+ Airport Projects',
    services: ['Pavement Design', 'Soil Stabilization', 'Construction Materials']
  },
  {
    icon: Droplets ,
    title: 'Water Resources & Irrigation',
    description: 'Dams, irrigation schemes, and water supply infrastructure',
    projects: '20+ Water Projects',
    services: ['Dam Investigation', 'Soil Permeability', 'Environmental Testing']
  },
  {
    icon: Factory,
    title: 'Industrial & Mining',
    description: 'Industrial plants, mining operations, and heavy infrastructure',
    projects: 'Various Industrial Projects',
    services: ['Site Investigation', 'Material Analysis', 'Quality Assurance']
  },
  {
    icon: Home,
    title: 'Residential & Commercial',
    description: 'Housing developments, apartments, and commercial buildings',
    projects: 'Numerous Projects',
    services: ['Geotechnical Reports', 'Foundation Design', 'Construction Monitoring']
  },
  {
    icon: Trees,
    title: 'Environmental Projects',
    description: 'Environmental impact assessments and sustainable development',
    projects: 'Environmental Studies',
    services: ['Contaminant Analysis', 'Soil Quality', 'Environmental Compliance']
  }
];

export default function IndustriesServed() {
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
            Industries We Serve
          </h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
            With over 13 years of experience, we have provided geotechnical and 
            material testing services across various sectors in Ethiopia's 
            construction and infrastructure industry.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {industries.map((industry, index) => (
            <motion.div
              key={industry.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="card p-6 text-center group hover:border-primary-300 hover:shadow-xl transition-all duration-300"
            >
              <div className="bg-primary-100 text-primary-600 p-4 rounded-2xl inline-block mb-4 group-hover:bg-accent-100 group-hover:text-accent-600 transition-colors">
                <industry.icon className="w-8 h-8" />
              </div>
              
              <h3 className="text-lg font-semibold text-primary-900 mb-2">
                {industry.title}
              </h3>
              
              <p className="text-neutral-600 text-sm mb-4 leading-relaxed">
                {industry.description}
              </p>

              <div className="mb-4">
                <div className="text-accent-500 font-bold text-lg mb-1">
                  {industry.projects}
                </div>
                <div className="text-xs text-neutral-500">Projects Completed</div>
              </div>

              <div className="border-t border-neutral-200 pt-4">
                <h4 className="text-sm font-semibold text-primary-800 mb-2">Key Services:</h4>
                <ul className="space-y-1 text-xs text-neutral-700">
                  {industry.services.map((service, idx) => (
                    <li key={idx} className="flex items-center space-x-1">
                      <div className="w-1.5 h-1.5 bg-accent-500 rounded-full flex-shrink-0"></div>
                      <span>{service}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Industry Experience Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="bg-white rounded-2xl shadow-lg p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-primary-900 mb-6">
              Comprehensive Industry Experience
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { number: '13+', label: 'Years Experience' },
                { number: '650+', label: 'Building Projects' },
                { number: '50+', label: 'Road Projects' },
                { number: '20+', label: 'Dam & Irrigation' }
              ].map((stat, index) => (
                <div key={stat.label} className="text-center">
                  <div className="text-3xl font-bold text-accent-500 mb-2">
                    {stat.number}
                  </div>
                  <div className="text-sm text-neutral-600 font-medium">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}