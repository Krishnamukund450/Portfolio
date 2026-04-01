import { useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { motion, useScroll, useSpring } from 'framer-motion';
import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import Scene3D from './components/Scene3D';
import { Hero, Skills, Projects, Experience, Education, Extras, Contact } from './components/Sections';
import './App.css';

const NAV_ITEMS = [
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'More', href: '#extras' },
  { label: 'Contact', href: '#contact' },
];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.nav
      className={`nav ${scrolled ? 'scrolled' : ''}`}
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.5, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <a href="#" className="nav-logo">KM.DEV</a>
      <ul className="nav-links">
        {NAV_ITEMS.map((item) => (
          <li key={item.href}>
            <a href={item.href}>{item.label}</a>
          </li>
        ))}
      </ul>
    </motion.nav>
  );
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 80, damping: 25, restDelta: 0.001 });

  return (
    <motion.div
      className="scroll-progress"
      style={{ scaleX, width: '100%' }}
    />
  );
}

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      <CustomCursor />

      {loading && <Preloader onComplete={() => setLoading(false)} />}

      {/* Ambient Background Glows */}
      <div className="ambient-glow cyan" />
      <div className="ambient-glow purple" />

      {/* 3D Background Canvas */}
      <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: -1 }}>
        <Canvas
          camera={{ position: [0, 0, 5], fov: 45 }}
          dpr={[1, 1.5]}
          gl={{ antialias: true, alpha: false }}
        >
          <Scene3D />
        </Canvas>
      </div>

      {/* Main Content */}
      {!loading && (
        <>
          <ScrollProgress />
          <Navbar />

          <main style={{ position: 'relative', zIndex: 1 }}>
            <Hero />
            <Skills />
            <Projects />
            <Experience />
            <Education />
            <Extras />
            <Contact />

            <footer className="site-footer">
              <div className="footer-line" />
              <p>
                &copy; {new Date().getFullYear()} KRISHNA MUKUND — Built with React, Three.js & ambition.
              </p>
            </footer>
          </main>
        </>
      )}
    </>
  );
}

export default App;
