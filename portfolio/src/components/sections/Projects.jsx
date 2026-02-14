import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";

const projects = [
    {
        title: "Attention-Enhanced CNN–LSTM Arrhythmia Detector",
        description:
            "A deep learning model designed to detect cardiac arrhythmias from ECG signals. Utilizes a hybrid CNN-LSTM architecture with attention mechanisms to focus on critical signal features, improving classification accuracy.",
        tech: ["Python", "TensorFlow", "Keras", "NumPy", "Scikit-learn"],
        github: "https://github.com/064Ajay064/Arrythymia-detector-mp",
        external: "#",
        image: "/arrythmia.jpeg",
    },
    {
        title: "Kerala Migrants Health Record System",
        description:
            "A centralized health record management system for migrant workers in Kerala. Features secure data storage, easy access for healthcare providers, and multilingual support to overcome language barriers.",
        tech: ["HTML", "CSS", "Flask", "SQLite", "Python"],
        github: "https://github.com/064Ajay064/migrants_record_management_system_SIH",
        external: "#",
        image: "/healthrec.jpg",
    },
];

const Projects = () => {
    return (
        <section id="projects" className="py-24 relative">
            <div className="max-w-6xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-12 flex items-center gap-4 text-primary">
                        <span className="text-accent font-mono text-xl">03.</span> Some Things I've Built
                        <div className="h-px bg-white/10 flex-grow max-w-xs" />
                    </h2>
                </motion.div>

                <div className="space-y-32">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.8 }}
                            className={`flex flex-col ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                                } gap-12 items-center`}
                        >
                            {/* Project Image */}
                            <div className="w-full md:w-3/5 h-[300px] md:h-[360px] bg-surface rounded-2xl relative overflow-hidden group border border-white/5 shadow-xl hover:shadow-2xl hover:shadow-accent/5 transition-all duration-500 hover:-translate-y-2">
                                <div className="absolute inset-0 bg-surface/20 group-hover:bg-transparent transition-colors duration-300 z-10" />
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105"
                                />
                            </div>

                            {/* Project Info */}
                            <div className={`w-full md:w-2/5 flex flex-col ${index % 2 === 0 ? "md:items-end text-right" : "md:items-start text-left"} z-10 pointer-events-none md:pointer-events-auto`}>
                                <p className="font-mono text-accent text-sm mb-2 tracking-wide">Featured Project</p>
                                <h3 className="text-2xl md:text-3xl font-bold text-primary mb-4 hover:text-accent transition-colors cursor-pointer">
                                    {project.title}
                                </h3>

                                <div className={`bg-surface-highlight p-6 md:p-8 rounded-xl border border-white/5 shadow-lg ${index % 2 === 0 ? "md:-ml-16" : "md:-mr-16"} mb-6 backdrop-blur-sm z-20`}>
                                    <p className="text-secondary text-base leading-relaxed">
                                        {project.description}
                                    </p>
                                </div>

                                <ul className={`flex flex-wrap gap-4 text-sm font-mono text-muted mb-8 ${index % 2 === 0 ? "justify-end" : "justify-start"}`}>
                                    {project.tech.map((tech) => (
                                        <li key={tech} className="bg-surface px-2 py-1 rounded border border-white/5">{tech}</li>
                                    ))}
                                </ul>

                                <div className={`flex gap-6 text-muted ${index % 2 === 0 ? "justify-end" : "justify-start"}`}>
                                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">
                                        <Github size={22} />
                                    </a>
                                    <a href={project.external} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">
                                        <ExternalLink size={22} />
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
