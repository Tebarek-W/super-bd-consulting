// components/sections/testimonials/TestimonialsGrid.tsx
'use client';

import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    client: 'Yirgalem Construction PLC',
    project: 'Jigjiga Bypass Road Project',
    content: 'Super-BD provided exceptional geotechnical investigation services for our bypass road project. Their detailed reporting and timely delivery helped us maintain our project schedule.',
    rating: 5,
    position: 'Project Manager'
  },
  {
    id: 2,
    client: 'Sino hydro Corporation',
    project: 'Hawassa-Chuko Asphalt Road',
    content: 'The material testing and quality control services were instrumental in ensuring the longevity and performance of our 66km asphalt road project. Highly recommended!',
    rating: 5,
    position: 'Site Engineer'
  },
  {
    id: 3,
    client: 'Brave Consulting Engineers',
    project: 'Hawassa City Internal Roads',
    content: 'Professional team with excellent technical expertise. Their pavement design recommendations saved us significant costs while maintaining quality standards.',
    rating: 5,
    position: 'Senior Consultant'
  },
  {
    id: 4,
    client: 'Hawassa University',
    project: 'Campus Construction Projects',
    content: 'We have been working with Super-BD for over 6 years on various building projects. Their consistent quality and reliability make them our preferred testing partner.',
    rating: 5,
    position: 'Construction Manager'
  },
  {
    id: 5,
    client: 'Anwar Seid General Contractor',
    project: 'Shashemene Asphalt Road',
    content: 'The quarry investigation and material testing services provided were thorough and met all ERA specifications. Great working relationship and professional conduct.',
    rating: 5,
    position: 'Managing Director'
  },
  {
    id: 6,
    client: 'Bershacon Construction PLC',
    project: 'Gidabo Irrigation Scheme',
    content: 'Comprehensive geotechnical investigation for our dam and reservoir sites. Their expertise in irrigation projects is evident in the quality of their work.',
    rating: 5,
    position: 'Project Director'
  }
];

export default function TestimonialsGrid() {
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
            Client Testimonials
          </h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
            Don't just take our word for it. Here's what our clients say about working with us.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="card p-6 relative group hover:border-primary-300 transition-all duration-300"
            >
              <Quote className="w-8 h-8 text-primary-200 absolute top-4 right-4" />
              
              {/* Rating */}
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                ))}
              </div>

              {/* Content */}
              <p className="text-neutral-700 mb-6 italic">
                "{testimonial.content}"
              </p>

              {/* Client Info */}
              <div className="border-t border-neutral-200 pt-4">
                <div className="font-semibold text-primary-900">
                  {testimonial.client}
                </div>
                <div className="text-sm text-neutral-600">
                  {testimonial.position}
                </div>
                <div className="text-sm text-accent-600 font-medium">
                  {testimonial.project}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}