'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

// Define sponsor tiers and their logos
const sponsorTiers = [
  {
    tier: "Platinum",
    logos: [
      { name: "Platinum Sponsor 1", image: "/assets/logo1.svg" },
      { name: "Platinum Sponsor 2", image: "/assets/logo2.svg" },
      { name: "Platinum Sponsor 3", image: "/assets/logo3.svg" },
    ],
    size: "h-24", // Largest size for Platinum sponsors
    spacing: "space-x-24", // More spacing for Platinum sponsors
    opacity: "opacity-80", // Higher visibility for Platinum sponsors
    speed: 0.3 // Scrolling speed
  },
  {
    tier: "Gold",
    logos: [
      { name: "Gold Sponsor 1", image: "/assets/logo4.svg" },
      { name: "Gold Sponsor 2", image: "/assets/logo5.svg" },
      { name: "Gold Sponsor 3", image: "/assets/logo6.svg" },
      { name: "Gold Sponsor 4", image: "/assets/logo1.svg" },
    ],
    size: "h-20", // Large size for Gold sponsors
    spacing: "space-x-20", // More spacing for Gold sponsors
    opacity: "opacity-70", // Good visibility for Gold sponsors
    speed: 0.5 // Scrolling speed
  },
  {
    tier: "Silver",
    logos: [
      { name: "Silver Sponsor 1", image: "/assets/logo2.svg" },
      { name: "Silver Sponsor 2", image: "/assets/logo3.svg" },
      { name: "Silver Sponsor 3", image: "/assets/logo4.svg" },
      { name: "Silver Sponsor 4", image: "/assets/logo5.svg" },
      { name: "Silver Sponsor 5", image: "/assets/logo6.svg" },
    ],
    size: "h-16", // Medium size for Silver sponsors
    spacing: "space-x-16", // Medium spacing for Silver sponsors
    opacity: "opacity-60", // Medium visibility for Silver sponsors
    speed: 0.4 // Scrolling speed
  },
  {
    tier: "Bronze",
    logos: [
      { name: "Bronze Sponsor 1", image: "/assets/logo1.svg" },
      { name: "Bronze Sponsor 2", image: "/assets/logo2.svg" },
      { name: "Bronze Sponsor 3", image: "/assets/logo3.svg" },
      { name: "Bronze Sponsor 4", image: "/assets/logo4.svg" },
      { name: "Bronze Sponsor 5", image: "/assets/logo5.svg" },
      { name: "Bronze Sponsor 6", image: "/assets/logo6.svg" },
    ],
    size: "h-12", // Smaller size for Bronze sponsors
    spacing: "space-x-12", // Less spacing for Bronze sponsors
    opacity: "opacity-50", // Lower visibility for Bronze sponsors
    speed: 0.6 // Scrolling speed
  }
];

// Carousel component for a single tier
const LogoCarousel = ({ 
  logos, 
  direction = 1, 
  speed = 0.5,
  size = "h-16",
  spacing = "space-x-16",
  opacity = "opacity-60"
}: { 
  logos: any[], 
  direction?: number, 
  speed?: number,
  size?: string,
  spacing?: string,
  opacity?: string
}) => {
  const carouselRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number | null>(null);
  
  useEffect(() => {
    if (!carouselRef.current) return;
    
    // Make sure we have enough logos to scroll
    const minLogosNeeded = Math.ceil(window.innerWidth / 200) + 1;
    
    // Duplicate logos if needed to ensure smooth scrolling
    const container = carouselRef.current;
    const scrollAmount = speed * direction;
    let position = 0;
    
    const animate = () => {
      if (!container) return;
      
      position += scrollAmount;
      
      // Reset position when we've scrolled a full logo width
      const scrollWidth = container.scrollWidth / 2;
      
      if (position > scrollWidth) {
        position = 0;
      } else if (position < 0) {
        position = scrollWidth;
      }
      
      container.scrollLeft = position;
      animationRef.current = requestAnimationFrame(animate);
    };
    
    animationRef.current = requestAnimationFrame(animate);
    
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [direction, speed]);
  
  // Ensure we have enough logos for a continuous scroll
  const displayLogos = [...logos, ...logos, ...logos, ...logos];
  
  return (
    <div className="relative w-full overflow-hidden">
      <div 
        ref={carouselRef}
        className={`flex w-full ${spacing} overflow-x-scroll py-4 scrollbar-hide`}
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {displayLogos.map((logo, index) => (
          <div 
            key={`${logo.name}-${index}`} 
            className={`flex ${size} w-auto shrink-0 items-center justify-center`}
          >
            <img 
              src={logo.image} 
              alt={logo.name} 
              className={`h-auto max-h-full w-auto max-w-full object-contain ${opacity} grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0`}
            />
          </div>
        ))}
      </div>
      
      {/* Gradient fade on edges */}
      <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-black to-transparent"></div>
      <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-black to-transparent"></div>
    </div>
  );
};

const SponsorCarouselSection = () => {
  return (
    <section className="bg-black py-8 border-t border-b border-white/5">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-center mb-6"
        >
          <span className="text-sm font-medium uppercase tracking-wider text-gray-400">Proudly Sponsored By</span>
        </motion.div>
        
        <div className="space-y-12">
          {sponsorTiers.map((tier, index) => (
            <div key={tier.tier} className="space-y-2">
              <div className="flex items-center justify-center space-x-2">
                <div className="h-px flex-1 bg-white/10"></div>
                <h3 className={`text-sm font-medium uppercase tracking-wider ${tier.tier === 'Platinum' ? 'text-[#FC3D21] text-base' : tier.tier === 'Gold' ? 'text-yellow-400' : tier.tier === 'Silver' ? 'text-gray-300' : 'text-amber-700'}`}>
                  {tier.tier}
                </h3>
                <div className="h-px flex-1 bg-white/10"></div>
              </div>
              
              <LogoCarousel 
                logos={tier.logos} 
                direction={index % 2 === 0 ? 1 : -1} 
                speed={tier.speed}
                size={tier.size}
                spacing={tier.spacing}
                opacity={tier.opacity}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SponsorCarouselSection;