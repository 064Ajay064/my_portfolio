import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";

const educationData = [
    {
        institution: "Sri Ramakrishna Engineering college", // Placeholder
        degree: "B.Tech in Information Technology",
        duration: "2024 - 2028", // Approximate based on "Undergraduate"
        description: "Focused on Fullstack, cloud computing, and Artificial Intelligence.",
    },
    {
        institution: "Mahatma global gateway", // Placeholder
        degree: "Bio Maths Stream",
        duration: "2021 - 2023",
        description: "Foundation in Biology, Mathematics, and Physics.",
    },
];

const Education = () => {
    return (
        <section id="education" className="py-24 relative">
            <div className="max-w-4xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-12 flex items-center gap-4">
                        <span className="text-primary font-mono text-xl">04.</span> Education
                        <div className="h-px bg-white/10 flex-grow max-w-xs" />
                    </h2>
                </motion.div>

                <div className="relative border-l border-white/10 ml-3 md:ml-6 space-y-12">
                    {educationData.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2, duration: 0.6 }}
                            className="relative pl-8 md:pl-12"
                        >
                            {/* Timeline Dot */}
                            <div className="absolute -left-[9px] top-0 bg-background border-2 border-primary text-primary rounded-full p-1">
                                <GraduationCap size={16} />
                            </div>

                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                                <h3 className="text-xl font-bold text-gray-100">{item.institution}</h3>
                                <span className="font-mono text-sm text-primary/80">{item.duration}</span>
                            </div>
                            <h4 className="text-lg text-gray-300 mb-3">{item.degree}</h4>
                            <p className="text-gray-400 text-sm max-w-2xl leading-relaxed">
                                {item.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Education;
