// components/sections/services/ServiceProcess.tsx
'use client';

import { motion } from 'framer-motion';
import { MessageCircle, Search, TestTube, FileText, CheckCircle } from 'lucide-react';

const processSteps = [
  {
    icon: MessageCircle,
    step: '01',
    title: 'Initial Consultation',
    description: 'We discuss your project requirements, scope, and specific testing needs.',
    duration: '1-2 Days',
    deliverables: ['Project Understanding', 'Scope Definition', 'Proposal']
  },
  {
    icon: Search,
    step: '02',
    title: 'Site Investigation',
    description: 'Our team conducts field investigations and collects samples for analysis.',
    duration: '3-7 Days',
    deliverables: ['Field Reports', 'Sample Collection', 'Preliminary Data']
  },
  {
    icon: TestTube,
    step: '03',
    title: 'Laboratory Testing',
    description: 'Comprehensive testing and analysis in our accredited laboratory.',
    duration: '5-10 Days',
    deliverables: ['Test Results', 'Quality Reports', 'Analysis Data']
  },
  {
    icon: FileText,
    step: '04',
    title: 'Reporting & Recommendations',
    description: 'Detailed reporting with expert recommendations and compliance verification.',
    duration: '2-3 Days',
    deliverables: ['Final Report', 'Recommendations', 'Compliance Certificate']
  }
];

export default function ServiceProcess() {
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
            Our Service Process
          </h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
            A systematic approach to ensure accurate results, timely delivery, and 
            complete satisfaction for every project we undertake.
          </p>
        </motion.div>

        {/* Process Steps */}
        <div className="relative">
          {/* Connecting Line */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-primary-200 transform -translate-x-1/2"></div>

          <div className="space-y-12 lg:space-y-0">
            {processSteps.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`relative flex flex-col lg:flex-row items-center ${
                  index % 2 === 0 ? 'lg:flex-row-reverse' : ''
                } gap-8`}
              >
                {/* Content */}
                <div className={`flex-1 ${index % 2 === 0 ? 'lg:text-right' : ''}`}>
                  <div className="card p-6 group hover:border-primary-300 transition-all duration-300">
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="bg-primary-100 text-primary-600 p-3 rounded-lg group-hover:bg-accent-100 group-hover:text-accent-600 transition-colors">
                        <step.icon className="w-6 h-6" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <span className="text-sm font-medium text-accent-600 bg-accent-100 px-3 py-1 rounded-full">
                            Step {step.step}
                          </span>
                          <span className="text-sm text-neutral-500">{step.duration}</span>
                        </div>
                        <h3 className="text-xl font-semibold text-primary-900 mb-2">
                          {step.title}
                        </h3>
                        <p className="text-neutral-600 mb-4">
                          {step.description}
                        </p>
                        
                        {/* Deliverables */}
                        <div>
                          <h4 className="text-sm font-semibold text-primary-800 mb-2">Deliverables:</h4>
                          <ul className="space-y-1">
                            {step.deliverables.map((item, idx) => (
                              <li key={idx} className="flex items-center space-x-2 text-sm text-neutral-700">
                                <CheckCircle className="w-4 h-4 text-accent-500" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Step Number Indicator */}
                <div className="flex-shrink-0 relative">
                  <div className="w-16 h-16 bg-primary-500 text-white rounded-full flex items-center justify-center text-lg font-bold relative z-10">
                    {step.step}
                  </div>
                </div>

                {/* Spacer for alternating layout */}
                <div className="flex-1 lg:block hidden"></div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Process Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="bg-white rounded-2xl shadow-lg p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-primary-900 mb-4">
              Why Choose Our Process?
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  title: 'Quality Assured',
                  description: 'ISO 9001 certified processes ensure consistent quality'
                },
                {
                  title: 'Time Efficient',
                  description: 'Streamlined workflow for timely project completion'
                },
                {
                  title: 'Expert Analysis',
                  description: 'Experienced professionals providing accurate insights'
                }
              ].map((feature, index) => (
                <div key={feature.title} className="text-center">
                  <div className="bg-primary-100 text-primary-600 p-3 rounded-lg inline-block mb-3">
                    <CheckCircle className="w-6 h-6" />
                  </div>
                  <h4 className="font-semibold text-primary-900 mb-2">{feature.title}</h4>
                  <p className="text-sm text-neutral-600">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}