import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMessageCircle, FiX } from 'react-icons/fi';

export default function AIBubble() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="rounded-2xl glass-strong p-5 mb-4 w-72 shadow-2xl shadow-black/30"
          >
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-accent/20 flex items-center justify-center flex-shrink-0">
                <span className="text-xs gradient-text font-bold">AI</span>
              </div>
              <div>
                <p className="text-sm text-offwhite font-medium mb-1">
                  Hi there! 👋
                </p>
                <p className="text-xs text-muted leading-relaxed">
                  I'm Akash's portfolio guide. Feel free to explore the projects, check out the skills section, or get in touch through the contact form!
                </p>
              </div>
            </div>
            
            {/* Quick Links */}
            <div className="flex flex-wrap gap-2 mt-4">
              {['Projects', 'Skills', 'Contact'].map((link) => (
                <button
                  key={link}
                  onClick={() => {
                    document.querySelector(`#${link.toLowerCase()}`)?.scrollIntoView({ behavior: 'smooth' });
                    setOpen(false);
                  }}
                  className="px-3 py-1 rounded-lg bg-accent/10 text-accent text-xs hover:bg-accent/20 transition-colors duration-200"
                >
                  {link}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setOpen(!open)}
        className="w-14 h-14 rounded-2xl bg-accent hover:bg-accent/90 text-white flex items-center justify-center shadow-lg shadow-accent/25 transition-colors duration-300"
      >
        {open ? <FiX size={20} /> : <FiMessageCircle size={20} />}
      </motion.button>
    </div>
  );
}
