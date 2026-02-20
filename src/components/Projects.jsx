import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiExternalLink, FiGithub } from 'react-icons/fi';
import { SiReact, SiNodedotjs, SiMongodb, SiPython, SiOpencv, SiTailwindcss } from 'react-icons/si';

const projects = [
  {
    title: 'LilNest',
    subtitle: 'Maternal Care Website',
    description:
      'A comprehensive maternal healthcare platform providing resources, appointment booking, and health tracking tools for expecting mothers.',
    tags: [
      { name: 'React', icon: SiReact },
      { name: 'Node.js', icon: SiNodedotjs },
      { name: 'MongoDB', icon: SiMongodb },
      { name: 'Tailwind', icon: SiTailwindcss },
    ],
    liveUrl: '#',
    githubUrl: '#',
    featured: true,
  },
  {
    title: 'MotionBeatz',
    subtitle: 'Gesture Controlled Music Player',
    description:
      'An innovative music player controlled through hand gestures using Computer Vision. Play, pause, skip, and adjust volume with simple hand movements.',
    tags: [
      { name: 'Python', icon: SiPython },
      { name: 'OpenCV', icon: SiOpencv },
      { name: 'React', icon: SiReact },
    ],
    liveUrl: '#',
    githubUrl: '#',
    featured: true,
  },
  {
    title: 'Full Stack Web Apps',
    subtitle: 'React + Node + MongoDB',
    description:
      'Collection of full-stack web applications featuring authentication, REST APIs, database integration, and responsive modern UI design.',
    tags: [
      { name: 'React', icon: SiReact },
      { name: 'Node.js', icon: SiNodedotjs },
      { name: 'MongoDB', icon: SiMongodb },
    ],
    liveUrl: '#',
    githubUrl: '#',
    featured: false,
  },
  {
    title: 'Portfolio Website',
    subtitle: 'Personal Brand',
    description:
      'A futuristic, minimal portfolio showcasing projects, skills, and experience with smooth animations and interactive elements.',
    tags: [
      { name: 'React', icon: SiReact },
      { name: 'Tailwind', icon: SiTailwindcss },
      { name: 'Framer Motion', icon: SiReact },
    ],
    liveUrl: '#',
    githubUrl: '#',
    featured: false,
  },
];

function ProjectCard({ project, index, inView }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      whileHover={{ y: -8 }}
      className={`group relative rounded-2xl glass overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-accent/10 ${
        project.featured ? 'md:col-span-1' : ''
      }`}
    >
      {/* Animated border glow */}
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: 'linear-gradient(135deg, rgba(108,99,255,0.15), rgba(0,229,255,0.08))',
        }}
      />

      {/* Top decorative line */}
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-accent/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="relative p-6 sm:p-8">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div>
            {project.featured && (
              <span className="inline-block px-2 py-0.5 rounded-md bg-accent/10 text-accent text-xs font-mono mb-2">
                Featured
              </span>
            )}
            <h3 className="text-xl font-bold text-offwhite group-hover:text-accent transition-colors duration-300">
              {project.title}
            </h3>
            <p className="text-sm text-muted font-mono mt-0.5">{project.subtitle}</p>
          </div>

          {/* Links */}
          <div className="flex gap-3">
            <motion.a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.15, rotate: -5 }}
              className="p-2 rounded-lg glass text-muted hover:text-cyan transition-colors duration-300"
              title="Live Preview"
            >
              <FiExternalLink size={18} />
            </motion.a>
            <motion.a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.15, rotate: 5 }}
              className="p-2 rounded-lg glass text-muted hover:text-accent transition-colors duration-300"
              title="Source Code"
            >
              <FiGithub size={18} />
            </motion.a>
          </div>
        </div>

        {/* Description */}
        <p className="text-muted text-sm leading-relaxed mb-6">
          {project.description}
        </p>

        {/* Tech Tags */}
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag.name}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/[0.03] border border-white/[0.05] text-xs text-muted hover:text-offwhite hover:border-accent/20 transition-all duration-300"
            >
              <tag.icon size={12} />
              {tag.name}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="projects" className="relative py-32 px-6 overflow-hidden">
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-accent/5 rounded-full blur-[120px] pointer-events-none" />

      <div ref={ref} className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-accent font-mono text-sm mb-2 block">03 — Projects</span>
          <h2 className="text-4xl sm:text-5xl font-bold text-offwhite">
            Featured <span className="gradient-text">Work</span>
          </h2>
          <p className="text-muted mt-4 max-w-xl">
            A selection of projects that showcase my passion for clean code, creative problem-solving, and immersive user experiences.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={index}
              inView={inView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
