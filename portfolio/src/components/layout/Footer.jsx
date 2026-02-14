import { Github, Linkedin, Mail } from "lucide-react";

const Footer = () => {
    return (
        <footer className="py-8 border-t border-white/5">
            <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
                <p className="text-muted text-sm mb-4 md:mb-0">
                    © {new Date().getFullYear()} Ajay Krishnan. All rights reserved.
                </p>

                <div className="flex space-x-6">
                    <a
                        href="https://github.com/064Ajay064"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted hover:text-accent transition-colors"
                    >
                        <Github size={20} />
                    </a>
                    <a
                        href="https://www.linkedin.com/in/ajay-krishnan-"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted hover:text-accent transition-colors"
                    >
                        <Linkedin size={20} />
                    </a>
                    <a
                        href="mailto:ajaykrishnan342005@gmail.com"
                        className="text-muted hover:text-accent transition-colors"
                    >
                        <Mail size={20} />
                    </a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
