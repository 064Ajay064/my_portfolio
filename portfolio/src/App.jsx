import Layout from "./components/layout/Layout";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Skills from "./components/sections/Skills";
import Projects from "./components/sections/Projects";
import Education from "./components/sections/Education";
import Contact from "./components/sections/Contact";

function App() {
  return (
    <>
      <Navbar />
      <Layout>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </Layout>
      <Footer />
    </>
  );
}

export default App;
