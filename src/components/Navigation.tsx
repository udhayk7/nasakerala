'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

const navItems = [
  { name: 'About', href: '#about', sectionId: 'about' },
  { name: 'Themes', href: '#themes', sectionId: 'themes' },
  { name: 'How It Works', href: '#how-it-works', sectionId: 'how-it-works' },
  { name: 'Locations', href: '#locations', sectionId: 'locations' },
  { name: 'Schedule', href: '#schedule', sectionId: 'schedule' },
  { name: 'Previous Events', href: '#previous-events', sectionId: 'previous-events' },
  { name: 'Upcoming Events', href: '#upcoming-events', sectionId: 'upcoming-events' },
  { name: 'Hosted By', href: '#hosted-by', sectionId: 'hosted-by' },
];

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      // Handle navbar background
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Handle active section detection
      const sections = navItems.map(item => item.sectionId);
      let currentSection = '';
      
      // Find which section is currently in view
      sections.forEach(sectionId => {
        const element = document.getElementById(sectionId);
        if (element) {
          const rect = element.getBoundingClientRect();
          // Consider a section in view if its top is near the top of the viewport
          // or if we're scrolled within the section
          if (rect.top <= 150 && rect.bottom >= 150) {
            currentSection = sectionId;
          }
        }
      });
      
      // Special case for hero section (top of page)
      if (window.scrollY < 100) {
        currentSection = '';
      }
      
      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    // Initial check
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-black/90 py-2 shadow-lg backdrop-blur-md'
          : 'bg-transparent py-4'
      }`}
    >
      <div className="container mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="relative h-12 w-40">
          <Image
            src="/assets/logo.png"
            alt="NASA Space Apps Kerala"
            fill
            className="object-contain"
            priority
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:block">
          <ul className="flex space-x-6">
            {navItems.map((item) => (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className={`text-sm font-medium text-white transition-all duration-300 hover:text-[#FC3D21] relative
                    ${activeSection === item.sectionId ? 'text-[#FC3D21]' : ''}`}
                >
                  {item.name}
                  {activeSection === item.sectionId && (
                    <motion.span 
                      className="absolute -bottom-2 left-0 h-0.5 w-full bg-[#FC3D21]"
                      layoutId="navbar-underline"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                    />
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Register Button */}
        <div className="hidden md:block">
          <Link
            href="#locations"
            className="rounded-full bg-[#FC3D21] px-6 py-2 font-semibold text-white transition-all hover:bg-[#FC3D21]/80"
          >
            Register
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="text-white md:hidden"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              className="h-6 w-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              className="h-6 w-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-black/95 backdrop-blur-md md:hidden"
          >
            <div className="container mx-auto px-4 py-4 sm:px-6 lg:px-8">
              <ul className="space-y-4">
                {navItems.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className={`block text-white transition-colors hover:text-[#FC3D21] relative
                        ${activeSection === item.sectionId ? 'text-[#FC3D21]' : ''}`}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {item.name}
                      {activeSection === item.sectionId && (
                        <span className="absolute -bottom-1 left-0 h-0.5 w-16 bg-[#FC3D21]" />
                      )}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="#locations"
                    className="block rounded-full bg-[#FC3D21] px-6 py-2 text-center font-semibold text-white transition-all hover:bg-[#FC3D21]/80"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Register
                  </Link>
                </li>
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navigation;