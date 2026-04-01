import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState, useMemo } from 'react';

const BOOT_LINES = [
  { text: '> SYSTEM.BOOT_SEQUENCE.INIT', delay: 0 },
  { text: '> LOADING NEURAL_CORE v4.2.1...', delay: 200 },
  { text: '> MOUNTING AI_MODULES...', delay: 500 },
  { text: '> INITIALIZING VECTOR_STORE...', delay: 800 },
  { text: '> ESTABLISHING AGENT_GRAPH...', delay: 1100 },
  { text: '> ALL SYSTEMS NOMINAL ✓', delay: 1500 },
];

function GlitchText({ text, isComplete }) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%';
  const [display, setDisplay] = useState('');

  useEffect(() => {
    let iteration = 0;
    const interval = setInterval(() => {
      setDisplay(
        text.split('').map((char, idx) => {
          if (char === ' ') return ' ';
          if (idx < iteration) return text[idx];
          return chars[Math.floor(Math.random() * chars.length)];
        }).join('')
      );
      iteration += 1;
      if (iteration > text.length) clearInterval(interval);
    }, 25);
    return () => clearInterval(interval);
  }, [text]);

  return (
    <span style={{ color: isComplete ? 'var(--accent-cyan)' : 'var(--text-tertiary)' }}>
      {display}
    </span>
  );
}

function FloatingParticle({ index }) {
  const style = useMemo(() => ({
    position: 'absolute',
    width: Math.random() * 3 + 1 + 'px',
    height: Math.random() * 3 + 1 + 'px',
    background: Math.random() > 0.5 ? 'var(--accent-cyan)' : 'var(--accent-purple)',
    borderRadius: '50%',
    left: Math.random() * 100 + '%',
    top: Math.random() * 100 + '%',
    opacity: Math.random() * 0.5 + 0.1,
  }), []);

  return (
    <motion.div
      style={style}
      animate={{
        y: [0, -30, 0],
        opacity: [style.opacity, style.opacity * 2, style.opacity],
      }}
      transition={{
        duration: Math.random() * 3 + 2,
        repeat: Infinity,
        delay: Math.random() * 2,
        ease: 'easeInOut',
      }}
    />
  );
}

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [visibleLines, setVisibleLines] = useState([]);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        return prev + 1;
      });
    }, 18);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    BOOT_LINES.forEach((line, idx) => {
      setTimeout(() => {
        setVisibleLines((prev) => [...prev, idx]);
      }, line.delay);
    });
  }, []);

  useEffect(() => {
    if (progress === 100) {
      setTimeout(() => setExiting(true), 400);
      setTimeout(onComplete, 1200);
    }
  }, [progress, onComplete]);

  const particles = useMemo(() =>
    Array.from({ length: 30 }, (_, i) => <FloatingParticle key={i} index={i} />),
  []);

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          className="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'var(--bg-primary)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 9999,
            fontFamily: 'var(--font-mono)',
            overflow: 'hidden',
          }}
        >
          {/* Background particles */}
          {particles}

          {/* Ambient glow */}
          <div style={{
            position: 'absolute',
            width: '400px',
            height: '400px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(0,212,255,0.08), transparent 70%)',
            filter: 'blur(60px)',
            pointerEvents: 'none',
          }} />

          {/* Boot log */}
          <div style={{
            maxWidth: '420px',
            width: '90%',
            marginBottom: '2.5rem',
          }}>
            {BOOT_LINES.map((line, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -10 }}
                animate={visibleLines.includes(idx) ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.3 }}
                style={{
                  fontSize: '0.75rem',
                  marginBottom: '0.45rem',
                  letterSpacing: '0.04em',
                  lineHeight: 1.6,
                }}
              >
                <GlitchText
                  text={line.text}
                  isComplete={progress > (idx + 1) * 15}
                />
              </motion.div>
            ))}
          </div>

          {/* Progress section */}
          <div style={{ width: '90%', maxWidth: '420px' }}>
            {/* Progress bar */}
            <div style={{
              width: '100%',
              height: '2px',
              background: 'rgba(255,255,255,0.04)',
              borderRadius: '2px',
              overflow: 'hidden',
              position: 'relative',
            }}>
              <motion.div
                style={{
                  height: '100%',
                  background: 'linear-gradient(90deg, var(--accent-cyan), var(--accent-purple))',
                  borderRadius: '2px',
                  boxShadow: '0 0 15px var(--accent-cyan-glow)',
                }}
                initial={{ width: '0%' }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.1, ease: 'linear' }}
              />
            </div>

            {/* Progress text */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginTop: '0.8rem',
              fontSize: '0.7rem',
              letterSpacing: '0.08em',
            }}>
              <span style={{ color: 'var(--text-tertiary)' }}>INITIALIZING</span>
              <motion.span
                style={{ color: 'var(--accent-cyan)', fontWeight: 600 }}
                key={progress}
              >
                {progress}%
              </motion.span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
