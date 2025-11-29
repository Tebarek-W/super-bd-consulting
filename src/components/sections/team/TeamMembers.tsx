// components/sections/team/TeamMembers.tsx
'use client';

import { motion } from 'framer-motion';
import { Mail, Phone, Award, BookOpen, MapPin } from 'lucide-react';

const teamMembers = [
  {
    name: 'Daniel Hallemariam',
    position: 'CEO & Senior Pavement Materials Engineer',
    qualifications: ['M.Sc Road & Transport Engineering', 'B.Sc Civil Engineering'],
    experience: '13+ Years',
    specialization: 'Pavement Design, Materials Testing, Geotechnical Investigation',
    certifications: ['PPME/4484', 'ERA Certified', 'NMIE Professional Engineer'],
    contact: {
      email: 'danielhailemariam4@gmail.com',
      phone: '+251-913-609-241'
    }
  },
  {
    name: 'Senior Geotechnical Team',
    position: 'Geotechnical Engineers & Consultants',
    qualifications: ['M.Sc Geotechnical Engineering', 'B.Sc Civil Engineering'],
    experience: '8-15 Years',
    specialization: 'Soil Mechanics, Foundation Design, Slope Stability',
    certifications: ['ERA Accredited', 'ISO 9001 Certified'],
    contact: {
      email: 'geotechnical@super-bd.com',
      phone: '+251-922-778-952'
    }
  },
  {
    name: 'Materials Laboratory Team',
    position: 'Materials Engineers & Lab Technicians',
    qualifications: ['B.Sc Materials Engineering', 'Diploma in Laboratory Technology'],
    experience: '5-12 Years',
    specialization: 'Concrete Testing, Asphalt Quality, Aggregate Analysis',
    certifications: ['ASTM Certified', 'Quality Control Specialists'],
    contact: {
      email: 'lab@super-bd.com',
      phone: '+251-914-043-105'
    }
  },
  {
    name: 'Field Investigation Team',
    position: 'Field Engineers & Technicians',
    qualifications: ['Diploma in Civil Engineering', 'Field Testing Certification'],
    experience: '4-10 Years',
    specialization: 'Site Investigation, Field Testing, Sample Collection',
    certifications: ['Field Testing Certified', 'Safety Trained'],
    contact: {
      email: 'field@super-bd.com',
      phone: '+251-913-609-241'
    }
  }
];

export default function TeamMembers() {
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
            Our Expert Team
          </h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
            Meet the dedicated professionals behind our success. Each team member 
            brings unique expertise and commitment to delivering exceptional services.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {teamMembers.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="card p-6 group hover:border-primary-300 transition-all duration-300"
            >
              <div className="flex flex-col lg:flex-row gap-6">
                {/* Profile Image Placeholder */}
                <div className="flex-shrink-0">
                  <div className="w-24 h-24 bg-gradient-to-br from-primary-500 to-accent-500 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </div>
                </div>

                {/* Member Details */}
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-primary-900 mb-2">
                    {member.name}
                  </h3>
                  <p className="text-accent-600 font-medium mb-4">
                    {member.position}
                  </p>

                  {/* Qualifications */}
                  <div className="mb-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <BookOpen className="w-4 h-4 text-primary-600" />
                      <span className="text-sm font-semibold text-primary-800">Qualifications</span>
                    </div>
                    <div className="space-y-1">
                      {member.qualifications.map((qual, idx) => (
                        <p key={idx} className="text-sm text-neutral-700">{qual}</p>
                      ))}
                    </div>
                  </div>

                  {/* Experience & Specialization */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <div className="flex items-center space-x-2 mb-1">
                        <Award className="w-4 h-4 text-primary-600" />
                        <span className="text-sm font-semibold text-primary-800">Experience</span>
                      </div>
                      <p className="text-sm text-neutral-700">{member.experience}</p>
                    </div>
                    <div>
                      <div className="flex items-center space-x-2 mb-1">
                        <MapPin className="w-4 h-4 text-primary-600" />
                        <span className="text-sm font-semibold text-primary-800">Specialization</span>
                      </div>
                      <p className="text-sm text-neutral-700">{member.specialization}</p>
                    </div>
                  </div>

                  {/* Certifications */}
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-primary-800 mb-2">Certifications</h4>
                    <div className="flex flex-wrap gap-2">
                      {member.certifications.map((cert, idx) => (
                        <span
                          key={idx}
                          className="bg-primary-50 text-primary-700 px-2 py-1 rounded text-xs font-medium"
                        >
                          {cert}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Contact */}
                  <div className="border-t border-neutral-200 pt-4">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                      <div className="flex items-center space-x-4">
                        <a
                          href={`mailto:${member.contact.email}`}
                          className="flex items-center space-x-1 text-sm text-primary-600 hover:text-accent-600 transition-colors"
                        >
                          <Mail className="w-4 h-4" />
                          <span>Email</span>
                        </a>
                        <a
                          href={`tel:${member.contact.phone}`}
                          className="flex items-center space-x-1 text-sm text-primary-600 hover:text-accent-600 transition-colors"
                        >
                          <Phone className="w-4 h-4" />
                          <span>Call</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Career Opportunity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-primary-500 to-accent-500 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Join Our Growing Team</h3>
            <p className="text-lg mb-6 opacity-90 max-w-2xl mx-auto">
              We're always looking for talented engineers and technicians to join 
              our team. If you're passionate about geotechnical engineering and 
              material testing, we'd love to hear from you.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6">
              <button className="bg-white text-primary-600 hover:bg-neutral-100 font-semibold py-3 px-6 rounded-lg transition-colors duration-300">
                View Open Positions
              </button>
              <button className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold py-3 px-6 rounded-lg transition-colors duration-300">
                Send Your CV
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}