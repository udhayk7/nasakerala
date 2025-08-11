'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { CalendarIcon, MapPinIcon, CheckCircleIcon, XCircleIcon, ArrowRightIcon, XMarkIcon } from '@heroicons/react/24/outline';
import { FaWhatsapp } from 'react-icons/fa';

const AnimatedSection = ({ children, className, id }: { children: React.ReactNode, className?: string, id?: string }) => {
  return (
    <section id={id} className={className}>
      {children}
    </section>
  );
};

const locations = [
  {
    id: 'pala',
    name: 'Pala',
    image: '/assets/pala.svg',
    venue: 'St. Thomas College, Pala',
    address: 'Arunapuram P.O., Pala, Kottayam, Kerala 686574',
    date: 'October 3-4, 2025',
    highlights: [
      'State-of-the-art labs',
      'Spacious hacking zones',
      'Dedicated mentorship areas',
      'High-speed internet access',
    ],
    mapLink: 'https://maps.app.goo.gl/examplePala',
    whatsappLink: "https://chat.whatsapp.com/your-pala-group-link"
  },
  {
    id: 'kannur',
    name: 'Kannur',
    image: '/assets/kannur.svg',
    venue: 'Government College of Engineering, Kannur',
    address: 'Mangattuparamba, Parassinikkadavu, Kannur, Kerala 670563',
    date: 'October 3-4, 2025',
    highlights: [
      'Modern infrastructure',
      'Collaborative workspaces',
      'Innovation hub access',
      'Networking opportunities',
    ],
    mapLink: 'https://maps.app.goo.gl/exampleKannur',
    whatsappLink: "https://chat.whatsapp.com/your-kannur-group-link"
  }
];

const LocationSection = () => {
  const [activeLocation, setActiveLocation] = useState('pala');
  const [showRegistrationForm, setShowRegistrationForm] = useState(false);
  const [formStatus, setFormStatus] = useState<{ success: boolean | null; message: string }>({ success: null, message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const formRef = useRef<HTMLDivElement>(null);
  const [ripple, setRipple] = useState<{ x: number, y: number, size: number } | null>(null);

  const currentFormLocation = locations.find(loc => loc.id === activeLocation);

  const handleRegisterClick = (locationId: string) => {
    setActiveLocation(locationId);
    setShowRegistrationForm(true);
    setFormStatus({ success: null, message: '' });
    setIsSubmitting(false);
    // Scroll to form after a short delay to allow state update
    setTimeout(() => {
      if (formRef.current) {
        formRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 100);
  };

  const handleFormSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormStatus({ success: null, message: '' });
    setIsSubmitting(true);

    const form = event.currentTarget;
    const formData = new FormData(form);
    const object = Object.fromEntries(formData.entries());
    const json = JSON.stringify(object);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: json,
      });
      const result = await response.json();
      if (result.success) {
        setFormStatus({ success: true, message: 'Registration successful! You will be redirected to the WhatsApp group shortly.' });
        form.reset();
        setTimeout(() => {
          window.open(currentFormLocation?.whatsappLink, '_blank');
        }, 1000); // Redirect after 1 second
      } else {
        setFormStatus({ success: false, message: result.message || 'Something went wrong. Please try again.' });
      }
    } catch (error) {
      console.error('Form submission error:', error);
      setFormStatus({ success: false, message: 'Network error. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRipple = (e: React.MouseEvent<HTMLButtonElement>) => {
    const button = e.currentTarget;
    const rect = button.getBoundingClientRect();
    setRipple({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      size: Math.max(rect.width, rect.height),
    });
    setTimeout(() => setRipple(null), 600); // Remove ripple after animation
  };

  return (
    <AnimatedSection className="bg-black py-16 relative overflow-hidden" id="locations">
      {/* Background glowing elements */}
      <div className="absolute -top-1/4 left-1/4 h-72 w-72 rounded-full bg-secondary-blue opacity-10 blur-3xl"></div>
      <div className="absolute -bottom-1/4 right-1/4 h-72 w-72 rounded-full bg-accent opacity-10 blur-3xl animation-delay-2000"></div>

      <div className="container mx-auto px-6 text-primary-text">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold uppercase text-center mb-12 tracking-wider"
        >
          Event <span className="text-accent">Locations</span>
        </motion.h2>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col md:flex-row justify-center gap-8 mb-12"
        >
          {locations.map((location) => (
            <motion.div
              key={location.id}
              whileHover={{ scale: 1.02 }}
              className={`relative flex-1 max-w-md bg-white/5 border rounded-xl overflow-hidden backdrop-blur-sm transition-all duration-300 cursor-pointer
                ${activeLocation === location.id ? 'border-accent scale-105 shadow-lg' : 'border-white/10 hover:border-white/20'}
              `}
              onClick={() => setActiveLocation(location.id)}
            >
              <div className="relative w-full h-48">
                <Image src={location.image} alt={location.name} layout="fill" objectFit="cover" className="rounded-t-xl" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                <h3 className="absolute bottom-4 left-4 text-4xl font-bold text-white">{location.name}</h3>
              </div>
              <div className="p-6">
                <p className="text-gray-300 mb-2 flex items-center"><MapPinIcon className="h-5 w-5 mr-2 text-gray-400" /> {location.venue}</p>
                <p className="text-gray-400 text-sm mb-4">{location.address}</p>
                <p className="text-gray-300 mb-6 flex items-center"><CalendarIcon className="h-5 w-5 mr-2 text-gray-400" /> {location.date}</p>
                <ul className="list-disc list-inside text-gray-300 mb-8">
                  {location.highlights.map((highlight, i) => (
                    <li key={i} className="flex items-start">
                      <span className="text-accent mr-2">•</span> {highlight}
                    </li>
                  ))}
                </ul>
                <a href={location.mapLink} target="_blank" rel="noopener noreferrer" className="text-secondary-blue hover:underline text-sm font-medium flex items-center justify-center">
                  View on Map <MapPinIcon className="h-4 w-4 ml-1" />
                </a>
                <motion.button
                  onClick={(e) => { e.stopPropagation(); handleRegisterClick(location.id); handleRipple(e); }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="relative mt-8 w-full bg-accent text-white px-6 py-3 rounded-full font-semibold uppercase tracking-wider shadow-lg hover:bg-red-700 transition duration-300 overflow-hidden flex items-center justify-center"
                >
                  Register for {location.name}
                  <ArrowRightIcon className="h-5 w-5 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
                  {ripple && (
                    <span
                      className="absolute bg-white opacity-30 rounded-full animate-ripple"
                      style={{
                        left: ripple.x - ripple.size / 2,
                        top: ripple.y - ripple.size / 2,
                        width: ripple.size,
                        height: ripple.size,
                      }}
                    />
                  )}
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <AnimatePresence>
          {showRegistrationForm && currentFormLocation && (
            <motion.div
              ref={formRef}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 50 }}
              transition={{ duration: 0.5 }}
              className="relative mt-16 bg-white/5 border border-white/10 rounded-xl p-8 backdrop-blur-sm max-w-3xl mx-auto"
            >
              <button
                onClick={() => setShowRegistrationForm(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors duration-200"
              >
                <XMarkIcon className="h-6 w-6" />
              </button>
              <h3 className="text-3xl font-bold text-white text-center mb-2">NASA Space Apps Kerala</h3>
              <p className="text-2xl font-bold text-accent text-center mb-8">{currentFormLocation.name} Registration</p>
              <form onSubmit={handleFormSubmit} className="space-y-6">
                <input type="hidden" name="access_key" value="ab607379-dec2-49cc-8002-50f992eeccec" />
                <input type="hidden" name="subject" value={`NASA Space Apps Kerala Registration - ${currentFormLocation.name.toUpperCase()}`} />
                <input type="hidden" name="from_name" value="NASA Space Apps Kerala" />
                <input type="hidden" name="form_name" value={`NASA Space Apps Kerala - ${currentFormLocation.name.toUpperCase()} REGISTRATION`} />
                <input type="hidden" name="registration_location" value={currentFormLocation.name} />
                <input type="checkbox" name="botcheck" className="hidden" style={{ display: 'none' }} />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="first_name" className="block text-gray-300 text-sm font-bold mb-2">First Name <span className="text-accent">*</span></label>
                    <input type="text" id="first_name" name="First Name" required className="shadow appearance-none border border-white/10 rounded w-full py-3 px-4 text-primary-text leading-tight focus:outline-none focus:shadow-outline bg-white/5 focus:border-accent transition duration-200" />
                  </div>
                  <div>
                    <label htmlFor="last_name" className="block text-gray-300 text-sm font-bold mb-2">Last Name <span className="text-accent">*</span></label>
                    <input type="text" id="last_name" name="Last Name" required className="shadow appearance-none border border-white/10 rounded w-full py-3 px-4 text-primary-text leading-tight focus:outline-none focus:shadow-outline bg-white/5 focus:border-accent transition duration-200" />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-gray-300 text-sm font-bold mb-2">Email <span className="text-accent">*</span></label>
                  <input type="email" id="email" name="Email" required className="shadow appearance-none border border-white/10 rounded w-full py-3 px-4 text-primary-text leading-tight focus:outline-none focus:shadow-outline bg-white/5 focus:border-accent transition duration-200" />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-gray-300 text-sm font-bold mb-2">Phone Number <span className="text-accent">*</span></label>
                  <input type="tel" id="phone" name="Phone Number" required className="shadow appearance-none border border-white/10 rounded w-full py-3 px-4 text-primary-text leading-tight focus:outline-none focus:shadow-outline bg-white/5 focus:border-accent transition duration-200" />
                </div>

                <div>
                  <label htmlFor="institution" className="block text-gray-300 text-sm font-bold mb-2">Institution/Organization <span className="text-accent">*</span></label>
                  <input type="text" id="institution" name="Institution/Organization" required className="shadow appearance-none border border-white/10 rounded w-full py-3 px-4 text-primary-text leading-tight focus:outline-none focus:shadow-outline bg-white/5 focus:border-accent transition duration-200" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="team_size" className="block text-gray-300 text-sm font-bold mb-2">Team Size <span className="text-accent">*</span></label>
                    <select id="team_size" name="Team Size" required className="shadow appearance-none border border-white/10 rounded w-full py-3 px-4 text-primary-text leading-tight focus:outline-none focus:shadow-outline bg-white/5 focus:border-accent transition duration-200">
                      <option value="">Select team size</option>
                      <option value="Individual">Individual</option>
                      <option value="Small team (2-3)">Small team (2-3)</option>
                      <option value="Full team (4-5)">Full team (4-5)</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="experience_level" className="block text-gray-300 text-sm font-bold mb-2">Experience Level <span className="text-accent">*</span></label>
                    <select id="experience_level" name="Experience Level" required className="shadow appearance-none border border-white/10 rounded w-full py-3 px-4 text-primary-text leading-tight focus:outline-none focus:shadow-outline bg-white/5 focus:border-accent transition duration-200">
                      <option value="">Select experience level</option>
                      <option value="Beginner">Beginner</option>
                      <option value="Intermediate">Intermediate</option>
                      <option value="Advanced">Advanced</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="why_participate" className="block text-gray-300 text-sm font-bold mb-2">Why do you want to participate? <span className="text-accent">*</span></label>
                  <textarea id="why_participate" name="Why Participate" rows={4} required className="shadow appearance-none border border-white/10 rounded w-full py-3 px-4 text-primary-text leading-tight focus:outline-none focus:shadow-outline bg-white/5 focus:border-accent transition duration-200"></textarea>
                </div>

                <div className="flex items-center">
                  <input type="checkbox" id="terms" name="Terms Accepted" required className="form-checkbox h-5 w-5 text-accent rounded border-gray-300 focus:ring-accent" />
                  <label htmlFor="terms" className="ml-2 text-gray-300 text-sm">I agree to the <a href="#" className="text-accent hover:underline">terms and conditions</a> <span className="text-accent">*</span></label>
                </div>

                <motion.button
                  type="submit"
                  className="relative w-full bg-accent text-white px-6 py-3 rounded-full font-semibold uppercase tracking-wider shadow-lg hover:bg-red-700 transition duration-300 mt-6 flex items-center justify-center"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleRipple}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                  ) : (
                    <>
                      Submit Registration for {currentFormLocation.name}
                      <ArrowRightIcon className="h-5 w-5 ml-2" />
                    </>
                  )}
                  {ripple && (
                    <span
                      className="absolute bg-white opacity-30 rounded-full animate-ripple"
                      style={{
                        left: ripple.x - ripple.size / 2,
                        top: ripple.y - ripple.size / 2,
                        width: ripple.size,
                        height: ripple.size,
                      }}
                    />
                  )}
                </motion.button>

                {formStatus.success !== null && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`mt-4 p-6 rounded-lg flex flex-col items-center justify-center text-center ${formStatus.success ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}
                  >
                    {formStatus.success ? <CheckCircleIcon className="h-12 w-12 mb-3" /> : <XCircleIcon className="h-12 w-12 mb-3" />}
                    <p className="text-lg font-semibold mb-4">{formStatus.message}</p>
                    {formStatus.success && (
                      <motion.a
                        href={currentFormLocation.whatsappLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center bg-[#25D366] text-white px-6 py-3 rounded-full font-semibold shadow-md hover:bg-[#1DA851] transition duration-300 mt-4"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <FaWhatsapp className="h-5 w-5 mr-2" /> Join {currentFormLocation.name} WhatsApp Group
                      </motion.a>
                    )}
                    <button
                      onClick={() => { setShowRegistrationForm(false); setFormStatus({ success: null, message: '' }); }}
                      className="mt-4 text-gray-400 hover:text-white transition-colors duration-200 text-sm"
                    >
                      Register for another location
                    </button>
                  </motion.div>
                )}
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </AnimatedSection>
  );
};

export default LocationSection;