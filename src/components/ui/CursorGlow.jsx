import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function CursorGlow() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Only show on desktop
    if (window.matchMedia('(pointer: fine)').matches) {
      const handleMove = (e) => {
        setPosition({ x: e.clientX, y: e.clientY });
        setVisible(true);
      };
      const handleLeave = () => setVisible(false);

      window.addEventListener('mousemove', handleMove);
      document.addEventListener('mouseleave', handleLeave);
      return () => {
        window.removeEventListener('mousemove', handleMove);
        document.removeEventListener('mouseleave', handleLeave);
      };
    }
  }, []);

  if (!visible) return null;

  return (
    <motion.div
      className="pointer-events-none fixed top-0 left-0 z-[60] mix-blend-screen"
      animate={{
        x: position.x - 150,
        y: position.y - 150,
      }}
      transition={{ type: 'spring', stiffness: 150, damping: 15, mass: 0.1 }}
    >
      <div
        className="w-[300px] h-[300px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(108,99,255,0.06) 0%, rgba(108,99,255,0.02) 40%, transparent 70%)',
        }}
      />
    </motion.div>
  );
}
