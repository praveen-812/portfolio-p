import { Routes, Route, Navigate } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'framer-motion';
import JunglePreloader from './components/jungle/JunglePreloader';
import NatureCursor from './components/jungle/NatureCursor';
import JungleEnvironment from './components/jungle/JungleEnvironment';
import JungleCanvasFX from './components/jungle/JungleCanvasFX';
import JungleWildlife from './components/jungle/JungleWildlife';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Basecamp from './components/Basecamp';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Certificates from './components/Certificates';
import Journey from './components/Journey';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';

function PortfolioHome() {
  return (
    <main className="relative z-10">
      <Hero />
      <Basecamp />
      <About />
      <Skills />
      <Projects />
      <Certificates />
      <Journey />
      <Contact />
    </main>
  );
}

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#08160f] text-[#f2efe6]">
      <JunglePreloader />
      <NatureCursor />
      <JungleEnvironment />
      <JungleWildlife />
      <JungleCanvasFX />

      {/* Top Scroll Progress Bar */}
      <motion.div
        style={{
          scaleX,
          background: 'linear-gradient(90deg, #176b45, #8baf55, #d6a84f)',
        }}
        className="fixed top-0 right-0 left-0 z-[60] h-[2.5px] origin-left"
      />

      <Navbar />

      <Routes>
        <Route path="/" element={<PortfolioHome />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <Footer />
      <BackToTop />
    </div>
  );
}
