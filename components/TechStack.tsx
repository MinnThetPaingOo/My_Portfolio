'use client';

import { motion } from 'motion/react';
import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Text3D, Center, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

const techCategories = [
  {
    name: 'Frontend',
    items: ['React', 'Next.js', 'Tailwind CSS', 'TypeScript'],
    color: '#00f0ff',
  },
  {
    name: 'Backend',
    items: ['Node.js', 'Express', 'Spring Boot'],
    color: '#a855f7',
  },
  {
    name: 'Database',
    items: ['MongoDB', 'Supabase', 'DynamoDB'],
    color: '#3b82f6',
  },
  {
    name: 'AI & APIs',
    items: ['Gemini API', 'OpenAI API', 'REST'],
    color: '#10b981',
  },
  {
    name: 'Dev Tools',
    items: ['Git', 'Docker', 'AWS'],
    color: '#f43f5e',
  },
];

export default function TechStack() {
  return (
    <section id="tech-stack" className="py-24 relative bg-slate-950 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[600px] h-[600px] bg-purple-500/5 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="mb-16 text-center md:text-left"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">
            Tech <span className="text-blue-400">Stack</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-full mb-8 mx-auto md:mx-0"></div>
          <p className="text-slate-400 max-w-2xl text-lg">
            A comprehensive overview of the technologies and tools I use to build scalable, performant, and modern applications.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Categories List */}
          <div className="flex flex-col gap-8">
            {techCategories.map((category, idx) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: idx * 0.1 }}
                className="relative pl-6 border-l-2 border-white/10 hover:border-blue-500/50 transition-colors group"
              >
                <div
                  className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-slate-950 border-2 border-white/20 group-hover:border-blue-400 transition-colors"
                  style={{ borderColor: category.color }}
                ></div>
                <h3 className="text-xl font-bold text-white mb-3" style={{ color: category.color }}>
                  {category.name}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {category.items.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/5 text-sm font-medium text-slate-300 hover:bg-white/10 hover:text-white transition-colors cursor-default"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Right: 3D Visualization Placeholder */}
          <div className="h-[500px] w-full relative rounded-3xl overflow-hidden bg-slate-900/50 border border-white/5 flex items-center justify-center group">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 opacity-50 group-hover:opacity-100 transition-opacity duration-500"></div>
            
            {/* Simple CSS-based floating icons as fallback/complement to 3D */}
            <div className="relative w-full h-full flex items-center justify-center">
              <motion.div
                animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-1/4 left-1/4 w-24 h-24 rounded-2xl bg-cyan-500/20 backdrop-blur-xl border border-cyan-500/30 flex items-center justify-center shadow-[0_0_30px_rgba(6,182,212,0.2)]"
              >
                <span className="text-cyan-400 font-bold text-xl">React</span>
              </motion.div>

              <motion.div
                animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute bottom-1/4 right-1/4 w-28 h-28 rounded-full bg-purple-500/20 backdrop-blur-xl border border-purple-500/30 flex items-center justify-center shadow-[0_0_30px_rgba(168,85,247,0.2)]"
              >
                <span className="text-purple-400 font-bold text-lg text-center leading-tight">Node.js</span>
              </motion.div>

              <motion.div
                animate={{ y: [0, -15, 0], scale: [1, 1.05, 1] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
                className="absolute top-1/3 right-1/3 w-32 h-32 rounded-3xl bg-emerald-500/20 backdrop-blur-xl border border-emerald-500/30 flex items-center justify-center shadow-[0_0_30px_rgba(16,185,129,0.2)] rotate-12"
              >
                <span className="text-emerald-400 font-bold text-center">Gemini API</span>
              </motion.div>
              
              <motion.div
                animate={{ y: [0, 15, 0], scale: [1, 1.1, 1] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                className="absolute bottom-1/3 left-1/3 w-20 h-20 rounded-xl bg-blue-500/20 backdrop-blur-xl border border-blue-500/30 flex items-center justify-center shadow-[0_0_30px_rgba(59,130,246,0.2)] -rotate-6"
              >
                <span className="text-blue-400 font-bold text-sm">MongoDB</span>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
