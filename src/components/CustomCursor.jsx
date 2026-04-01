import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isClicking, setIsClicking] = useState(false);

  useEffect(() => {
    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);
    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    let rafId;
    const moveCursor = (e) => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        setPosition({ x: e.clientX, y: e.clientY });
        if (!isVisible) setIsVisible(true);
      });
    };

    window.addEventListener('mousemove', moveCursor, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);
    document.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('mouseup', handleMouseUp);

    const addHoverListeners = () => {
      const interactables = document.querySelectorAll('a, button, .glass-panel, .hero-link, .skill-tag');
      interactables.forEach(el => {
        el.addEventListener('mouseenter', () => setIsHovered(true));
        el.addEventListener('mouseleave', () => setIsHovered(false));
      });
    };

    addHoverListeners();
    const observer = new MutationObserver(addHoverListeners);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', moveCursor);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('mouseup', handleMouseUp);
      observer.disconnect();
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <>
      {/* Dot */}
      <motion.div
        animate={{
          x: position.x - 4,
          y: position.y - 4,
          scale: isClicking ? 0.6 : isHovered ? 0.5 : 1,
        }}
        transition={{ type: 'spring', mass: 0.08, stiffness: 1000, damping: 20 }}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '8px',
          height: '8px',
          backgroundColor: '#00d4ff',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 10001,
          mixBlendMode: 'screen',
        }}
      />
      {/* Ring */}
      <motion.div
        animate={{
          x: position.x - 22,
          y: position.y - 22,
          scale: isClicking ? 0.8 : isHovered ? 2 : 1,
          opacity: isHovered ? 0.6 : 0.4,
          borderColor: isHovered ? '#8b5cf6' : 'rgba(0, 212, 255, 0.3)',
        }}
        transition={{ type: 'spring', mass: 0.3, stiffness: 180, damping: 22 }}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '44px',
          height: '44px',
          border: '1.5px solid rgba(0, 212, 255, 0.3)',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 10000,
          mixBlendMode: 'screen',
        }}
      />
    </>
  );
}
