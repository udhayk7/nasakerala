'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';

const FooterSection = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-transparent z-10 pb-8">
      {/* Floating footer card */}
      <div className="container mx-auto px-6">
        <div className="relative mt-20 mb-8 rounded-2xl overflow-hidden">
          {/* Background with gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black to-black/80"></div>
          
          {/* Animated dot pattern */}
          <div 
            className="absolute inset-0 opacity-10" 
            style={{
              backgroundImage: 'radial-gradient(circle, #FC3D21 1px, transparent 1px)',
              backgroundSize: '20px 20px'
            }}
          ></div>
          
          {/* Glowing accent elements */}
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-accent rounded-full mix-blend-overlay filter blur-[100px] opacity-20"></div>
          <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-blue-600 rounded-full mix-blend-overlay filter blur-[100px] opacity-10"></div>
          
          <div className="relative z-10 py-16 px-8">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
              {/* Logo and info - 4 columns */}
              <div className="md:col-span-4 flex flex-col">
                <div className="relative h-12 w-40 mb-6">
                  <Image 
                    src="/assets/logo.png" 
                    alt="NASA Space Apps Kerala Logo" 
                    fill
                    className="object-contain"
                  />
                </div>
                <p className="text-gray-400 mb-6">
                  NASA Space Apps Challenge Kerala brings together coders, scientists, designers, storytellers, makers, and technologists to address challenges we face on Earth and in space.
                </p>
                <div className="mt-auto">
                  <p className="text-gray-500 text-sm">
                    &copy; {currentYear} NASA Space Apps Kerala. All rights reserved.
                  </p>
                </div>
              </div>
              
              {/* Quick links - 2 columns */}
              <div className="md:col-span-2">
                <h3 className="text-white font-bold mb-4 text-lg">About</h3>
                <ul className="space-y-2">
                  <li>
                    <Link href="#about" className="text-gray-400 hover:text-accent transition-colors duration-300">
                      About Event
                    </Link>
                  </li>
                  <li>
                    <Link href="#themes" className="text-gray-400 hover:text-accent transition-colors duration-300">
                      Themes
                    </Link>
                  </li>
                  <li>
                    <Link href="#how-it-works" className="text-gray-400 hover:text-accent transition-colors duration-300">
                      How It Works
                    </Link>
                  </li>
                  <li>
                    <Link href="#schedule" className="text-gray-400 hover:text-accent transition-colors duration-300">
                      Schedule
                    </Link>
                  </li>
                </ul>
              </div>
              
              {/* Resources - 2 columns */}
              <div className="md:col-span-2">
                <h3 className="text-white font-bold mb-4 text-lg">Resources</h3>
                <ul className="space-y-2">
                  <li>
                    <a href="https://www.spaceappschallenge.org/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-accent transition-colors duration-300">
                      Global Site
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-gray-400 hover:text-accent transition-colors duration-300">
                      FAQ
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-gray-400 hover:text-accent transition-colors duration-300">
                      Resources
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-gray-400 hover:text-accent transition-colors duration-300">
                      Terms
                    </a>
                  </li>
                </ul>
              </div>
              
              {/* Contact - 4 columns */}
              <div className="md:col-span-4">
                <h3 className="text-white font-bold mb-4 text-lg">Contact Us</h3>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <svg className="w-5 h-5 text-accent mt-1 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <div>
                      <p className="text-gray-300">Kerala, India</p>
                      <p className="text-gray-400">Multiple locations across Kerala</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <svg className="w-5 h-5 text-accent mt-1 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <div>
                      <a href="mailto:support@nasaspaceappskerala.com" className="text-gray-300 hover:text-accent">info@nasaspaceappskerala.com</a>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <svg className="w-5 h-5 text-accent mt-1 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <div>
                      <a href="tel:+918590987893" className="text-gray-300 hover:text-accent">+91 98765 43210</a>
                    </div>
                  </div>
                </div>
                
                {/* Social media links - Removed NASA Space Apps Kerala link */}
                <div className="mt-6">
                  <h4 className="text-white font-medium mb-3">Follow Us</h4>
                  <div className="flex space-x-4">
                    {/* ADC Logo */}
                    <motion.a 
                      whileHover={{ scale: 1.1 }} 
                      whileTap={{ scale: 0.9 }}
                      href="https://algondevelopercommunity.com" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent/20 transition-colors duration-300"
                    >
                      <div className="relative h-6 w-6">
                        <Image 
                          src="/assets/adclogo.png" 
                          alt="Algon Developer Community" 
                          fill
                          className="object-contain"
                          priority={true}
                        />
                      </div>
                    </motion.a>
                    {/* Instagram - kept */}
                    <motion.a 
                      whileHover={{ scale: 1.1 }} 
                      whileTap={{ scale: 0.9 }}
                      href="https://www.instagram.com/adc_global?igsh=OTY0b2MzZG1qeDh5" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent/20 transition-colors duration-300"
                    >
                      <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd"></path>
                      </svg>
                    </motion.a>
                    {/* LinkedIn - kept */}
                    <motion.a 
                      whileHover={{ scale: 1.1 }} 
                      whileTap={{ scale: 0.9 }}
                      href="https://www.linkedin.com/company/algondevelopercommunity/" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent/20 transition-colors duration-300"
                    >
                      <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"></path>
                      </svg>
                    </motion.a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Bottom footer */}
        <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left border-t border-white/10 pt-6">
          <div className="text-gray-500 text-sm mb-4 md:mb-0 flex items-center justify-center md:justify-start">
            <span>Designed with ❤️ by</span>
            <a 
              href="https://algondevelopercommunity.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="ml-1 flex items-center hover:text-accent transition-colors duration-300"
            >
              <span className="mr-2">Algon Developer Community</span>
              <div className="relative h-6 w-6">
                <Image 
                  src="/assets/adclogo.png" 
                  alt="ADC Logo" 
                  fill
                  className="object-contain"
                  priority={true}
                />
              </div>
            </a>
          </div>
          <div className="flex flex-wrap justify-center md:justify-end gap-6">
            <a href="#" className="text-gray-500 text-sm hover:text-accent transition-colors duration-300">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-500 text-sm hover:text-accent transition-colors duration-300">
              Terms of Service
            </a>
            <a href="#" className="text-gray-500 text-sm hover:text-accent transition-colors duration-300">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;