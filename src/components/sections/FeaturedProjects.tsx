// components/sections/FeaturedProjects.tsx
'use client';

import { motion } from 'framer-motion';
import { MapPin, Calendar, Users, ArrowUpRight } from 'lucide-react';

const featuredProjects = [
  {
    id: 1,
    title: 'Hawassa Internal Road Project',
    category: 'Road Infrastructure',
    location: 'Hawassa, Sidama Region',
    client: 'Brave Consulting Engineers',
    duration: '2022-2023',
    description: '4.79km urban road development with comprehensive geotechnical investigation and asphalt quality control.',
    image: '/images/projects/hawassa-internal-road.jpg',
    status: 'Completed',
    services: ['Soil Investigation', 'Pavement Design', 'Material Testing']
  },
  {
    id: 2,
    title: 'Jigjiga Bypass Road',
    category: 'Highway Construction',
    location: 'Jigjiga, Somali Region',
    client: 'Yirgalem Construction',
    duration: '2021-2022',
    description: '6.93km bypass road project with bridge foundation analysis and geotechnical surveys.',
    image: '/images/projects/jigjiga-bypass.jpg',
    status: 'Completed',
    services: ['Geotechnical Investigation', 'Bridge Foundation', 'Quality Control']
  },
  {
    id: 3,
    title: 'Hawassa Airport Expansion',
    category: 'Aviation Infrastructure',
    location: 'Hawassa, Sidama Region',
    client: 'Yonab Construction',
    duration: '2019-2021',
    description: 'Airfield expansion and VIP terminal construction with comprehensive material testing services.',
    image: '/images/projects/hawassa-airport.jpg',
    status: 'Completed',
    services: ['Pavement Design', 'Soil Testing', 'Construction Materials']
  }
];

export default function FeaturedProjects() {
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
            Featured Projects
          </h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
            Explore some of our most significant projects that showcase our expertise 
            in geotechnical engineering and material testing across Ethiopia.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {featuredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="card group hover:shadow-xl transition-all duration-300 overflow-hidden"
            >
              {/* Project Header */}
              <div className="h-48 bg-gradient-to-br from-primary-500 to-accent-500 relative overflow-hidden">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-300"></div>
                <div className="absolute top-4 left-4">
                  <span className="bg-white/90 text-primary-700 px-3 py-1 rounded-full text-sm font-medium">
                    {project.category}
                  </span>
                </div>
                <div className="absolute top-4 right-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    project.status === 'Completed' 
                      ? 'bg-green-100 text-green-700' 
                      : 'bg-blue-100 text-blue-700'
                  }`}>
                    {project.status}
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-xl font-bold mb-1">{project.title}</h3>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                {/* Project Meta */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2 text-sm text-neutral-600">
                    <MapPin className="w-4 h-4" />
                    <span>{project.location}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-neutral-600">
                    <Calendar className="w-4 h-4" />
                    <span>{project.duration}</span>
                  </div>
                </div>

                {/* Client */}
                <div className="flex items-center space-x-2 mb-4">
                  <Users className="w-4 h-4 text-primary-600" />
                  <span className="text-sm font-medium text-primary-900">{project.client}</span>
                </div>

                {/* Description */}
                <p className="text-neutral-600 text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* Services */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-primary-800 mb-2">Services Provided:</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.services.map((service, idx) => (
                      <span
                        key={idx}
                        className="bg-primary-50 text-primary-700 px-2 py-1 rounded text-xs font-medium"
                      >
                        {service}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Button */}
                <button className="w-full flex items-center justify-center space-x-2 bg-primary-500 hover:bg-primary-600 text-white py-3 px-4 rounded-lg transition-colors duration-300 group/btn">
                  <span>View Project Details</span>
                  <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Projects CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <div className="bg-primary-50 rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-primary-900 mb-4">
              Explore Our Complete Portfolio
            </h3>
            <p className="text-neutral-600 mb-6">
              Discover more than 650 successful projects across various sectors 
              and regions in Ethiopia.
            </p>
            <button className="btn-primary">
              View All Projects
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}