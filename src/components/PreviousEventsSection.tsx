'use client';

import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

const eventImages = [
  {
    src: '/assets/pic/WhatsApp Image 2025-08-11 at 12.29.37 (2).jpeg',
    alt: 'NASA Space Apps Kerala - Team Collaboration',
    description: 'Teams collaborating during the hackathon'
  },
  {
    src: '/assets/pic/WhatsApp Image 2025-08-11 at 12.29.37 (1).jpeg',
    alt: 'NASA Space Apps Kerala - Presentation',
    description: 'Project presentation session'
  },
  {
    src: '/assets/pic/WhatsApp Image 2025-08-11 at 12.29.37.jpeg',
    alt: 'NASA Space Apps Kerala - Winners',
    description: 'Winners celebrating their achievement'
  },
  {
    src: '/assets/pic/WhatsApp Image 2025-08-11 at 12.29.36 (2).jpeg',
    alt: 'NASA Space Apps Kerala - Workshop',
    description: 'Technical workshop session'
  },
  {
    src: '/assets/pic/WhatsApp Image 2025-08-11 at 12.29.36 (1).jpeg',
    alt: 'NASA Space Apps Kerala - Mentoring',
    description: 'Mentors guiding participants'
  },
  {
    src: '/assets/pic/WhatsApp Image 2025-08-11 at 12.29.36.jpeg',
    alt: 'NASA Space Apps Kerala - Opening Ceremony',
    description: 'Opening ceremony'
  },
  {
    src: '/assets/pic/PHOTO-2025-08-11-12-29-34.jpg',
    alt: 'NASA Space Apps Kerala - Group Photo',
    description: 'Participants group photo'
  }
];

const PreviousEventsSection = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  
  // Auto-scroll effect
  useEffect(() => {
    const scrollContainer = scrollContainerRef.current;
    if (!scrollContainer) return;
    
    let animationFrameId: number | null = null;
    let scrollPosition = 0;
    const scrollSpeed = 0.5; // pixels per frame
    
    const scroll = () => {
      if (!scrollContainer) return;
      
      scrollPosition += scrollSpeed;
      
      // Reset when we've scrolled a full item width to create infinite scroll effect
      if (scrollPosition >= scrollContainer.children[0].clientWidth) {
        scrollPosition = 0;
        
        // Move the first item to the end to create continuous scroll
        const firstItem = scrollContainer.children[0];
        scrollContainer.appendChild(firstItem.cloneNode(true));
        scrollContainer.removeChild(firstItem);
      }
      
      scrollContainer.style.transform = `translateX(-${scrollPosition}px)`;
      animationFrameId = requestAnimationFrame(scroll);
    };
    
    // Start the animation
    animationFrameId = requestAnimationFrame(scroll);
    
    // Pause on hover
    const pauseScroll = () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      }
    };
    
    // Resume on mouse leave
    const resumeScroll = () => {
      if (!animationFrameId) {
        animationFrameId = requestAnimationFrame(scroll);
      }
    };
    
    scrollContainer.addEventListener('mouseenter', pauseScroll);
    scrollContainer.addEventListener('mouseleave', resumeScroll);
    
    // Cleanup
    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
      if (scrollContainer) {
        scrollContainer.removeEventListener('mouseenter', pauseScroll);
        scrollContainer.removeEventListener('mouseleave', resumeScroll);
      }
    };
  }, []);
  
  return (
    <section className="bg-black py-24 relative overflow-hidden" id="previous-events">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent"></div>
        <div className="absolute bottom-0 right-0 w-full h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent"></div>
        <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-accent rounded-full mix-blend-overlay filter blur-[100px] opacity-20 animate-pulse"></div>
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-blue-600 rounded-full mix-blend-overlay filter blur-[120px] opacity-10 animate-pulse animation-delay-2000"></div>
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
            Previous <span className="text-accent">Events</span>
          </h2>
          <p className="text-gray-300 text-lg">
            Relive the excitement and innovation from our past NASA Space Apps Challenge events in Kerala. 
            See what makes this hackathon an unforgettable experience.
          </p>
        </motion.div>
        
        {/* Featured image with overlay */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 relative rounded-2xl overflow-hidden aspect-video max-w-5xl mx-auto"
        >
          <Image 
            src="/assets/pic/WhatsApp Image 2025-08-11 at 12.29.37.jpeg"
            alt="NASA Space Apps Kerala Highlight"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
          <div className="absolute bottom-0 left-0 w-full p-6 md:p-10">
            <div className="inline-block bg-accent px-3 py-1 rounded-full text-sm font-bold text-white mb-3">
              Event Highlight
            </div>
            <h3 className="text-2xl md:text-4xl font-bold text-white mb-2">
              Kerala's Brightest Minds at NASA Space Apps Challenge
            </h3>
            <p className="text-white/80 max-w-3xl">
              Over 4,000 participants from across Kerala have participated in NASA Space Apps Challenge events, 
              creating innovative solutions for space exploration and Earth observation.
            </p>
          </div>
        </motion.div>
        
        {/* Image gallery with horizontal scroll */}
        <div className="relative mb-12">
          {/* Gradient fade on sides */}
          <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-black to-transparent z-10"></div>
          <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-black to-transparent z-10"></div>
          
          <div className="overflow-hidden">
            <div 
              ref={scrollContainerRef}
              className="flex gap-4 py-4"
              style={{ width: 'max-content' }}
            >
              {/* Duplicate images for infinite scroll effect */}
              {[...eventImages, ...eventImages].map((image, index) => (
                <motion.div
                  key={`${image.src}-${index}`}
                  whileHover={{ y: -10 }}
                  className="w-72 flex-shrink-0 rounded-xl overflow-hidden group relative"
                >
                  <div className="aspect-[4/3] relative">
                    <Image 
                      src={image.src} 
                      alt={image.alt}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-80"></div>
                  <div className="absolute bottom-0 left-0 p-4 w-full">
                    <p className="text-white font-medium">{image.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
        
        {/* Stats and CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 md:p-12"
        >
          <div>
            <h3 className="text-3xl font-bold text-white mb-6">Join the Legacy</h3>
            <p className="text-gray-300 mb-8">
              Since 2018, NASA Space Apps Challenge Kerala has been bringing together the brightest minds 
              to solve real-world problems using NASA's open data. Be part of this growing community of 
              innovators and problem-solvers.
            </p>
            <a 
              href="#locations" 
              className="inline-flex items-center bg-accent text-white px-6 py-3 rounded-full hover:bg-red-700 transition-all duration-300 group"
            >
              <span>Register for 2025</span>
              <svg className="ml-2 w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/5 border border-white/10 rounded-lg p-6 text-center">
              <div className="text-4xl font-bold text-accent mb-1">4,000+</div>
              <div className="text-white">Past Participants</div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-lg p-6 text-center">
              <div className="text-4xl font-bold text-accent mb-1">900+</div>
              <div className="text-white">Projects Created</div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-lg p-6 text-center">
              <div className="text-4xl font-bold text-accent mb-1">6</div>
              <div className="text-white">Years Running</div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-lg p-6 text-center">
              <div className="text-4xl font-bold text-accent mb-1">12</div>
              <div className="text-white">Global Finalists</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PreviousEventsSection;