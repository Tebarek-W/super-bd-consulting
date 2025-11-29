// components/layout/Footer.tsx
import Link from 'next/link';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary-900 text-white">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-accent-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">SB</span>
              </div>
              <div>
                <h3 className="text-xl font-bold">Super-BD Consulting Engineering</h3>
                <p className="text-primary-200 text-sm">Geotechnical & Materials Testing Laboratory</p>
              </div>
            </div>
            <p className="text-primary-200 mb-6 max-w-md">
              Leading geotechnical and material testing laboratory committed to providing precise, 
              reliable, and timely testing services for the construction, infrastructure, and engineering sectors.
            </p>
            <div className="flex items-center space-x-2 text-primary-200 mb-2">
              <MapPin className="w-4 h-4" />
              <span>Hawassa, Ethiopia</span>
            </div>
            <div className="flex items-center space-x-2 text-primary-200 mb-2">
              <Clock className="w-4 h-4" />
              <span>Mon - Fri: 8:00 AM - 6:00 PM</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <div className="space-y-2">
              {['Home', 'About', 'Services', 'Projects', 'Laboratory', 'Team', 'Contact'].map((item) => (
                <Link
                  key={item}
                  href={`/${item.toLowerCase() === 'home' ? '' : item.toLowerCase()}`}
                  className="block text-primary-200 hover:text-white transition-colors"
                >
                  {item}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-accent-500" />
                <div className="text-primary-200">
                  <div>+251-913-609-241</div>
                  <div>+251-922-778-952</div>
                  <div>+251-914-043-105</div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-accent-500" />
                <div className="text-primary-200">
                  <div>danielhailemariam4@gmail.com</div>
                  <div>dani200477@yahoo.com</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-700 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-primary-300 text-sm">
            © {currentYear} Super-BD Consulting Engineering. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <span className="text-primary-300 text-sm">ISO 9001 Certified</span>
            <span className="text-primary-300 text-sm">ERA Accredited</span>
            <span className="text-primary-300 text-sm">ASTM Compliant</span>
          </div>
        </div>
      </div>
    </footer>
  );
}