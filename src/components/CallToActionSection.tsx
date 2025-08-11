'use client';

import { motion } from 'framer-motion';

const CallToActionSection = () => {
  // WhatsApp link with pre-filled message
  const sponsorWhatsAppLink = "https://wa.me/918590987893?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20sponsoring%20the%20NASA%20Space%20Apps%20Kerala%20event.";

  // Enhanced animation variants for the flowing text effect
  const flowingTextVariants = {
    animate: {
      backgroundPosition: ["0% center", "200% center"],
      transition: {
        duration: 15, // Increased duration for smoother effect
        ease: "easeInOut", // Changed from linear to easeInOut for smoother transitions
        repeat: Infinity,
        repeatType: "loop" // Ensures smooth looping
      },
    },
  };

  return (
    <section className="bg-black py-20 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-[#FC3D21]/20 blur-[100px]"></div>
        <div className="absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-[#FC3D21]/20 blur-[100px]"></div>
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mx-auto max-w-3xl text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-6 text-4xl font-bold uppercase tracking-wider text-white md:text-5xl"
          >
            Join the{" "}
            <motion.span 
              variants={flowingTextVariants}
              animate="animate"
              className="relative inline-block"
              style={{
                backgroundImage: "linear-gradient(90deg, #FC3D21, #FF7E00, #FC3D21, #FF7E00, #FC3D21)",
                backgroundSize: "300% auto", // Increased size for smoother transition
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                textFillColor: "transparent",
                filter: "drop-shadow(0 0 8px rgba(252, 61, 33, 0.5))"
              }}
            >
              Revolution
            </motion.span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-10 text-lg text-gray-300 md:text-xl"
          >
            Be part of something extraordinary. Sponsor NASA Space Apps Kerala and help shape the future of space innovation in God's Own Country.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col items-center justify-center"
          >
            <a
              href={sponsorWhatsAppLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center justify-center overflow-hidden rounded-full border-2 border-[#FC3D21] bg-transparent px-8 py-3 font-semibold text-white transition-all duration-300 hover:bg-[#FC3D21]"
            >
              <span className="relative z-10">Become a Sponsor</span>
              <div className="absolute inset-0 z-0 scale-x-0 bg-[#FC3D21] transition-transform duration-300 group-hover:scale-x-100"></div>
            </a>
          </motion.div>
          
          {/* Contact info */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8 text-sm text-gray-400"
          >
            For sponsorship inquiries: <a href={`tel:+918590987893`} className="text-[#FC3D21] hover:underline">+91 85909 87893</a>
          </motion.p>
        </div>
      </div>
    </section>
  );
};

export default CallToActionSection;