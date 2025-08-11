'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef } from 'react';

const HeroSection = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const starsRef = useRef<{ x: number; y: number; radius: number; color: string; velocity: number }[]>([]);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    // Set canvas size to match window
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    // Create stars
    const createStars = () => {
      const stars = [];
      const starCount = Math.floor(window.innerWidth * window.innerHeight / 1000);
      
      for (let i = 0; i < starCount; i++) {
        const radius = Math.random() * 1.5;
        stars.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          radius: radius,
          color: i % 50 === 0 ? '#FC3D21' : i % 100 === 0 ? '#1D4ED8' : '#FFFFFF',
          velocity: radius * 0.1
        });
      }
      
      starsRef.current = stars;
    };
    
    createStars();
    
    // Animate stars
    let animationFrameId: number;
    
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Draw stars
      starsRef.current.forEach(star => {
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = star.color;
        ctx.fill();
        
        // Move star
        star.x -= star.velocity;
        
        // Reset star position if it goes off screen
        if (star.x < 0) {
          star.x = canvas.width;
          star.y = Math.random() * canvas.height;
        }
      });
      
      animationFrameId = requestAnimationFrame(animate);
    };
    
    animate();
    
    // Cleanup
    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);
  
  // Create nebula/galaxy effect with SVG filters
  const nebulaId = "nebula-filter";
  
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
    <section className="relative h-screen w-full overflow-hidden bg-black">
      {/* SVG Filters */}
      <svg className="absolute h-0 w-0">
        <filter id={nebulaId}>
          <feTurbulence type="fractalNoise" baseFrequency="0.01" numOctaves="3" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="50" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
      
      {/* Animated Stars Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0" />
      
      {/* Nebula/Galaxy Effects */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/4 left-1/4 h-96 w-96 rounded-full bg-blue-600/20 blur-[100px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-accent/20 blur-[100px] animate-pulse animation-delay-2000" />
      </div>
      
      {/* Additional Celestial Elements */}
      <div className="absolute inset-0">
        {/* Distant Planet */}
        <div className="absolute -right-20 top-1/4 h-40 w-40 rounded-full bg-gradient-to-br from-gray-700 to-gray-900 opacity-30">
          <div className="absolute inset-2 rounded-full bg-gradient-to-br from-gray-600 to-gray-800" />
        </div>
        
        {/* Shooting Stars */}
        <div className="absolute left-1/4 top-1/3 h-px w-16 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 animate-meteor" style={{ animationDelay: '3s' }} />
        <div className="absolute right-1/3 top-1/4 h-px w-20 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 animate-meteor" style={{ animationDelay: '6s' }} />
        <div className="absolute left-2/3 top-1/2 h-px w-12 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 animate-meteor" style={{ animationDelay: '9s' }} />
      </div>
      
      {/* Content Container */}
      <div className="relative z-10 flex h-full items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-6 text-4xl font-bold uppercase tracking-wider text-white sm:text-5xl md:text-6xl"
          >
            NASA Space Apps Challenge
            <br />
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
              Kerala 2025
            </motion.span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-8 text-lg text-gray-300 sm:text-xl md:text-2xl"
          >
            Where Kerala&apos;s Brightest Minds Meet the Universe
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col items-center justify-center space-y-4 sm:flex-row sm:space-x-4 sm:space-y-0"
          >
            <Link href="#locations">
              <motion.button 
                className="w-full rounded-full bg-[#FC3D21] px-8 py-3 font-semibold text-white transition-all hover:bg-[#FC3D21]/80 sm:w-auto"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Register Now
              </motion.button>
            </Link>
            <Link href="#about">
              <motion.button 
                className="w-full rounded-full border-2 border-white bg-transparent px-8 py-3 font-semibold text-white transition-all hover:bg-white/10 sm:w-auto"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Learn More
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;