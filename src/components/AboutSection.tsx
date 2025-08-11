import { motion } from 'framer-motion';
import Image from 'next/image';

const AboutSection = () => {
  return (
    <section className="bg-black py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center text-4xl font-bold uppercase tracking-wider text-white"
        >
          About the <span className="text-[#FC3D21]">Event</span>
        </motion.h2>

        <div className="grid gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-center space-y-6 text-gray-300"
          >
            <p className="text-lg">
              NASA Space Apps Challenge is the largest annual global hackathon that
              engages thousands of citizens across the globe to work with NASA's
              open data to solve real-world problems on Earth and in space.
            </p>
            <p className="text-lg">
              The Kerala edition brings together the brightest minds from God's Own
              Country, combining our rich heritage of scientific thinking with
              cutting-edge space technology. This unique blend of traditional
              wisdom and modern innovation makes Kerala's participation special in
              the global Space Apps community.
            </p>
            <p className="text-lg">
              Join us for an incredible 48-hour journey where you'll collaborate
              with fellow innovators, work with NASA's data, and create solutions
              that could help shape the future of space exploration and life on
              Earth.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative h-[400px] overflow-hidden rounded-lg lg:h-[500px]"
          >
            <Image
              src="/assets/pic/WhatsApp Image 2025-08-11 at 12.29.36.jpeg"
              alt="NASA Space Apps Kerala"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;