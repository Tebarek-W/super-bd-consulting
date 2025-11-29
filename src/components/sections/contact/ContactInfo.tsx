// components/sections/contact/ContactInfo.tsx
'use client';

import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react';

const contactMethods = [
  {
    icon: Phone,
    title: 'Call Us',
    description: 'Speak directly with our engineering team',
    details: [
      '+251-913-609-241',
      '+251-922-778-952', 
      '+251-914-043-105'
    ],
    action: 'Call Now',
    href: 'tel:+251913609241'
  },
  {
    icon: Mail,
    title: 'Email Us',
    description: 'Send us your project requirements',
    details: [
      'danielhailemariam4@gmail.com',
      'dani200477@yahoo.com',
      'dani200477@hu.edu.et'
    ],
    action: 'Send Email',
    href: 'mailto:danielhailemariam4@gmail.com'
  },
  {
    icon: MapPin,
    title: 'Visit Us',
    description: 'Meet our team at our laboratory',
    details: [
      'Awash 3rd Floor, Room 10',
      'Hawassa, Ethiopia'
    ],
    action: 'Get Directions',
    href: '#map'
  },
  {
    icon: Clock,
    title: 'Business Hours',
    description: 'We are available to serve you',
    details: [
      'Mon - Fri: 8:00 AM - 6:00 PM',
      'Saturday: 9:00 AM - 1:00 PM',
      'Emergency: 24/7 Available'
    ],
    action: 'Schedule Meeting',
    href: '#contact-form'
  }
];

export default function ContactInfo() {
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
            Get In Touch
          </h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
            Multiple ways to reach our expert team. We're ready to discuss your 
            project requirements and provide the best testing solutions.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {contactMethods.map((method, index) => (
            <motion.div
              key={method.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="card p-6 text-center group hover:border-primary-300 transition-all duration-300"
            >
              <div className="bg-primary-100 text-primary-600 p-4 rounded-2xl inline-block mb-4 group-hover:bg-accent-100 group-hover:text-accent-600 transition-colors">
                <method.icon className="w-6 h-6" />
              </div>
              
              <h3 className="text-lg font-semibold text-primary-900 mb-2">
                {method.title}
              </h3>
              
              <p className="text-neutral-600 text-sm mb-4">
                {method.description}
              </p>

              <div className="space-y-1 mb-6">
                {method.details.map((detail, idx) => (
                  <p key={idx} className="text-sm text-neutral-700">
                    {detail}
                  </p>
                ))}
              </div>

              <a
                href={method.href}
                className="inline-flex items-center justify-center w-full bg-primary-500 hover:bg-primary-600 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-300"
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                {method.action}
              </a>
            </motion.div>
          ))}
        </div>

        {/* Emergency Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-12 bg-gradient-to-r from-primary-500 to-accent-500 rounded-2xl p-8 text-white text-center"
        >
          <div className="flex items-center justify-center space-x-4 mb-4">
            <Phone className="w-8 h-8" />
            <h3 className="text-2xl font-bold">Emergency Service Available</h3>
          </div>
          <p className="text-lg mb-4 opacity-90">
            Urgent project? We provide 24/7 emergency testing services for critical situations.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-3 sm:space-y-0 sm:space-x-6">
            <a
              href="tel:+251913609241"
              className="bg-white text-primary-600 hover:bg-neutral-100 font-semibold py-3 px-6 rounded-lg transition-colors duration-300"
            >
              Call Emergency Line
            </a>
            <span className="text-white opacity-80">
              +251-913-609-241
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}