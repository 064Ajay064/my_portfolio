import { useEffect } from "react";

const Layout = ({ children }) => {
    useEffect(() => {
        const handleMouseMove = (e) => {
            document.documentElement.style.setProperty("--mouse-x", `${e.clientX}px`);
            document.documentElement.style.setProperty("--mouse-y", `${e.clientY}px`);
        };

        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, []);

    return (
        <div className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-primary/20 selection:text-primary">
            {/* Background Gradient / Noise */}
            <div className="fixed inset-0 -z-10 h-full w-full bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.15),rgba(255,255,255,0))]" />
            <div className="fixed inset-0 -z-10 h-full w-full opacity-5 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] brightness-100 contrast-150" />

            {/* Dynamic Cursor Glow */}
            <div
                className="pointer-events-none fixed inset-0 -z-0 transition-opacity duration-300"
                style={{
                    background: `radial-gradient(600px at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(29, 78, 216, 0.05), transparent 80%)`
                }}
            />

            <main className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {children}
            </main>
        </div>
    );
};

export default Layout;
