'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

const themes = [
  {
    icon: 'https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?q=80&w=2874&auto=format&fit=crop',
    title: 'Earth Observation',
    comingSoon: true
  },
  {
    icon: 'https://images.unsplash.com/photo-1614728263952-84ea256f9679?q=80&w=2874&auto=format&fit=crop',
    title: 'Space Exploration',
    comingSoon: true
  },
  {
    icon: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?q=80&w=2940&auto=format&fit=crop',
    title: 'Technology Innovation',
    comingSoon: true
  },
  {
    // Using a more reliable climate image from NASA
    icon: 'https://images.nasa.gov/details/PIA18182',
    title: 'Climate Solutions',
    comingSoon: true,
    // Fallback image in case NASA image doesn't load
    fallbackImage: 'https://images.unsplash.com/photo-1532408840957-031d8034aeef?q=80&w=2940&auto=format&fit=crop'
  },
  {
    icon: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=2865&auto=format&fit=crop',
    title: 'AI & Data Science',
    comingSoon: true
  }
];

const ThemesSection = () => {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  // Image error handler
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>, fallbackSrc: string) => {
    const target = e.target as HTMLImageElement;
    if (target.src !== fallbackSrc) {
      target.src = fallbackSrc;
    }
  };

  return (
    <section className="bg-black py-24 relative overflow-hidden" id="themes">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-accent rounded-full mix-blend-overlay filter blur-[100px] opacity-20 animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-blue-600 rounded-full mix-blend-overlay filter blur-[120px] opacity-10 animate-pulse animation-delay-2000"></div>
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold uppercase tracking-wider text-white mb-6">
            Challenge <span className="text-accent">Themes</span>
          </h2>
          <p className="text-gray-300 text-lg">
            NASA Space Apps Challenge 2025 themes will be unveiled soon. 
            Get ready to tackle real-world problems using NASA's open data.
          </p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8"
        >
          {themes.map((theme, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl flex flex-col items-center text-center transition-all duration-300 hover:bg-white/10 hover:border-accent/50 group relative overflow-hidden h-full"
            >
              {/* Glowing effect on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              {/* Image */}
              <div className="w-full h-48 relative overflow-hidden">
                {index === 3 ? (
                  // Special handling for Climate Solutions image
                  <img 
                    src="https://climate.nasa.gov/system/internal_resources/details/original/103_shutterstock_88550854-740px.jpg" 
                    alt={theme.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    onError={(e) => handleImageError(e, "https://images.unsplash.com/photo-1532408840957-031d8034aeef?q=80&w=2940&auto=format&fit=crop")}
                  />
                ) : (
                  <Image 
                    src={theme.icon} 
                    alt={theme.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/70"></div>
              </div>
              
              <div className="p-6 flex flex-col items-center flex-grow">
                <h3 className="text-xl font-bold mb-4 text-white group-hover:text-accent transition-colors duration-300">{theme.title}</h3>
                
                {theme.comingSoon && (
                  <div className="relative mt-auto">
                    <span className="inline-flex items-center px-4 py-1 rounded-full bg-accent/20 text-accent text-sm font-medium">
                      <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-accent opacity-75 mr-2"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-accent mr-2"></span>
                      Coming Soon
                    </span>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* NASA API and Data Resources */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-20 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 md:p-12"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold text-white mb-6">Explore NASA's Data Resources</h3>
              <p className="text-gray-300 mb-6">
                While waiting for the official challenge themes, explore NASA's vast collection of open data, 
                APIs, and resources that will be essential for the hackathon.
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-accent mt-1 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div>
                    <span className="font-semibold text-white">NASA Open Data Portal</span>
                    <p className="text-gray-400 text-sm">Access thousands of datasets from various NASA missions and research.</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-accent mt-1 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div>
                    <span className="font-semibold text-white">NASA APIs</span>
                    <p className="text-gray-400 text-sm">Programmatic access to NASA imagery, Mars rover photos, asteroid data, and more.</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-accent mt-1 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div>
                    <span className="font-semibold text-white">Earth Observation Data</span>
                    <p className="text-gray-400 text-sm">Satellite imagery and climate data to monitor environmental changes.</p>
                  </div>
                </li>
              </ul>
              <a 
                href="https://api.nasa.gov/" 
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-6 py-3 border border-accent/50 text-accent rounded-full hover:bg-accent/10 transition-all duration-300"
              >
                Explore NASA APIs
                <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>
            </div>
            <div className="relative h-80 rounded-xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=2944&auto=format&fit=crop"
                alt="NASA Data Visualization"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-6">
                <span className="bg-accent/80 text-white text-xs font-bold px-2 py-1 rounded-full mb-2 inline-block">
                  NASA Earth Observatory
                </span>
                <p className="text-white text-lg font-medium">
                  Earth observation data helps us understand our changing planet
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <p className="text-white/70 text-lg">
            Previous challenges have included climate change, space exploration, and innovative technology solutions.
            <br />Stay tuned for the official 2025 challenge themes announcement!
          </p>
          <div className="mt-8">
            <motion.a 
              href="https://www.spaceappschallenge.org/" 
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center px-6 py-3 border border-accent/50 text-accent rounded-full hover:bg-accent/10 transition-all duration-300"
            >
              Explore Past Challenges
              <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ThemesSection;