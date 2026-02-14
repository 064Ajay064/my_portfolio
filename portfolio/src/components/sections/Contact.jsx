import { motion } from "framer-motion";
import { Mail, Linkedin, Github } from "lucide-react";

const Contact = () => {
    return (
        <section id="contact" className="py-24 relative flex items-center justify-center min-h-[60vh]">
            <div className="max-w-3xl mx-auto px-6 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <p className="text-accent font-mono mb-6">05. What's Next?</p>
                    <h2 className="text-4xl md:text-5xl font-bold text-primary mb-8 tracking-tight">
                        Get In Touch
                    </h2>
                    <p className="text-secondary text-lg leading-relaxed mb-12 max-w-xl mx-auto">
                        I'm currently looking for new opportunities as an intern or entry-level developer.
                        Whether you have a question or just want to say hi, I'll try my best to get back to you!
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                        <a
                            href="mailto:ajaykrishnan342005@gmail.com"
                            className="px-8 py-4 rounded-full bg-accent text-background font-semibold hover:scale-105 transition-all duration-300 flex items-center gap-2 shadow-[0_0_20px_rgba(56,189,248,0.2)]"
                        >
                            <Mail size={20} />
                            Say Hello
                        </a>
                        <div className="flex gap-4">
                            <a href="https://www.linkedin.com/in/ajay-krishnan-" target="_blank" rel="noopener noreferrer" className="p-4 rounded-full bg-surface border border-white/5 hover:border-accent/20 hover:bg-surface-highlight text-muted hover:text-accent transition-all hover:-translate-y-1" aria-label="LinkedIn">
                                <Linkedin size={20} />
                            </a>
                            <a href="https://github.com/064Ajay064" target="_blank" rel="noopener noreferrer" className="p-4 rounded-full bg-surface border border-white/5 hover:border-accent/20 hover:bg-surface-highlight text-muted hover:text-accent transition-all hover:-translate-y-1" aria-label="GitHub">
                                <Github size={20} />
                            </a>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Contact;
