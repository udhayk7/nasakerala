'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

const steps = [
  {
    id: 1,
    title: 'Register',
    description: 'Sign up individually or with your team to secure your spot in the challenge.',
    icon: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=2936&auto=format&fit=crop',
    iconAlt: 'Registration form'
  },
  {
    id: 2,
    title: 'Form a Team',
    description: 'Collaborate with up to 6 members or join as an individual and we\'ll help you find teammates.',
    icon: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2940&auto=format&fit=crop',
    iconAlt: 'Team collaboration'
  },
  {
    id: 3,
    title: 'Pick a Challenge',
    description: 'Choose from NASA\'s curated list of space challenges that interest your team.',
    icon: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2944&auto=format&fit=crop',
    iconAlt: 'Space challenges'
  },
  {
    id: 4,
    title: 'Build a Solution',
    description: 'Work with mentors and use NASA data to create innovative solutions during the hackathon.',
    icon: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?q=80&w=2940&auto=format&fit=crop',
    iconAlt: 'Building solution'
  },
  {
    id: 5,
    title: 'Submit & Present',
    description: 'Submit your project and present to judges for a chance to win global recognition.',
    icon: 'https://images.unsplash.com/photo-1551818255-e6e10975bc17?q=80&w=2728&auto=format&fit=crop',
    iconAlt: 'Presentation'
  }
];

const HowItWorksSection = () => {
  return (
    <section className="bg-black relative py-24 overflow-hidden" id="how-it-works">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent"></div>
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent"></div>
      
      <div className="absolute -left-64 top-1/4 w-96 h-96 rounded-full bg-accent/10 blur-[100px]"></div>
      <div className="absolute -right-64 bottom-1/4 w-96 h-96 rounded-full bg-blue-600/10 blur-[100px]"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold uppercase tracking-wider text-white mb-6">
            How It <span className="text-accent">Works</span>
          </h2>
          <p className="text-gray-300 text-lg">
            From registration to presentation, follow these steps to participate in the NASA Space Apps Challenge and make your mark on space innovation.
          </p>
        </motion.div>

        {/* Desktop timeline (hidden on mobile) */}
        <div className="hidden md:block relative mb-20">
          {/* Connecting line */}
          <div className="absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-accent/40 via-white/20 to-accent/40"></div>
          
          <div className="flex justify-between relative">
            {steps.map((step, index) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: index % 2 === 0 ? 20 : -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`w-1/5 px-4 flex flex-col items-center ${index % 2 === 0 ? 'pt-16' : 'pb-16'}`}
              >
                {/* Step number with icon */}
                <div className="relative">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-accent to-red-700 flex items-center justify-center text-white text-2xl font-bold shadow-lg shadow-accent/30 z-20">
                    {step.id}
                  </div>
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-accent/20 rounded-full blur-md"></div>
                </div>
                
                {/* Content - alternating top/bottom */}
                <div className={`mt-6 ${index % 2 === 0 ? 'order-last' : 'order-first'}`}>
                  <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl hover:bg-white/10 hover:border-accent/30 transition-all duration-300 group overflow-hidden">
                    <div className="h-40 relative">
                      <Image 
                        src={step.icon} 
                        alt={step.iconAlt}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/70"></div>
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-accent transition-colors duration-300">{step.title}</h3>
                      <p className="text-gray-400 text-sm">{step.description}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile timeline (visible only on mobile) */}
        <div className="md:hidden">
          <div className="relative pl-10">
            {/* Vertical line */}
            <div className="absolute left-4 top-0 bottom-0 w-1 bg-gradient-to-b from-accent via-white/20 to-accent"></div>
            
            {steps.map((step, index) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="mb-12 last:mb-0 relative"
              >
                {/* Step number with glow */}
                <div className="absolute left-0 top-0 -translate-x-1/2 w-8 h-8 rounded-full bg-gradient-to-br from-accent to-red-700 flex items-center justify-center text-white font-bold shadow-lg shadow-accent/30 z-20">
                  {step.id}
                </div>
                
                <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl hover:bg-white/10 hover:border-accent/30 transition-all duration-300 overflow-hidden">
                  <div className="h-32 relative">
                    <Image 
                      src={step.icon} 
                      alt={step.iconAlt}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/70"></div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                    <p className="text-gray-400">{step.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Featured image and CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-20 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden"
        >
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="relative h-64 md:h-auto">
              <Image 
                src="https://images.unsplash.com/photo-1541185933-ef5d8ed016c2?q=80&w=2940&auto=format&fit=crop" 
                alt="NASA Space Apps Challenge"
                fill
                className="object-cover"
              />
            </div>
            <div className="p-8 md:p-12 flex flex-col justify-center">
              <h3 className="text-3xl font-bold text-white mb-4">Ready for the Challenge?</h3>
              <p className="text-gray-300 mb-8">
                The NASA Space Apps Challenge is more than just a hackathon—it's a global movement of problem-solvers, 
                scientists, storytellers, builders, and technologists coming together to address challenges we face on 
                Earth and in space.
              </p>
              <a 
                href="#locations" 
                className="inline-flex items-center self-start px-8 py-4 bg-accent text-white rounded-full hover:bg-red-700 transition-all duration-300 font-semibold text-lg shadow-lg shadow-accent/20"
              >
                Register Now
                <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorksSection;