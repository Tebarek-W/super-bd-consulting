// components/sections/contact/ContactHero.tsx
'use client';

import { motion } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function ContactHero() {
  return (
    <section className="section-padding bg-gradient-to-br from-primary-50 to-primary-100">
      <div className="container-custom text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-900 mb-6">
            Contact Us
          </h1>
          <p className="text-xl text-neutral-700 max-w-3xl mx-auto mb-8">
            Get in touch with our team of experts to discuss your project requirements 
            and learn how we can help ensure its success.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { icon: Phone, label: 'Call Us', value: '+251-913-609-241', href: 'tel:+251913609241' },
              { icon: Mail, label: 'Email Us', value: 'danielhailemariam4@gmail.com', href: 'mailto:danielhailemariam4@gmail.com' },
              { icon: MapPin, label: 'Visit Us', value: 'Hawassa, Ethiopia', href: '#map' }
            ].map((item, index) => (
              <motion.a
                key={item.label}
                href={item.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="card p-6 text-center group hover:border-primary-300 transition-all duration-300"
              >
                <div className="bg-primary-100 text-primary-600 p-3 rounded-lg inline-block group-hover:bg-accent-100 group-hover:text-accent-600 transition-colors mb-4">
                  <item.icon className="w-6 h-6" />
                </div>
                <h3 className="font-semibold text-primary-900 mb-2">{item.label}</h3>
                <p className="text-neutral-600">{item.value}</p>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}