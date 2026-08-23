import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Mail } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: "Real-time Trading & Market Tracker",
    description: "Interactive analytics dashboard tracking equity data and market positions with live updates.",
    tags: ["React", "Tailwind CSS", "WebSockets"],
    link: "https://github.com",
  },
  {
    id: 2,
    title: "AI Smart Assistant",
    description: "Cloud-powered conversational AI tool built with modern full-stack APIs.",
    tags: ["React", "FastAPI", "OpenAI"],
    link: "https://github.com",
  },
];

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500 selection:text-white">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800/80">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="text-xl font-bold tracking-tight text-white">Portfolio.</span>
          <div className="flex gap-6 text-sm font-medium text-slate-300">
            <a href="#about" className="hover:text-indigo-400 transition">About</a>
            <a href="#projects" className="hover:text-indigo-400 transition">Projects</a>
            <a href="#contact" className="hover:text-indigo-400 transition">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="about" className="min-h-screen flex flex-col items-center justify-center text-center px-6 pt-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl"
        >
          <span className="text-indigo-400 font-semibold tracking-wide uppercase text-sm mb-3 block">
            Software Developer
          </span>
          <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight text-white mb-6">
            Building intuitive digital experiences.
          </h1>
          <p className="text-lg text-slate-400 max-w-xl mx-auto mb-8 leading-relaxed">
            Focused on building responsive, high-performance web applications with clean code and modern interactivity.
          </p>
          <div className="flex justify-center gap-4">
            <a 
              href="#projects" 
              className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-lg transition"
            >
              View Work
            </a>
            <a 
              href="#contact" 
              className="px-6 py-3 border border-slate-800 hover:border-slate-700 bg-slate-900/50 text-slate-200 font-medium rounded-lg transition"
            >
              Contact Me
            </a>
          </div>
        </motion.div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-white mb-12 text-center">Featured Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((item) => (
            <motion.div 
              key={item.id}
              whileHover={{ y: -6 }}
              className="bg-slate-900 border border-slate-800/80 p-6 rounded-2xl flex flex-col justify-between"
            >
              <div>
                <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-slate-400 text-sm mb-6 leading-relaxed">{item.description}</p>
              </div>
              <div>
                <div className="flex flex-wrap gap-2 mb-6">
                  {item.tags.map((tag) => (
                    <span key={tag} className="text-xs px-2.5 py-1 bg-slate-800 text-indigo-300 rounded-md">
                      {tag}
                    </span>
                  ))}
                </div>
                <a 
                  href={item.link} 
                  target="_blank" 
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-indigo-400 hover:text-indigo-300"
                >
                  <ExternalLink size={16} /> View Code
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 text-center border-t border-slate-900">
        <div className="max-w-xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-4">Let's Connect</h2>
          <p className="text-slate-400 mb-8 text-sm">
            Have a project in mind or want to collaborate? Feel free to reach out.
          </p>
          <a 
            href="mailto:your-email@example.com" 
            className="inline-flex items-center gap-2 px-6 py-3 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition"
          >
            <Mail size={18} /> Say Hello
          </a>
        </div>
      </section>
    </div>
  );
}