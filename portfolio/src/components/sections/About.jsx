import { motion } from "framer-motion";

const About = () => {
    return (
        <section id="about" className="py-24 relative">
            <div className="max-w-4xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-8 flex items-center gap-4 text-primary">
                        <span className="text-accent font-mono text-xl">01.</span> About Me
                        <div className="h-px bg-white/10 flex-grow max-w-xs" />
                    </h2>

                    <div className="grid md:grid-cols-3 gap-12">
                        <div className="md:col-span-2 text-secondary leading-relaxed text-lg space-y-4">
                            <p>
                                Hello! My name is Ajay and I enjoy building solutions for modern problems in healthcare domain.
                                My interest in software development started back when I explored how systems interact,
                                fast-forward to today, and I've had the privilege of working on meaningful projects in
                                <span className="text-accent font-medium"> AI and full-stack development</span>.
                            </p>
                            <p>
                                I am currently an IT Undergraduate, focused on building accessible, human-centered products.
                                I thrive on solving complex problems with clean code and efficient architecture.
                            </p>
                            <p>
                                Here are a few technologies I've been working with recently:
                            </p>
                            <ul className="grid grid-cols-2 gap-2 text-sm font-mono mt-4 text-muted">
                                <li className="flex items-center gap-2"><span className="text-accent">▹</span> JavaScript (ES6+)</li>
                                <li className="flex items-center gap-2"><span className="text-accent">▹</span> React</li>
                                <li className="flex items-center gap-2"><span className="text-accent">▹</span> Python</li>
                                <li className="flex items-center gap-2"><span className="text-accent">▹</span> TensorFlow / PyTorch</li>
                                <li className="flex items-center gap-2"><span className="text-accent">▹</span> Node.js</li>
                                <li className="flex items-center gap-2"><span className="text-accent">▹</span> SQL / NoSQL</li>
                            </ul>
                        </div>

                        <div className="relative group">
                            {/* Image Placeholder or Abstract Representation */}
                            <div className="aspect-square rounded-2xl bg-surface border border-white/5 flex items-center justify-center relative overflow-hidden group-hover:border-accent/50 transition-colors duration-300">
                                <div className="absolute inset-0 bg-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"></div>
                                <img
                                    src="/src/assets/profile.jpeg"
                                    alt="Ajay Krishnan"
                                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                                />
                            </div>
                            {/* Floating decorative square behind */}
                            <div className="absolute top-4 left-4 w-full h-full border border-accent/20 rounded-2xl -z-10 group-hover:top-2 group-hover:left-2 transition-all duration-300"></div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
