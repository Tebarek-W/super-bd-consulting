// components/sections/contact/MapSection.tsx
'use client';

import { motion } from 'framer-motion';
import { MapPin, Navigation, Clock, Phone } from 'lucide-react';

export default function MapSection() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="card p-8"
    >
      <h2 className="text-3xl font-bold text-primary-900 mb-6">Our Location</h2>
      
      {/* Map Container */}
      <div className="bg-gradient-to-br from-primary-100 to-accent-100 rounded-xl p-8 mb-6 text-center">
        <div className="bg-white rounded-lg p-6 inline-block">
          <MapPin className="w-12 h-12 text-primary-500 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-primary-900 mb-2">Hawassa, Ethiopia</h3>
          <p className="text-neutral-600 mb-4">
            Awash 3rd Floor R.no 10 Building<br />
            Ethiopia Confirm Assessment Building
          </p>
          <button className="btn-primary text-sm">
            <Navigation className="w-4 h-4 mr-2" />
            Get Directions
          </button>
        </div>
      </div>

      {/* Location Details */}
      <div className="space-y-4">
        <div className="flex items-start space-x-3 p-4 bg-primary-50 rounded-lg">
          <MapPin className="w-5 h-5 text-primary-600 mt-0.5 flex-shrink-0" />
          <div>
            <h4 className="font-semibold text-primary-900 mb-1">Office Address</h4>
            <p className="text-neutral-600 text-sm">
              Awash 3rd Floor, Room 10<br />
              Hawassa, Ethiopia
            </p>
          </div>
        </div>

        <div className="flex items-start space-x-3 p-4 bg-primary-50 rounded-lg">
          <Clock className="w-5 h-5 text-primary-600 mt-0.5 flex-shrink-0" />
          <div>
            <h4 className="font-semibold text-primary-900 mb-1">Business Hours</h4>
            <p className="text-neutral-600 text-sm">
              Monday - Friday: 8:00 AM - 6:00 PM<br />
              Saturday: 9:00 AM - 1:00 PM<br />
              Sunday: Closed
            </p>
          </div>
        </div>

        <div className="flex items-start space-x-3 p-4 bg-primary-50 rounded-lg">
          <Phone className="w-5 h-5 text-primary-600 mt-0.5 flex-shrink-0" />
          <div>
            <h4 className="font-semibold text-primary-900 mb-1">Emergency Contact</h4>
            <p className="text-neutral-600 text-sm">
              Available 24/7 for urgent projects<br />
              +251-913-609-241
            </p>
          </div>
        </div>
      </div>

      {/* Service Area */}
      <div className="mt-6 p-4 bg-accent-50 rounded-lg">
        <h4 className="font-semibold text-primary-900 mb-2">Service Coverage</h4>
        <p className="text-sm text-neutral-600">
          We serve clients throughout Ethiopia including:<br />
          <span className="text-primary-700 font-medium">
            Addis Ababa, Hawassa, Jigjiga, Shashemene, Dilla, and surrounding regions
          </span>
        </p>
      </div>
    </motion.div>
  );
}