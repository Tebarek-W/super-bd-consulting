// components/sections/about/OrganizationalStructure.tsx
'use client';

import { motion } from 'framer-motion';
import { Users, UserCheck, Settings, FileText } from 'lucide-react';

const departments = [
  {
    icon: UserCheck,
    title: 'Leadership & Management',
    description: 'Strategic direction and overall project oversight',
    roles: [
      'Chief Executive Officer',
      'Project Directors',
      'Quality Assurance Manager',
      'Administrative Staff'
    ]
  },
  {
    icon: Settings,
    title: 'Technical Operations',
    description: 'Field investigations and on-site testing services',
    roles: [
      'Senior Geotechnical Engineers',
      'Field Technicians',
      'Site Investigators',
      'Equipment Operators'
    ]
  },
  {
    icon: Users,
    title: 'Laboratory Division',
    description: 'Material testing and analysis in controlled laboratory environment',
    roles: [
      'Laboratory Manager',
      'Materials Engineers',
      'Lab Technicians',
      'Quality Control Specialists'
    ]
  },
  {
    icon: FileText,
    title: 'Consulting & Reporting',
    description: 'Data analysis, interpretation, and client reporting',
    roles: [
      'Senior Consultants',
      'Data Analysts',
      'Report Writers',
      'Client Relations'
    ]
  }
];

const teamStats = [
  { number: '15+', label: 'Professional Engineers' },
  { number: '25+', label: 'Technical Staff' },
  { number: '5+', label: 'PhD & MSc Holders' },
  { number: '100%', label: 'Certified Technicians' }
];

export default function OrganizationalStructure() {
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
            Organizational Structure
          </h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
            A well-structured team of professionals working together to deliver 
            exceptional geotechnical and material testing services.
          </p>
        </motion.div>

        {/* Team Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {teamStats.map((stat, index) => (
            <div
              key={stat.label}
              className="text-center p-6 bg-primary-50 rounded-lg"
            >
              <div className="text-3xl font-bold text-accent-500 mb-2">
                {stat.number}
              </div>
              <div className="text-sm text-neutral-700 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Departments Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {departments.map((dept, index) => (
            <motion.div
              key={dept.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="card p-6 group hover:border-primary-300 transition-all duration-300"
            >
              <div className="flex items-start space-x-4 mb-4">
                <div className="bg-primary-100 text-primary-600 p-3 rounded-lg group-hover:bg-accent-100 group-hover:text-accent-600 transition-colors">
                  <dept.icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-primary-900 mb-2">
                    {dept.title}
                  </h3>
                  <p className="text-neutral-600">
                    {dept.description}
                  </p>
                </div>
              </div>

              <div className="border-t border-neutral-200 pt-4">
                <h4 className="font-semibold text-primary-800 mb-3">Key Roles:</h4>
                <ul className="space-y-2">
                  {dept.roles.map((role, idx) => (
                    <li key={idx} className="flex items-center space-x-2 text-sm text-neutral-700">
                      <div className="w-1.5 h-1.5 bg-accent-500 rounded-full flex-shrink-0"></div>
                      <span>{role}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Workflow */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 card p-8"
        >
          <h3 className="text-2xl font-bold text-primary-900 mb-6 text-center">
            Project Workflow Process
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[
              { step: '1', title: 'Consultation', desc: 'Client needs assessment' },
              { step: '2', title: 'Site Investigation', desc: 'Field testing & sampling' },
              { step: '3', title: 'Laboratory Analysis', desc: 'Material testing' },
              { step: '4', title: 'Reporting', desc: 'Detailed analysis & recommendations' }
            ].map((stage, index) => (
              <div
                key={stage.step}
                className="text-center p-4 bg-primary-50 rounded-lg relative"
              >
                <div className="bg-primary-500 text-white w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-3 text-sm font-bold">
                  {stage.step}
                </div>
                <h4 className="font-semibold text-primary-900 mb-1">{stage.title}</h4>
                <p className="text-xs text-neutral-600">{stage.desc}</p>
                
                {/* Connector line */}
                {index < 3 && (
                  <div className="hidden md:block absolute top-1/2 right-0 transform translate-x-1/2 -translate-y-1/2 w-4 h-0.5 bg-primary-300"></div>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}