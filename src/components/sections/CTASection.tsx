// components/sections/CTASection.tsx
'use client';

import { motion } from 'framer-motion';
import { Phone, Mail, MessageCircle, Calendar } from 'lucide-react';

export default function CTASection() {
  return (
    <section className="section-padding bg-gradient-to-br from-primary-900 to-primary-800 text-white">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center lg:text-left"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl opacity-90 mb-8 leading-relaxed">
              Contact our expert team today for a free consultation and discover 
              how our geotechnical and material testing services can ensure the 
              success of your construction project.
            </p>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-6 mb-8">
              {[
                { number: '24-48', label: 'Hour Response Time' },
                { number: 'Free', label: 'Initial Consultation' },
                { number: '650+', label: 'Projects Completed' },
                { number: '100%', label: 'Client Satisfaction' }
              ].map((stat, index) => (
                <div key={stat.label} className="text-center lg:text-left">
                  <div className="text-2xl font-bold text-accent-400 mb-1">
                    {stat.number}
                  </div>
                  <div className="text-sm opacity-80">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Contact Options */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {/* Primary Contact */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <div className="flex items-center space-x-4 mb-4">
                <div className="bg-accent-500 text-white p-3 rounded-xl">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-1">Call Us Directly</h3>
                  <p className="opacity-80">Speak with our engineering team</p>
                </div>
              </div>
              <div className="space-y-2 mb-4">
                <div className="text-lg font-semibold">+251-913-609-241</div>
                <div className="text-sm opacity-80">Primary Contact</div>
              </div>
              <a
                href="tel:+251913609241"
                className="w-full bg-accent-500 hover:bg-accent-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-300 flex items-center justify-center space-x-2"
              >
                <Phone className="w-4 h-4" />
                <span>Call Now</span>
              </a>
            </div>

            {/* Secondary Options */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20 text-center group hover:bg-white/15 transition-colors duration-300">
                <Mail className="w-8 h-8 mx-auto mb-3 text-accent-400" />
                <h4 className="font-semibold mb-2">Send Email</h4>
                <p className="text-sm opacity-80 mb-3">Get detailed proposal</p>
                <a
                  href="mailto:danielhailemariam4@gmail.com"
                  className="inline-flex items-center space-x-1 text-accent-400 hover:text-accent-300 transition-colors"
                >
                  <span>Email Us</span>
                  <MessageCircle className="w-4 h-4" />
                </a>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20 text-center group hover:bg-white/15 transition-colors duration-300">
                <Calendar className="w-8 h-8 mx-auto mb-3 text-accent-400" />
                <h4 className="font-semibold mb-2">Schedule Meeting</h4>
                <p className="text-sm opacity-80 mb-3">Online or in-person</p>
                <button className="inline-flex items-center space-x-1 text-accent-400 hover:text-accent-300 transition-colors">
                  <span>Book Now</span>
                  <Calendar className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Emergency Service */}
            <div className="bg-accent-500/20 border border-accent-400/30 rounded-xl p-4 text-center">
              <div className="flex items-center justify-center space-x-2 mb-2">
                <Phone className="w-4 h-4 text-accent-400" />
                <span className="font-semibold text-accent-400">24/7 Emergency Service</span>
              </div>
              <p className="text-sm opacity-90">
                Urgent projects? We provide emergency testing services for critical situations.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <p className="text-lg opacity-80 mb-6">
            Trusted by leading construction companies and government agencies across Ethiopia
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            {['Yirgalem Construction', 'Sino hydro', 'Brave Consultants', 'Kayo Engineering', 'Bershacon Construction'].map((company, index) => (
              <div key={company} className="text-sm font-medium">
                {company}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}