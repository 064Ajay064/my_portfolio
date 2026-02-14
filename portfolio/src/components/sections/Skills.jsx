import { motion } from "framer-motion";

const skillsData = [
    {
        category: "Languages",
        skills: ["Python", "JavaScript (ES6+)", "C++", "SQL", "HTML/CSS"],
    },
    {
        category: "Frameworks & Libraries",
        skills: [
            "React",
            "Node.js",
            "Tailwind CSS",
            "TensorFlow",
            "PyTorch",
            "OpenCV",
        ],
    },
    {
        category: "Tools & Platforms",
        skills: ["Git", "GitHub", "VS Code", "Vercel", "Firebase"],
    },
];

const Skills = () => {
    return (
        <section id="skills" className="py-24 relative">
            <div className="max-w-6xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className="mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-8 flex items-center gap-4">
                        <span className="text-primary font-mono text-xl">02.</span> Skills
                        <div className="h-px bg-white/10 flex-grow max-w-xs" />
                    </h2>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-8">
                    {skillsData.map((category, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2, duration: 0.6 }}
                            className="bg-white/5 border border-white/5 rounded-2xl p-6 hover:bg-white/10 hover:border-white/10 transition-all duration-300 backdrop-blur-sm group"
                        >
                            <h3 className="text-xl font-bold mb-6 text-gray-200 group-hover:text-primary transition-colors">
                                {category.category}
                            </h3>
                            <div className="flex flex-wrap gap-3">
                                {category.skills.map((skill, i) => (
                                    <span
                                        key={i}
                                        className="px-3 py-1 text-sm bg-white/5 text-gray-400 rounded-full border border-white/5 hover:text-white hover:border-primary/50 transition-colors cursor-default"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
