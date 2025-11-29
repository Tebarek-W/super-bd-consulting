// components/sections/team/CEOProfile.tsx
'use client';

import { motion } from 'framer-motion';
import { 
  Award, 
  BookOpen, 
  Briefcase, 
  MapPin,
  CheckCircle,
  Mail,
  Phone
} from 'lucide-react';

const certifications = [
  'Practicing Professional Materials Engineer (PPME/4484)',
  'ERA Road Construction Material QC Certificate',
  'NMIE Professional Engineer Certification',
  'Ethiopian Association of Civil Engineers (EACE)'
];

const technicalSkills = [
  'Eagle Point 2011',
  'AutoCAD Civil Engineering',
  'PLAXIS 2007',
  'GEOSLOPE 2004',
  'SAGA CRISP',
  'UK DCP 3.1'
];

const projectExperience = [
  { years: '6.1', project: 'Hawassa University Projects' },
  { years: '4.1', project: 'Hawassa-Chuko Asphalt Road' },
  { years: '1.5', project: 'Jigjiga Bypass Road' },
  { years: '1.4', project: 'Hawassa Internal Roads' }
];

export default function CEOProfile() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Profile Image & Basic Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            <div className="card p-6 text-center sticky top-24">
              <div className="w-48 h-48 bg-gradient-to-br from-primary-100 to-accent-100 rounded-full mx-auto mb-6 flex items-center justify-center">
                <div className="text-4xl font-bold text-primary-600">DH</div>
              </div>
              
              <h2 className="text-2xl font-bold text-primary-900 mb-2">
                Daniel Hallemariam
              </h2>
              <p className="text-accent-600 font-medium mb-4">
                Pavement/Materials Engineer (M.Sc)
              </p>
              
              <div className="space-y-3 text-left">
                <div className="flex items-center space-x-3">
                  <Award className="w-5 h-5 text-accent-500" />
                  <span className="text-sm text-neutral-700">13+ Years Experience</span>
                </div>
                <div className="flex items-center space-x-3">
                  <BookOpen className="w-5 h-5 text-accent-500" />
                  <span className="text-sm text-neutral-700">M.Sc Road & Transport Engineering</span>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="w-5 h-5 text-accent-500" />
                  <span className="text-sm text-neutral-700">Hawassa, Ethiopia</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 text-accent-500" />
                  <span className="text-sm text-neutral-700">danielhailemariam4@gmail.com</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-accent-500" />
                  <span className="text-sm text-neutral-700">+251-913-609-241</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Detailed Information */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-8"
          >
            {/* Professional Summary */}
            <div className="card p-6">
              <h3 className="text-2xl font-semibold text-primary-900 mb-4">
                Professional Summary
              </h3>
              <p className="text-neutral-700 leading-relaxed mb-4">
                Pavement/Materials Engineer with over 12 years of specialized experience in site 
                supervision, design, and quality control for major road works contracts. 
                Holder of Master of Science in Civil Engineering with specialization in 
                Road & Transport Engineering from Hawassa University.
              </p>
              <p className="text-neutral-700 leading-relaxed">
                Extensive experience in project design review, implementation, and overall 
                coordination of multi-disciplinary teams for feasibility studies and engineering 
                design across various construction sectors in Ethiopia.
              </p>
            </div>

            {/* Certifications */}
            <div className="card p-6">
              <h3 className="text-2xl font-semibold text-primary-900 mb-4">
                Professional Certifications
              </h3>
              <div className="space-y-3">
                {certifications.map((cert, index) => (
                  <motion.div
                    key={cert}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-start space-x-3"
                  >
                    <CheckCircle className="w-5 h-5 text-accent-500 mt-0.5 flex-shrink-0" />
                    <span className="text-neutral-700">{cert}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Technical Skills */}
            <div className="card p-6">
              <h3 className="text-2xl font-semibold text-primary-900 mb-4">
                Technical Expertise
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {technicalSkills.map((skill, index) => (
                  <motion.div
                    key={skill}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-center space-x-3"
                  >
                    <div className="w-2 h-2 bg-accent-500 rounded-full"></div>
                    <span className="text-neutral-700">{skill}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Project Experience */}
            <div className="card p-6">
              <h3 className="text-2xl font-semibold text-primary-900 mb-6">
                Key Project Experience
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {projectExperience.map((exp, index) => (
                  <motion.div
                    key={exp.project}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="text-center p-4 bg-primary-50 rounded-lg"
                  >
                    <div className="text-3xl font-bold text-accent-500 mb-2">
                      {exp.years}
                    </div>
                    <div className="text-sm text-neutral-700 font-medium">
                      Years
                    </div>
                    <div className="text-primary-900 font-semibold mt-2">
                      {exp.project}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div className="card p-6">
              <h3 className="text-2xl font-semibold text-primary-900 mb-4">
                Educational Background
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-semibold text-primary-800">
                      Master of Science in Civil Engineering
                    </h4>
                    <p className="text-neutral-600">Specialization in Road & Transport Engineering</p>
                    <p className="text-sm text-neutral-500">CGPA: 3.50</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-primary-700">Hawassa University</p>
                    <p className="text-sm text-neutral-500">Graduated: Dec 2020</p>
                  </div>
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-semibold text-primary-800">
                      Bachelor of Science in Civil Engineering
                    </h4>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-primary-700">Hawassa University</p>
                    <p className="text-sm text-neutral-500">Graduated: Nov 2017</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}