import { motion } from "framer-motion";
import { Link } from "react-scroll";
import { ArrowDown } from "lucide-react";

const Hero = () => {
    return (
        <section
            id="hero"
            className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16"
        >
            <div className="text-center z-10 max-w-4xl mx-auto px-4">
                {/* Floating background elements specifically for Hero */}
                <motion.div
                    animate={{
                        y: [0, -20, 0],
                        opacity: [0.5, 0.8, 0.5],
                    }}
                    transition={{
                        duration: 6,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    className="absolute top-20 left-10 w-64 h-64 bg-accent/10 rounded-full blur-3xl -z-10"
                />
                <motion.div
                    animate={{
                        y: [0, 20, 0],
                        opacity: [0.3, 0.6, 0.3],
                    }}
                    transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 1,
                    }}
                    className="absolute bottom-20 right-10 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10"
                />

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-accent font-medium tracking-widest mb-4 text-sm"
                >
                    HELLO, I'M
                </motion.p>

                <motion.h1
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-5xl md:text-8xl font-bold mb-6 tracking-tighter text-primary"
                >
                    Ajay Krishnan
                </motion.h1>

                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="text-2xl md:text-3xl text-secondary mb-8 font-light"
                >
                    IT Undergraduate <span className="text-accent">|</span> ML & Cloud Enthusiast
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    className="text-lg text-muted mb-10 max-w-2xl mx-auto leading-relaxed"
                >
                    Building intelligent systems and robust software solutions with a focus on minimalism and performance.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4"
                >
                    <a
                        href="/resume.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-8 py-3 rounded-full bg-accent text-background font-semibold hover:scale-105 transition-transform shadow-[0_0_20px_rgba(56,189,248,0.3)] w-full sm:w-auto"
                    >
                        View Resume
                    </a>
                    <Link
                        to="projects"
                        smooth={true}
                        duration={500}
                        className="px-8 py-3 rounded-full border border-white/10 text-primary font-medium hover:bg-white/5 transition-colors cursor-pointer w-full sm:w-auto"
                    >
                        View Work
                    </Link>
                </motion.div>
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 text-muted animate-bounce"
            >
                <ArrowDown size={24} />
            </motion.div>
        </section>
    );
};

export default Hero;
