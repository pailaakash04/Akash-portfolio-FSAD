import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiGithub, FiCode, FiLayers } from 'react-icons/fi';

const stats = [
  { label: 'Projects', value: '10+', icon: FiLayers },
  { label: 'Skills', value: '15+', icon: FiCode },
  { label: 'GitHub Contributions', value: '200+', icon: FiGithub },
];

export default function About() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section id="about" className="relative py-32 px-6 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-[150px] pointer-events-none" />

      <div ref={ref} className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-accent font-mono text-sm mb-2 block">01 — About</span>
          <h2 className="text-4xl sm:text-5xl font-bold text-offwhite">
            Who I <span className="gradient-text">Am</span>
          </h2>
        </motion.div>

        {/* Split Layout */}
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left — Visual */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <div className="relative w-full max-w-sm mx-auto aspect-square">
              {/* Decorative frame */}
              <div className="absolute inset-0 rounded-3xl border border-accent/20 rotate-3" />
              <div className="absolute inset-0 rounded-3xl border border-cyan/10 -rotate-3" />
              
              {/* Main card */}
              <div className="relative rounded-3xl glass-strong p-8 h-full flex flex-col items-center justify-center gap-6">
                {/* Avatar placeholder */}
                <div className="w-32 h-32 rounded-2xl bg-gradient-to-br from-accent/20 to-cyan/20 flex items-center justify-center">
                  <span className="text-5xl font-black gradient-text">PA</span>
                </div>
                
                <div className="text-center">
                  <h3 className="text-xl font-bold text-offwhite">Paila Akash</h3>
                  <p className="text-sm text-muted font-mono mt-1">CSE @ KL University</p>
                </div>

                {/* Achievement badge */}
                <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-accent/10 border border-accent/20">
                  <span className="text-accent text-sm font-bold">CGPA: 9+</span>
                  <span className="text-xs text-muted">Academic Excellence</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right — Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="space-y-6"
          >
            <p className="text-lg text-offwhite/80 leading-relaxed">
              I'm a <span className="text-accent font-medium">2nd year Computer Science student</span> at KL University with a deep passion for building elegant, functional digital experiences.
            </p>
            
            <p className="text-muted leading-relaxed">
              From crafting <span className="text-offwhite/90">interactive web applications</span> with React and Node.js to exploring the frontiers of <span className="text-offwhite/90">AI and Computer Vision</span>, I thrive at the intersection of design and technology.
            </p>

            <p className="text-muted leading-relaxed">
              I believe in writing clean code, designing intuitive interfaces, and constantly pushing the boundaries of what's possible on the web. Every project is an opportunity to innovate and create something meaningful.
            </p>

            {/* Interests */}
            <div className="flex flex-wrap gap-2 pt-4">
              {['Full Stack Dev', 'UI/UX Design', 'AI Innovation', 'Open Source'].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-lg glass text-xs text-muted hover:text-accent transition-colors duration-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="grid grid-cols-3 gap-6 mt-20"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6 + i * 0.1 }}
              className="text-center p-6 rounded-2xl glass hover:bg-white/[0.04] transition-colors duration-300"
            >
              <stat.icon className="mx-auto mb-3 text-accent" size={24} />
              <div className="text-3xl font-bold gradient-text mb-1">{stat.value}</div>
              <div className="text-sm text-muted">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
