import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  SiC, SiCplusplus, SiJavascript, SiReact, SiNodedotjs,
  SiTailwindcss, SiMongodb, SiMysql, SiGit, SiGithub,
  SiLinux, SiFirebase, SiHtml5, SiCss3, SiPython,
} from 'react-icons/si';
import { FiDatabase, FiCloud, FiCpu, FiCode } from 'react-icons/fi';
import { DiJava } from 'react-icons/di';

const skillCategories = [
  {
    title: 'Programming',
    icon: FiCode,
    color: '#6C63FF',
    skills: [
      { name: 'C', icon: SiC },
      { name: 'C++', icon: SiCplusplus },
      { name: 'Java', icon: DiJava },
      { name: 'Python', icon: SiPython },
      { name: 'DSA', icon: FiCpu },
    ],
  },
  {
    title: 'Web Development',
    icon: FiCode,
    color: '#00E5FF',
    skills: [
      { name: 'HTML5', icon: SiHtml5 },
      { name: 'CSS3', icon: SiCss3 },
      { name: 'JavaScript', icon: SiJavascript },
      { name: 'React.js', icon: SiReact },
      { name: 'Node.js', icon: SiNodedotjs },
      { name: 'Tailwind CSS', icon: SiTailwindcss },
    ],
  },
  {
    title: 'Databases',
    icon: FiDatabase,
    color: '#47A248',
    skills: [
      { name: 'MySQL', icon: SiMysql },
      { name: 'MongoDB', icon: SiMongodb },
      { name: 'SQL Optimization', icon: FiDatabase },
    ],
  },
  {
    title: 'Tools & Tech',
    icon: FiCloud,
    color: '#FF6F00',
    skills: [
      { name: 'Git', icon: SiGit },
      { name: 'GitHub', icon: SiGithub },
      { name: 'Linux', icon: SiLinux },
      { name: 'Firebase', icon: SiFirebase },
      { name: 'Cloud Basics', icon: FiCloud },
      { name: 'AI/ML & CV', icon: FiCpu },
    ],
  },
];

export default function Skills() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="skills" className="relative py-32 px-6 overflow-hidden">
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan/5 rounded-full blur-[150px] pointer-events-none" />

      <div ref={ref} className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-accent font-mono text-sm mb-2 block">02 — Skills</span>
          <h2 className="text-4xl sm:text-5xl font-bold text-offwhite">
            Tech <span className="gradient-text">Arsenal</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: catIndex * 0.15 }}
              className="rounded-2xl glass p-6 hover:bg-white/[0.04] transition-all duration-500 group"
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-6">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: `${category.color}15` }}
                >
                  <category.icon size={20} style={{ color: category.color }} />
                </div>
                <h3 className="text-lg font-semibold text-offwhite">{category.title}</h3>
              </div>

              {/* Skills Grid */}
              <div className="grid grid-cols-3 gap-3">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: catIndex * 0.15 + skillIndex * 0.05 + 0.3 }}
                    whileHover={{ scale: 1.08, y: -4 }}
                    className="flex flex-col items-center gap-2 p-3 rounded-xl bg-white/[0.02] hover:bg-white/[0.06] border border-transparent hover:border-accent/20 transition-all duration-300 cursor-default group/skill"
                  >
                    <skill.icon
                      size={22}
                      className="text-muted group-hover/skill:text-accent transition-colors duration-300"
                    />
                    <span className="text-xs text-muted group-hover/skill:text-offwhite transition-colors duration-300 text-center leading-tight">
                      {skill.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
