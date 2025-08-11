import { motion } from 'framer-motion';

const UpcomingEventsSection = () => {
    const events = [
        {
            title: "Intro to Space Apps: Webinar",
            date: "September 5, 2025",
            description: "Join us for an introductory webinar to learn all about the NASA Space Apps Challenge, the themes, and how to get started."
        },
        {
            title: "Team Formation Mixer",
            date: "September 12, 2025",
            description: "Looking for a team? Meet other participants, share ideas, and form the perfect team for the hackathon."
        },
        {
            title: "Tech Workshop: Using NASA APIs",
            date: "September 19, 2025",
            description: "A hands-on workshop guiding you through accessing and utilizing NASA's powerful open-source data and APIs."
        }
    ];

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
                    Upcoming <span className="text-[#FC3D21]">Events</span>
                </motion.h2>

                <div className="grid gap-8 md:grid-cols-3">
                    {events.map((event, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className="group rounded-lg bg-white/5 p-6 transition-all hover:bg-white/10"
                        >
                            <div className="mb-4 flex items-center">
                                <div className="mr-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#FC3D21]/10">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="h-6 w-6 text-[#FC3D21]"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                                        />
                                    </svg>
                                </div>
                                <p className="text-sm font-semibold text-[#FC3D21]">{event.date}</p>
                            </div>
                            <h3 className="mb-3 text-xl font-semibold text-white group-hover:text-[#FC3D21] transition-colors">
                                {event.title}
                            </h3>
                            <p className="text-gray-300">{event.description}</p>
                            <div className="mt-4 flex">
                                <a
                                    href="#"
                                    className="inline-flex items-center text-sm font-medium text-[#FC3D21] hover:underline"
                                >
                                    Register
                                    <svg
                                        className="ml-1 h-4 w-4"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M9 5l7 7-7 7"
                                        />
                                    </svg>
                                </a>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="mt-12 text-center"
                >
                    <a
                        href="#"
                        className="inline-flex items-center rounded-full border-2 border-[#FC3D21] bg-transparent px-6 py-3 font-semibold text-white transition-all hover:bg-[#FC3D21]/10"
                    >
                        View All Events
                        <svg
                            className="ml-2 h-5 w-5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M14 5l7 7m0 0l-7 7m7-7H3"
                            />
                        </svg>
                    </a>
                </motion.div>
            </div>
        </section>
    );
};

export default UpcomingEventsSection;