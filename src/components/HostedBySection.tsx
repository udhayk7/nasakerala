import { motion } from 'framer-motion';
import Image from 'next/image';

const AnimatedSection = ({ children, className, id }: { children: React.ReactNode, className?: string, id?: string }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  return (
    <section id={id} className={`py-20 ${className || ''}`}>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {children}
      </motion.div>
    </section>
  );
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 }
  }
};

const HostedBySection = () => {
  return (
    <AnimatedSection className="bg-black" id="hosted-by">
      <div className="container mx-auto px-6 text-white text-center">
        <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-bold uppercase mb-12 tracking-wider">
          Hosted <span className="text-[#FC3D21]">By</span>
        </motion.h2>
        <motion.div variants={itemVariants} className="max-w-md mx-auto">
          <a 
            href="https://algondevelopercommunity.com/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="group block p-8 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-sm transition-all duration-300 hover:bg-white/10 hover:border-white/20"
          >
            <div className="relative h-24 w-full mb-6">
              <Image 
                src="/assets/adclogo.png" 
                alt="ADC Community Logo" 
                fill
                className="object-contain transition-transform duration-300 group-hover:scale-105"
                priority={true} // Added priority to ensure the logo loads quickly
              />
            </div>
            <p className="mt-6 text-2xl font-bold">ADC Community</p>
            <p className="text-gray-400 mt-2">A passionate community of developers and innovators dedicated to building the future.</p>
          </a>
        </motion.div>
      </div>
    </AnimatedSection>
  );
};

export default HostedBySection;