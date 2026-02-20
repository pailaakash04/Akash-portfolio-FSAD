import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiCode, FiGitBranch, FiServer, FiShield, FiUsers } from 'react-icons/fi';

const experiences = [
  {
    title: 'Full-Stack Web Development',
    description:
      'Built responsive, modern web applications using React.js, Node.js, Express, and MongoDB with clean architecture and reusable component design.',
    icon: FiCode,
    period: '2024 — Present',
  },
  {
    title: 'Open Source Contributions',
    description:
      'Actively contributed to open-source projects, fixing bugs, improving documentation, and adding features to community-driven repositories.',
    icon: FiGitBranch,
    period: '2024 — Present',
  },
  {
    title: 'REST API Integration',
    description:
      'Designed and integrated RESTful APIs with proper error handling, authentication middleware, and optimized database queries for scalable backends.',
    icon: FiServer,
    period: '2024',
  },
  {
    title: 'Authentication & Routing',
    description:
      'Implemented secure authentication flows using JWT, Firebase Auth, and protected routing patterns in single-page applications.',
    icon: FiShield,
    period: '2024',
  },
  {
    title: 'Agile & GitHub Collaboration',
    description:
      'Practiced agile development methodologies, managed projects with GitHub Issues, and collaborated through pull requests and code reviews.',
    icon: FiUsers,
    period: '2023 — Present',
  },
];

export default function Experience() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="experience" className="relative py-32 px-6 overflow-hidden">
      <div className="absolute top-0 right-0 w-80 h-80 bg-cyan/5 rounded-full blur-[120px] pointer-events-none" />

      <div ref={ref} className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-accent font-mono text-sm mb-2 block">04 — Experience</span>
          <h2 className="text-4xl sm:text-5xl font-bold text-offwhite">
            My <span className="gradient-text">Journey</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-[19px] top-0 bottom-0 w-[2px] bg-gradient-to-b from-accent/50 via-accent/20 to-transparent" />

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.title}
                initial={{ opacity: 0, x: -30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="relative flex gap-6 group"
              >
                {/* Timeline Dot */}
                <div className="relative z-10 flex-shrink-0">
                  <motion.div
                    whileHover={{ scale: 1.2 }}
                    className="w-10 h-10 rounded-xl bg-deep border-2 border-accent/30 group-hover:border-accent flex items-center justify-center transition-colors duration-300"
                  >
                    <exp.icon
                      size={18}
                      className="text-muted group-hover:text-accent transition-colors duration-300"
                    />
                  </motion.div>
                </div>

                {/* Card */}
                <div className="flex-1 pb-8">
                  <div className="rounded-2xl glass p-6 hover:bg-white/[0.04] transition-all duration-500 group-hover:border-accent/10">
                    <div className="flex items-center justify-between mb-2 flex-wrap gap-2">
                      <h3 className="text-lg font-semibold text-offwhite group-hover:text-accent transition-colors duration-300">
                        {exp.title}
                      </h3>
                      <span className="text-xs font-mono text-muted px-2 py-1 rounded-md bg-white/[0.03]">
                        {exp.period}
                      </span>
                    </div>
                    <p className="text-sm text-muted leading-relaxed">{exp.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
