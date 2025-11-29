// components/sections/projects/ProjectsByCategory.tsx
'use client';

import { motion } from 'framer-motion';
import { Building, Route, GitBranch, Plane, Droplets, Factory } from 'lucide-react';

const categories = [
  {
    icon: Building,
    title: 'Building Projects',
    count: '650+',
    description: 'Multi-story buildings, government offices, hotels, and apartments',
    projects: [
      'G+0 to B+G+18 structures',
      'Government office buildings',
      'Hotel and apartment complexes',
      'Light and heavy construction'
    ]
  },
  {
    icon: Route,
    title: 'Road & Infrastructure',
    count: '50+',
    description: 'Highways, urban roads, and transportation infrastructure',
    projects: [
      'Jigjiga Bypass Road Project',
      'Hawassa Internal Road Project',
      'Shashemene Asphalt Road Construction',
      'Urban road networks'
    ]
  },
  {
    icon: GitBranch,
    title: 'Bridges',
    count: '15+',
    description: 'Bridge construction and geotechnical investigations',
    projects: [
      'Awade River Bridge (20m Span)',
      'River crossing structures',
      'Bridge foundation investigations',
      'Structural integrity testing'
    ]
  },
  {
    icon: Plane,
    title: 'Airport Projects',
    count: '5+',
    description: 'Airfield expansion and terminal construction',
    projects: [
      'Hawassa Airport Airfield Expansion',
      'VIP Terminal Construction',
      'Runway and taxiway investigations',
      'Pavement design and testing'
    ]
  },
  {
    icon: Droplets,
    title: 'Dams & Irrigation',
    count: '20+',
    description: 'Water resource and irrigation infrastructure',
    projects: [
      'Gidabo Irrigation Scheme',
      'Chiro Dam Project',
      'Medium Scale Irrigation',
      'Reservoir construction'
    ]
  },
  {
    icon: Factory,
    title: 'Water Supply',
    count: '25+',
    description: 'Water supply systems and treatment plants',
    projects: [
      'Rural Water Supply Projects',
      'Water treatment plants',
      'Pipeline construction',
      'Storage reservoir testing'
    ]
  }
];

export default function ProjectsByCategory() {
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
            Projects by Category
          </h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
            With over 13 years of experience, we've successfully completed numerous projects 
            across various sectors in Ethiopia.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="card p-6 text-center group hover:border-primary-300 transition-all duration-300"
            >
              <div className="bg-primary-100 text-primary-600 p-4 rounded-2xl inline-block group-hover:bg-accent-100 group-hover:text-accent-600 transition-colors mb-4">
                <category.icon className="w-8 h-8" />
              </div>
              
              <h3 className="text-xl font-semibold text-primary-900 mb-2">
                {category.title}
              </h3>
              
              <div className="text-3xl font-bold text-accent-500 mb-2">
                {category.count}
              </div>
              
              <p className="text-neutral-600 mb-4">
                {category.description}
              </p>

              <div className="text-left">
                <h4 className="font-semibold text-primary-800 mb-2">Notable Projects:</h4>
                <ul className="space-y-1 text-sm text-neutral-700">
                  {category.projects.map((project, idx) => (
                    <li key={idx} className="flex items-start space-x-2">
                      <div className="w-1.5 h-1.5 bg-accent-500 rounded-full mt-1.5 flex-shrink-0"></div>
                      <span>{project}</span>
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