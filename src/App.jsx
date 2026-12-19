import { Routes, Route, Navigate } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import AnimatedBackground from './components/AnimatedBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import DevCinemaScene from './components/DevCinemaScene';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Certificates from './components/Certificates';
import Journey from './components/Journey';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import GradientPicker from './components/GradientPicker';

function PortfolioHome() {
  return (
    <main className="relative z-10">
      <Hero />
      <DevCinemaScene />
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
    <ThemeProvider>
      <div className="relative min-h-screen overflow-x-hidden text-slate-100">
        <Preloader />
        <CustomCursor />
        <AnimatedBackground />

        {/* Top Scroll Progress Bar */}
        <motion.div
          style={{
            scaleX,
            background: 'var(--galaxy-button-gradient)',
          }}
          className="fixed top-0 right-0 left-0 z-[60] h-[3px] origin-left"
        />

        <Navbar />

        <Routes>
          <Route path="/" element={<PortfolioHome />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>

        <Footer />
        <GradientPicker />
        <BackToTop />
      </div>
    </ThemeProvider>
  );
}
