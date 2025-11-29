// components/sections/about/MissionVision.tsx
'use client';

import { motion } from 'framer-motion';
import { Target, Eye, Heart, Award, Clock, Users, Shield } from 'lucide-react';

export default function MissionVision() {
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
            Our Mission & Vision
          </h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
            Driving excellence in geotechnical engineering and material testing through 
            innovation, quality, and commitment to sustainability.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Mission */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="card p-8 text-center"
          >
            <div className="bg-primary-100 text-primary-600 p-4 rounded-2xl inline-block mb-6">
              <Target className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-primary-900 mb-4">Our Mission</h3>
            <p className="text-lg text-neutral-700 leading-relaxed mb-6">
              To provide top-notch geotechnical and material testing services to enable 
              secure, environmentally friendly, and effective building projects. Our goal 
              is to guarantee the safety and success of building projects by offering 
              precise and trustworthy geotechnical investigations and material testing services.
            </p>
            <div className="bg-primary-50 rounded-lg p-6 text-left">
              <h4 className="font-semibold text-primary-800 mb-3">Key Objectives:</h4>
              <ul className="space-y-2 text-neutral-700">
                <li className="flex items-start space-x-2">
                  <div className="w-1.5 h-1.5 bg-accent-500 rounded-full mt-1.5 flex-shrink-0"></div>
                  <span>Ensure construction safety through precise testing</span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="w-1.5 h-1.5 bg-accent-500 rounded-full mt-1.5 flex-shrink-0"></div>
                  <span>Provide environmentally conscious engineering solutions</span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="w-1.5 h-1.5 bg-accent-500 rounded-full mt-1.5 flex-shrink-0"></div>
                  <span>Deliver reliable and timely testing services</span>
                </li>
              </ul>
            </div>
          </motion.div>

          {/* Vision */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="card p-8 text-center"
          >
            <div className="bg-accent-100 text-accent-600 p-4 rounded-2xl inline-block mb-6">
              <Eye className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-primary-900 mb-4">Our Vision</h3>
            <p className="text-lg text-neutral-700 leading-relaxed mb-6">
              To be a leader in geotechnical engineering and material laboratory services, 
              recognized for our innovation, quality, and commitment to sustainability 
              across Ethiopia and the East African region.
            </p>
            <div className="bg-accent-50 rounded-lg p-6 text-left">
              <h4 className="font-semibold text-primary-800 mb-3">Strategic Goals:</h4>
              <ul className="space-y-2 text-neutral-700">
                <li className="flex items-start space-x-2">
                  <div className="w-1.5 h-1.5 bg-primary-500 rounded-full mt-1.5 flex-shrink-0"></div>
                  <span>Expand laboratory capabilities with cutting-edge technology</span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="w-1.5 h-1.5 bg-primary-500 rounded-full mt-1.5 flex-shrink-0"></div>
                  <span>Maintain ISO 9001 certification and pursue additional accreditations</span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="w-1.5 h-1.5 bg-primary-500 rounded-full mt-1.5 flex-shrink-0"></div>
                  <span>Develop sustainable engineering practices</span>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>

        {/* Values */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-16 card p-8"
        >
          <div className="text-center mb-8">
            <div className="bg-primary-100 text-primary-600 p-4 rounded-2xl inline-block mb-4">
              <Heart className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-primary-900">Our Core Values</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Award,
                title: 'Excellence',
                description: 'Commitment to highest quality standards in all testing procedures',
                color: 'bg-blue-50 text-blue-600'
              },
              {
                icon: Shield,
                title: 'Integrity',
                description: 'Honest, transparent, and ethical business practices',
                color: 'bg-green-50 text-green-600'
              },
              {
                icon: Users,
                title: 'Innovation',
                description: 'Continuous improvement and adoption of new technologies',
                color: 'bg-purple-50 text-purple-600'
              },
              {
                icon: Clock,
                title: 'Reliability',
                description: 'Dependable services with accurate and timely results',
                color: 'bg-orange-50 text-orange-600'
              }
            ].map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center p-6 rounded-lg border border-neutral-200"
              >
                <div className={`${value.color} w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <value.icon className="w-6 h-6" />
                </div>
                <h4 className="font-semibold text-primary-900 mb-2">{value.title}</h4>
                <p className="text-sm text-neutral-600">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}