// components/sections/team/TeamHero.tsx
'use client';

import { motion } from 'framer-motion';
import { Users, Award, GraduationCap, Briefcase, ArrowDown } from 'lucide-react';

export default function TeamHero() {
  const teamStats = [
    { icon: Users, number: '40+', label: 'Team Members' },
    { icon: Award, number: '15+', label: 'Professional Engineers' },
    { icon: GraduationCap, number: '5+', label: 'PhD & MSc Holders' },
    { icon: Briefcase, number: '13+', label: 'Years Experience' }
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 to-primary-100 overflow-hidden pt-20">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-accent-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/3 right-1/3 w-40 h-40 bg-primary-500 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 w-24 h-24 bg-accent-500 rounded-full blur-3xl"></div>
      </div>

      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="flex items-center justify-center lg:justify-start space-x-3 mb-6"
            >
              <div className="bg-primary-500 text-white p-3 rounded-2xl">
                <Users className="w-8 h-8" />
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-900">
                Meet Our Team
              </h1>
            </motion.div>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-xl text-neutral-700 mb-8 max-w-2xl"
            >
              A dedicated team of licensed engineers, certified technicians, and 
              experienced professionals committed to delivering exceptional geotechnical 
              and material testing services.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12"
            >
              <button className="btn-primary group">
                Meet Our Experts
                <ArrowDown className="w-4 h-4 ml-2 group-hover:translate-y-1 transition-transform" />
              </button>
              <button className="btn-secondary">
                Join Our Team
              </button>
            </motion.div>

            {/* Team Statistics */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="grid grid-cols-2 gap-6"
            >
              {teamStats.map((stat, index) => (
                <div key={stat.label} className="text-center lg:text-left">
                  <div className="flex items-center justify-center lg:justify-start space-x-3 mb-2">
                    <stat.icon className="w-6 h-6 text-accent-500" />
                    <div className="text-2xl font-bold text-primary-600">{stat.number}</div>
                  </div>
                  <div className="text-sm text-neutral-600">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Team Visual */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="bg-white rounded-2xl shadow-2xl p-8 transform rotate-1">
              {/* Team Roles Grid */}
              <div className="grid grid-cols-2 gap-6 mb-8">
                {[
                  { role: 'Geotechnical Engineers', count: '12', color: 'bg-blue-100 text-blue-600' },
                  { role: 'Materials Engineers', count: '8', color: 'bg-green-100 text-green-600' },
                  { role: 'Lab Technicians', count: '15', color: 'bg-purple-100 text-purple-600' },
                  { role: 'Field Experts', count: '5', color: 'bg-orange-100 text-orange-600' }
                ].map((team, index) => (
                  <motion.div
                    key={team.role}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className={`${team.color} p-4 rounded-xl text-center`}
                  >
                    <div className="text-lg font-bold mb-1">{team.count}</div>
                    <div className="text-xs font-medium">{team.role}</div>
                  </motion.div>
                ))}
              </div>

              {/* Certifications */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 }}
                className="text-center"
              >
                <h4 className="text-sm font-semibold text-primary-900 mb-3">Professional Certifications</h4>
                <div className="flex justify-center space-x-3 flex-wrap gap-2">
                  {['PPME', 'ERA', 'NMIE', 'EACE'].map((cert) => (
                    <div
                      key={cert}
                      className="bg-primary-500 text-white px-3 py-1 rounded-full text-xs font-medium"
                    >
                      {cert}
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Floating Elements */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute -top-4 -left-4 bg-accent-500 text-white p-3 rounded-lg shadow-lg"
            >
              <Award className="w-6 h-6" />
            </motion.div>
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 2, repeat: Infinity, delay: 1 }}
              className="absolute -bottom-4 -right-4 bg-primary-500 text-white p-3 rounded-lg shadow-lg"
            >
              <GraduationCap className="w-6 h-6" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}