// components/sections/projects/ProjectsHero.tsx
'use client';

import { motion } from 'framer-motion';
import { Building, Route, GitBranch, Droplets, Plane, ArrowDown } from 'lucide-react';

export default function ProjectsHero() {
  const projectStats = [
    { icon: Building, number: '650+', label: 'Building Projects' },
    { icon: Route, number: '50+', label: 'Road Projects' },
    { icon: GitBranch, number: '15+', label: 'Bridge Projects' },
    { icon: Droplets, number: '20+', label: 'Dam Projects' },
    { icon: Plane, number: '5+', label: 'Airport Projects' }
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 to-primary-100 overflow-hidden pt-20">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-20 h-20 bg-accent-500 rounded-full blur-xl"></div>
        <div className="absolute top-40 right-20 w-32 h-32 bg-primary-500 rounded-full blur-xl"></div>
        <div className="absolute bottom-20 left-1/4 w-24 h-24 bg-accent-500 rounded-full blur-xl"></div>
      </div>

      <div className="container-custom relative z-10">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-900 mb-6">
              Our Project Portfolio
            </h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-xl text-neutral-700 mb-12 max-w-4xl mx-auto"
            >
              With over 13 years of excellence, we have successfully completed numerous 
              projects across Ethiopia, delivering precise geotechnical and material 
              testing services for various construction sectors.
            </motion.p>

            {/* Project Statistics */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="grid grid-cols-2 lg:grid-cols-5 gap-8 max-w-6xl mx-auto mb-12"
            >
              {projectStats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  className="text-center"
                >
                  <div className="bg-white p-4 rounded-2xl shadow-lg mb-3 inline-block">
                    <stat.icon className="w-8 h-8 text-primary-600" />
                  </div>
                  <div className="text-2xl font-bold text-primary-600 mb-1">
                    {stat.number}
                  </div>
                  <div className="text-sm text-neutral-600 font-medium">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Regions Served */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="bg-white rounded-2xl shadow-lg p-8 max-w-4xl mx-auto"
            >
              <h3 className="text-xl font-semibold text-primary-900 mb-4">
                Projects Across Ethiopia
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                {['Sidama Region', 'Hawassa', 'Jigjiga', 'Shashemene', 'Dilla', 'Aleta Wendo', 'Chuko', 'Multiple Cities'].map((region, index) => (
                  <motion.div
                    key={region}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1 + index * 0.1 }}
                    className="flex items-center space-x-2"
                  >
                    <div className="w-2 h-2 bg-accent-500 rounded-full"></div>
                    <span className="text-neutral-700">{region}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Scroll Indicator */}
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="flex justify-center mt-12"
            >
              <ArrowDown className="w-6 h-6 text-primary-500" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}