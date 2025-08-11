'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

const importantDates = [
  { date: 'August 1, 2025', event: 'Registration Opens' },
  { date: 'September 15, 2025', event: 'Team Formation Deadline' },
  { date: 'October 3, 2025', event: 'Hackathon Day 1' },
  { date: 'October 4, 2025', event: 'Hackathon Day 2 & Project Submission' },
  { date: 'October 15, 2025', event: 'Global Winners Announcement' },
];

// Target date for countdown: October 3, 2025
const TARGET_DATE = new Date('October 3, 2025 00:00:00').getTime();

const ScheduleSection = () => {
  const [countdown, setCountdown] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  // Update countdown timer
  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date().getTime();
      const distance = TARGET_DATE - now;
      
      // Calculate time units
      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);
      
      setCountdown({ days, hours, minutes, seconds });
    };
    
    // Initial update
    updateCountdown();
    
    // Update every second
    const interval = setInterval(updateCountdown, 1000);
    
    // Cleanup
    return () => clearInterval(interval);
  }, []);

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

  return (
    <section className="bg-black py-24 relative overflow-hidden" id="schedule">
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
            Event <span className="text-accent">Schedule</span>
          </h2>
          <p className="text-gray-300 text-lg">
            Our detailed schedule for NASA Space Apps Challenge Kerala 2025 will be announced soon.
            Mark these important dates in your calendar!
          </p>
        </motion.div>

        {/* Calendar with Key Dates */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-5xl mx-auto mb-20"
        >
          <motion.div
            variants={itemVariants}
            className="bg-black/80 backdrop-blur-sm border border-white/10 rounded-2xl p-8 md:p-12 relative overflow-hidden"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              {/* Calendar */}
              <div className="relative">
                <div className="bg-black/80 border border-white/10 rounded-xl p-6">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-2xl font-bold text-white">October 2025</h3>
                    <div className="flex gap-2">
                      <button className="w-8 h-8 flex items-center justify-center rounded-full bg-white/5 text-white hover:bg-white/10">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                      </button>
                      <button className="w-8 h-8 flex items-center justify-center rounded-full bg-white/5 text-white hover:bg-white/10">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </button>
                    </div>
                  </div>
                  
                  {/* Days of week */}
                  <div className="grid grid-cols-7 mb-2">
                    {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, i) => (
                      <div key={i} className="text-center text-gray-400 text-sm font-medium">
                        {day}
                      </div>
                    ))}
                  </div>
                  
                  {/* Calendar grid */}
                  <div className="grid grid-cols-7 gap-1">
                    {/* Empty spaces for days before October 1 (Wednesday in 2025) */}
                    {Array.from({ length: 3 }, (_, i) => (
                      <div key={`empty-${i}`} className="aspect-square"></div>
                    ))}
                    
                    {/* Days of month */}
                    {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => {
                      const isDay3 = day === 3;
                      const isDay4 = day === 4;
                      
                      return (
                        <div 
                          key={day} 
                          className={`
                            aspect-square flex items-center justify-center rounded-full text-sm relative
                            ${isDay3 || isDay4
                              ? 'bg-accent text-white' 
                              : 'hover:bg-white/5 text-gray-300'}
                          `}
                        >
                          {day}
                          {(isDay3 || isDay4) && (
                            <span className="absolute -top-1 -right-1 w-2 h-2 bg-white rounded-full"></span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
                
                {/* Coming Soon Badge */}
                <div className="absolute -top-3 -right-3 transform rotate-12">
                  <div className="relative">
                    <div className="absolute inset-0 bg-accent rounded-full blur-md opacity-50"></div>
                    <div className="relative bg-accent text-white px-4 py-2 rounded-full font-bold text-sm uppercase tracking-wider flex items-center">
                      <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-white opacity-75 mr-2"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-white mr-2"></span>
                      Coming Soon
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Key Dates */}
              <div>
                <h3 className="text-2xl font-bold text-white mb-6">Key Dates</h3>
                <div className="space-y-4">
                  {importantDates.map((item, index) => (
                    <motion.div 
                      key={index}
                      variants={itemVariants}
                      className="flex items-center bg-black/80 border border-white/10 rounded-lg p-4 hover:border-accent/30 transition-all duration-300"
                    >
                      <div className="mr-4 bg-accent/20 text-accent rounded-lg p-2">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-white font-medium">{item.event}</p>
                        <p className="text-gray-400 text-sm">{item.date}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Detailed schedule coming soon message */}
            <div className="mt-12 pt-8 border-t border-white/10 text-center">
              <div className="inline-flex items-center bg-black/80 border border-white/10 rounded-lg px-6 py-3">
                <svg className="w-5 h-5 text-accent mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-gray-300">Detailed hourly schedule will be announced closer to the event date</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
        
        {/* Countdown timer */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center"
        >
          <p className="text-gray-300 mb-4">Countdown to NASA Space Apps Challenge 2025</p>
          <div className="flex justify-center gap-4">
            <div className="w-20 h-20 bg-black/80 border border-white/10 rounded-lg flex flex-col items-center justify-center">
              <span className="text-2xl font-bold text-accent">{countdown.days}</span>
              <span className="text-xs text-gray-400">DAYS</span>
            </div>
            <div className="w-20 h-20 bg-black/80 border border-white/10 rounded-lg flex flex-col items-center justify-center">
              <span className="text-2xl font-bold text-accent">{countdown.hours}</span>
              <span className="text-xs text-gray-400">HOURS</span>
            </div>
            <div className="w-20 h-20 bg-black/80 border border-white/10 rounded-lg flex flex-col items-center justify-center">
              <span className="text-2xl font-bold text-accent">{countdown.minutes}</span>
              <span className="text-xs text-gray-400">MINUTES</span>
            </div>
            <div className="w-20 h-20 bg-black/80 border border-white/10 rounded-lg flex flex-col items-center justify-center">
              <span className="text-2xl font-bold text-accent">{countdown.seconds}</span>
              <span className="text-xs text-gray-400">SECONDS</span>
            </div>
          </div>
          
          <Link href="#locations">
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="inline-flex items-center px-6 py-3 bg-accent text-white rounded-full mt-8 hover:bg-red-700 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span>Register Now</span>
              <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default ScheduleSection;