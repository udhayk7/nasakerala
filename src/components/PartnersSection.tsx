import { motion } from 'framer-motion';
import Image from 'next/image';

const partners = [
  {
    id: 1,
    name: 'NASA',
    logo: '/assets/logo1.svg',
  },
  {
    id: 2,
    name: 'Kerala State IT Mission',
    logo: '/assets/logo2.svg',
  },
  {
    id: 3,
    name: 'Kerala Startup Mission',
    logo: '/assets/logo3.svg',
  },
  {
    id: 4,
    name: 'Tech Company 1',
    logo: '/assets/logo4.svg',
  },
  {
    id: 5,
    name: 'Tech Company 2',
    logo: '/assets/logo5.svg',
  },
  {
    id: 6,
    name: 'Tech Company 3',
    logo: '/assets/logo6.svg',
  },
];

const PartnersSection = () => {
  return (
    <section className="bg-[#0B1F3A] py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center text-4xl font-bold uppercase tracking-wider text-white"
        >
          Partners & Sponsors
        </motion.h2>

        <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-6">
          {partners.map((partner, index) => (
            <motion.div
              key={partner.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group flex items-center justify-center"
            >
              <div className="relative h-24 w-full">
                <Image
                  src={partner.logo}
                  alt={partner.name}
                  fill
                  className="object-contain filter transition-all duration-300 grayscale group-hover:grayscale-0"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;