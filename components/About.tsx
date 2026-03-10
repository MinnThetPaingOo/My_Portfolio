'use client';

import { motion } from 'motion/react';
import { Code2, Database, Layout, Smartphone, Cpu } from 'lucide-react';

const skills = [
  {
    category: 'Frontend',
    icon: <Layout className="text-cyan-400" size={24} />,
    items: ['React', 'Next.js', 'TailwindCSS', 'JavaScript', 'TypeScript'],
  },
  {
    category: 'Backend',
    icon: <Code2 className="text-purple-400" size={24} />,
    items: ['Node.js', 'Express', 'Spring Boot'],
  },
  {
    category: 'Database',
    icon: <Database className="text-blue-400" size={24} />,
    items: ['MongoDB', 'DynamoDB', 'Supabase'],
  },
  {
    category: 'AI & APIs',
    icon: <Cpu className="text-emerald-400" size={24} />,
    items: ['Gemini API', 'OpenAI API', 'REST APIs'],
  },
  {
    category: 'Mobile & UI',
    icon: <Smartphone className="text-pink-400" size={24} />,
    items: ['React Native', 'Figma'],
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden bg-slate-950">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">
            About <span className="text-cyan-400">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full mb-8"></div>
          
          <div className="grid lg:grid-cols-2 gap-12 text-slate-300 text-lg leading-relaxed">
            <p>
              I am a passionate Software Engineer from Myanmar who enjoys building modern web applications and AI-powered tools. I specialize in the MERN stack and have experience integrating AI APIs such as Gemini and OpenAI into real-world applications.
            </p>
            <p>
              I enjoy learning new technologies like React Native and building innovative products such as AI chat apps, SaaS tools, and developer utilities. My goal is to create scalable, performant, and visually engaging applications that solve real problems.
            </p>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-cyan-500/30 hover:bg-white/10 transition-all group"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 rounded-xl bg-slate-900 border border-white/5 group-hover:scale-110 transition-transform">
                  {skill.icon}
                </div>
                <h3 className="text-xl font-medium text-white">{skill.category}</h3>
              </div>
              <ul className="flex flex-wrap gap-2">
                {skill.items.map((item) => (
                  <li
                    key={item}
                    className="px-3 py-1 rounded-full bg-slate-900 border border-white/5 text-sm text-slate-300"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
