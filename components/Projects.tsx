'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink, Github, CheckCircle2, Clock } from 'lucide-react';
import Image from 'next/image';

const projects = [
  {
    id: 1,
    title: 'AI Code Assistant',
    description: 'A developer tool that integrates Gemini API to provide code suggestions, refactoring, and bug fixes directly in the browser.',
    image: 'https://picsum.photos/seed/ai-code/800/600',
    tech: ['MERN', 'AI', 'TailwindCSS'],
    status: 'Complete',
    github: '#',
    demo: '#',
  },
  {
    id: 2,
    title: 'SaaS Analytics Dashboard',
    description: 'A comprehensive dashboard for SaaS businesses to track metrics, built with Spring Boot backend and React frontend.',
    image: 'https://picsum.photos/seed/saas/800/600',
    tech: ['Spring Boot', 'React', 'MongoDB'],
    status: 'Ongoing',
    github: '#',
    demo: '#',
  },
  {
    id: 3,
    title: 'Mobile Fitness Tracker',
    description: 'A cross-platform mobile application for tracking workouts and diet, featuring AI-powered workout recommendations.',
    image: 'https://picsum.photos/seed/fitness/800/600',
    tech: ['React Native', 'AI', 'Supabase'],
    status: 'Ongoing',
    github: '#',
    demo: '#',
  },
  {
    id: 4,
    title: 'E-commerce Platform',
    description: 'A full-stack e-commerce solution with real-time inventory, payment processing, and admin panel.',
    image: 'https://picsum.photos/seed/ecommerce/800/600',
    tech: ['MERN', 'TailwindCSS'],
    status: 'Complete',
    github: '#',
    demo: '#',
  },
];

const allFilters = ['All', 'MERN', 'AI', 'Spring Boot', 'React Native', 'Ongoing', 'Complete'];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects = projects.filter((project) => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'Ongoing' || activeFilter === 'Complete') {
      return project.status === activeFilter;
    }
    return project.tech.includes(activeFilter);
  });

  return (
    <section id="projects" className="py-24 relative bg-slate-950">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">
            Featured <span className="text-purple-400">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-400 to-cyan-500 rounded-full mb-8"></div>
          
          {/* Filters */}
          <div className="flex flex-wrap gap-3 mt-8">
            {allFilters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeFilter === filter
                    ? 'bg-purple-500 text-white shadow-lg shadow-purple-500/25'
                    : 'bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white border border-white/10'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div layout className="grid md:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group rounded-2xl overflow-hidden bg-slate-900 border border-white/10 hover:border-purple-500/50 transition-colors"
              >
                <div className="relative h-64 w-full overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent"></div>
                  
                  {/* Status Badge */}
                  <div className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-950/80 backdrop-blur-md border border-white/10 text-xs font-medium text-white">
                    {project.status === 'Complete' ? (
                      <CheckCircle2 size={14} className="text-emerald-400" />
                    ) : (
                      <Clock size={14} className="text-amber-400" />
                    )}
                    {project.status}
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-purple-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-slate-400 mb-6 line-clamp-2">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 rounded-md bg-white/5 text-xs font-medium text-slate-300 border border-white/5"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-4 pt-4 border-t border-white/10">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-white transition-colors"
                    >
                      <Github size={18} />
                      Code
                    </a>
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-cyan-400 transition-colors ml-auto"
                    >
                      <ExternalLink size={18} />
                      Live Demo
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
