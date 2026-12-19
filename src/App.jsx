import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import JunglePreloader from './components/jungle/JunglePreloader';
import NatureCursor from './components/jungle/NatureCursor';
import JungleEnvironment from './components/jungle/JungleEnvironment';
import JungleCanvasFX from './components/jungle/JungleCanvasFX';
import JungleWildlife from './components/jungle/JungleWildlife';
import Navbar from './components/Navbar';
import Hero from './components/Hero';

// Code-split below-the-fold sections for faster initial load
const Basecamp = lazy(() => import('./components/Basecamp'));
const About = lazy(() => import('./components/About'));
const Skills = lazy(() => import('./components/Skills'));
const Projects = lazy(() => import('./components/Projects'));
const Certificates = lazy(() => import('./components/Certificates'));
const Journey = lazy(() => import('./components/Journey'));
const Contact = lazy(() => import('./components/Contact'));
const Footer = lazy(() => import('./components/Footer'));
const BackToTop = lazy(() => import('./components/BackToTop'));

function SectionFallback() {
  return <div className="min-h-[160px]" aria-hidden="true" />;
}

function PortfolioHome() {
  return (
    <main className="relative z-10">
      <Hero />
      <Suspense fallback={<SectionFallback />}>
        <Basecamp />
        <About />
        <Skills />
        <Projects />
        <Certificates />
        <Journey />
        <Contact />
      </Suspense>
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
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip bg-[#08160f] text-[#f2efe6]">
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

        <Suspense fallback={null}>
          <Footer />
          <BackToTop />
        </Suspense>
      </div>
    </MotionConfig>
  );
}
