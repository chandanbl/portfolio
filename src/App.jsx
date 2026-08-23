import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Mail, 
  Phone, 
  FileText, 
  GraduationCap, 
  Award, 
  Code, 
  Database, 
  Cpu, 
  Layers,
  ArrowRight,
  ExternalLink,
  Menu,
  X,
  CheckCircle2
} from 'lucide-react';

// --- DATA FROM RESUME ---
const stats = [
  { label: "PROJECTS", value: "3+" },
  { label: "ACADEMIC CGPA", value: "8.69" },
  { label: "PRIMARY STACK", value: "React • Node" },
  { label: "JOURNEY", value: "2023 - 2027" }
];

const techEcosystem = [
  { name: "React.js", size: "w-28 h-28", color: "from-cyan-500/30 to-blue-600/30 border-cyan-400/50 text-cyan-300", pos: "top-4 left-4" },
  { name: "Node.js", size: "w-24 h-24", color: "from-emerald-500/30 to-green-600/30 border-emerald-400/50 text-emerald-300", pos: "top-10 right-8" },
  { name: "Python", size: "w-26 h-26", color: "from-indigo-500/30 to-blue-700/30 border-indigo-400/50 text-indigo-300", pos: "bottom-12 left-12" },
  { name: "PostgreSQL", size: "w-24 h-24", color: "from-sky-500/30 to-blue-500/30 border-sky-400/50 text-sky-300", pos: "bottom-6 right-16" },
  { name: "FastAPI", size: "w-20 h-20", color: "from-teal-500/30 to-emerald-600/30 border-teal-400/50 text-teal-300", pos: "top-1/2 left-1/3 -translate-y-1/2" },
  { name: "Docker", size: "w-20 h-20", color: "from-blue-600/30 to-indigo-600/30 border-blue-400/50 text-blue-300", pos: "top-1/3 right-1/4" }
];

const academicJourney = [
  {
    role: "Computer Science & Engineering",
    institution: "Dayananda Sagar Academy of Technology and Management",
    period: "2023 - 2027",
    status: "CURRENT",
    score: "CGPA: 8.69",
    description: "Focused on Full Stack Development, Cloud Computing, Database Management, and Machine Learning while building real-world projects and algorithmic foundations."
  }
];

const projects = [
  {
    title: "Stock Market Prediction System",
    category: "MACHINE LEARNING & WEB APP",
    status: "Completed",
    timeline: "2024",
    description: "Machine learning application forecasting stock price trends using historical financial records. Developed RESTful APIs and an interactive visual dashboard.",
    bullets: [
      "Performed preprocessing, feature engineering, and model training for predictive accuracy.",
      "Evaluated model performance using RMSE, MAE, and R² evaluation metrics.",
      "Built responsive React visualization UI with FastAPI endpoints."
    ],
    tags: ["Python", "FastAPI", "React.js", "Scikit-Learn", "Pandas", "NumPy"],
    github: "https://github.com/chandanbl"
  },
  {
    title: "AI-Assisted Mental Health Monitoring System",
    category: "AI / NLP HEALTHCARE",
    status: "Completed",
    timeline: "2024",
    description: "AI-assisted platform evaluating speech and text responses to support mental health evaluations and provide clinical decision insights.",
    bullets: [
      "Integrated transformer-based NLP models for emotion detection and sentiment extraction.",
      "Built adaptive clinical questionnaire logic and predictive scoring.",
      "Developed high-throughput REST APIs connecting React and AI backend services."
    ],
    tags: ["Python", "FastAPI", "React.js", "Node.js", "Hugging Face", "NLP", "SQLite"],
    github: "https://github.com/chandanbl"
  },
  {
    title: "Airline Management System",
    category: "DESKTOP & DATABASE SYSTEM",
    status: "Completed",
    timeline: "2023",
    description: "Comprehensive reservation platform for flight bookings, seat reservations, user authentication, and passenger management.",
    bullets: [
      "Implemented flight scheduling, ticketing, and booking record history.",
      "Designed and managed relational MySQL databases via JDBC connection pooling.",
      "Applied object-oriented software engineering principles."
    ],
    tags: ["Java", "MySQL", "JDBC", "Swing", "OOP"],
    github: "https://github.com/chandanbl"
  }
];

const achievements = [
  {
    title: "Hackathon Organizer",
    tag: "Leadership",
    detail: "Organized 2 college-level hackathons with 100+ participants across engineering institutions."
  },
  {
    title: "Computer Society of India",
    tag: "Community",
    detail: "Active technical member participating in developer workshops and algorithmic challenges."
  },
  {
    title: "Consistent Academic Distinction",
    tag: "Academics",
    detail: "Maintained a strong 8.69 CGPA throughout Computer Science and Engineering coursework."
  }
];

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#070913] text-slate-100 font-sans selection:bg-indigo-600 selection:text-white relative overflow-x-hidden">
      
      {/* Background Decorative Gradients */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-indigo-600/10 blur-[140px] rounded-full" />
        <div className="absolute top-[40%] right-[-10%] w-[500px] h-[500px] bg-cyan-600/10 blur-[150px] rounded-full" />
        <div className="absolute bottom-[10%] left-[-10%] w-[500px] h-[500px] bg-purple-600/10 blur-[150px] rounded-full" />
      </div>

      {/* Navigation */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#070913]/80 backdrop-blur-xl border-b border-slate-800/60">
        <div className="max-w-4xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#hero" className="font-extrabold tracking-wider text-sm text-white uppercase flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
            CHANDAN B L
          </a>
          
          <nav className="hidden md:flex items-center gap-6 text-xs font-medium uppercase tracking-widest text-slate-300">
            <a href="#about" className="hover:text-indigo-400 transition">About</a>
            <a href="#ecosystem" className="hover:text-indigo-400 transition">Skills</a>
            <a href="#journey" className="hover:text-indigo-400 transition">Journey</a>
            <a href="#projects" className="hover:text-indigo-400 transition">Projects</a>
            <a href="#contact" className="hover:text-indigo-400 transition">Contact</a>
          </nav>

          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-slate-300 hover:text-white"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-[#0c1021] border-b border-slate-800 px-6 py-4 flex flex-col gap-4 text-sm font-medium"
            >
              <a onClick={() => setMobileMenuOpen(false)} href="#about" className="text-slate-300 hover:text-indigo-400">About</a>
              <a onClick={() => setMobileMenuOpen(false)} href="#ecosystem" className="text-slate-300 hover:text-indigo-400">Skills</a>
              <a onClick={() => setMobileMenuOpen(false)} href="#journey" className="text-slate-300 hover:text-indigo-400">Journey</a>
              <a onClick={() => setMobileMenuOpen(false)} href="#projects" className="text-slate-300 hover:text-indigo-400">Projects</a>
              <a onClick={() => setMobileMenuOpen(false)} href="#contact" className="text-slate-300 hover:text-indigo-400">Contact</a>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="relative z-10 max-w-2xl mx-auto px-6 pt-28 pb-20 space-y-28">

        {/* --- 1. HERO SECTION --- */}
        <section id="hero" className="flex flex-col items-center text-center pt-8">
          {/* Tagline Badge */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block px-4 py-1.5 rounded-full bg-slate-900/90 border border-slate-800 text-xs font-semibold uppercase tracking-widest text-slate-300 mb-6"
          >
            FULL-STACK & AI ENGINEER
          </motion.div>

          {/* Heading */}
          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white mb-5"
          >
            Namaste ji, <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-300 via-sky-200 to-indigo-400">
              I'm Chandan B L[cite: 1, 2]
            </span>
          </motion.h1>

          {/* Intro description */}
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-sm sm:text-base text-slate-300 max-w-lg leading-relaxed mb-8"
          >
            Computer Science undergraduate passionate about crafting clean, responsive full-stack web applications, scalable REST APIs, and intelligent machine learning systems[cite: 1, 2].
          </motion.p>

          {/* Primary CTAs */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="w-full flex flex-col gap-3 max-w-md mb-12"
          >
            <a 
              href="#projects" 
              className="w-full py-3.5 px-6 rounded-2xl bg-[#525CEB] hover:bg-[#434dd9] text-white font-semibold text-sm transition-all shadow-lg shadow-indigo-600/20 active:scale-[0.99] text-center"
            >
              View My Works
            </a>
            <a 
              href="#contact" 
              className="w-full py-3.5 px-6 rounded-2xl bg-[#111629] hover:bg-[#18203c] border border-slate-800 text-slate-200 font-semibold text-sm transition-all active:scale-[0.99] text-center"
            >
              Contact
            </a>
          </motion.div>

          {/* Profile Photo with Glow Ring */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="relative flex items-center justify-center"
          >
            <div className="w-52 h-52 sm:w-60 sm:h-60 rounded-full p-1.5 bg-gradient-to-tr from-indigo-500 via-cyan-400 to-slate-700 shadow-2xl">
              <div className="w-full h-full rounded-full overflow-hidden bg-slate-900 border-4 border-[#070913]">
                <img 
                  src="/profile.jpeg" 
                  alt="Chandan B L" 
                  className="w-full h-full object-cover object-top scale-105"
                />
              </div>
            </div>
          </motion.div>
        </section>

        {/* --- 2. ABOUT & METRICS CARDS --- */}
        <section id="about" className="space-y-6">
          <div className="text-center space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Turning Ideas Into <br /> Full Stack Solutions
            </h2>
          </div>

          <div className="bg-[#0f1426] border border-slate-800/80 rounded-3xl p-6 sm:p-8 space-y-4 text-sm text-slate-300 leading-relaxed">
            <p>
              I'm <strong className="text-white">Chandan B L</strong>, a Full Stack & AI Developer passionate about building robust, scalable, and user-centric applications[cite: 1, 2].
            </p>
            <p>
              I enjoy transforming problems into complete digital solutions across the entire lifecycle—from architecting intuitive user interfaces in React to designing reliable backend microservices with FastAPI and Node.js[cite: 1, 2].
            </p>
            <p>
              Through academic projects, algorithmic challenges, and hands-on system development, I have developed a strong foundation in modern web technologies and distributed databases[cite: 1, 2].
            </p>

            {/* Quick Skill Badges */}
            <div className="grid grid-cols-2 gap-3 pt-4">
              {['Frontend', 'Backend', 'Databases', 'Full Stack'].map((item) => (
                <div key={item} className="bg-[#161c33] border border-slate-800 py-3 px-4 rounded-xl flex items-center gap-2 text-xs font-semibold text-slate-200">
                  <CheckCircle2 size={15} className="text-indigo-400" />
                  {item}
                </div>
              ))}
            </div>
          </div>

          {/* 4 Stat Cards */}
          <div className="grid grid-cols-2 gap-3">
            {stats.map((s, idx) => (
              <div key={idx} className="bg-[#0f1426] border border-slate-800/80 rounded-2xl p-5 text-center flex flex-col justify-center">
                <span className="text-2xl font-black text-white tracking-tight">{s.value}</span>
                <span className="text-[10px] tracking-widest text-slate-400 font-bold uppercase mt-1">{s.label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* --- 3. TECHNOLOGY ECOSYSTEM --- */}
        <section id="ecosystem" className="space-y-4 text-center">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Technology Ecosystem
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-md mx-auto leading-relaxed">
            Technologies don't exist in isolation. They collaborate, communicate, and evolve together inside every system I build.
          </p>

          {/* Orbital Interactive Canvas */}
          <div className="relative h-72 sm:h-80 w-full bg-[#0c1022] border border-slate-800/80 rounded-3xl overflow-hidden mt-6 flex items-center justify-center">
            {/* Grid background lines */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293710_1px,transparent_1px),linear-gradient(to_bottom,#1f293710_1px,transparent_1px)] bg-[size:24px_24px]" />
            
            {techEcosystem.map((tech, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.15 }}
                className={`absolute ${tech.pos} ${tech.size} rounded-full bg-gradient-to-br ${tech.color} border backdrop-blur-md flex items-center justify-center font-bold text-xs shadow-lg cursor-pointer transition-transform`}
              >
                {tech.name}
              </motion.div>
            ))}
          </div>
        </section>

        {/* --- 4. ACADEMIC JOURNEY --- */}
        <section id="journey" className="space-y-6">
          <div className="text-center space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Academic Journey
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 max-w-md mx-auto">
              Roadmap of my academic journey pursuing Computer Science Engineering and software development[cite: 1, 2].
            </p>
          </div>

          <div className="space-y-4">
            {academicJourney.map((edu, idx) => (
              <div key={idx} className="bg-[#0f1426] border border-slate-800/90 rounded-3xl p-6 sm:p-8 relative overflow-hidden">
                <div className="flex items-center justify-between gap-4 mb-4">
                  <span className="px-3 py-1 bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-[11px] font-bold rounded-full">
                    ● {edu.status}
                  </span>
                  <span className="text-xs font-mono text-slate-400">{edu.period}</span>
                </div>
                
                <h3 className="text-xl font-extrabold text-white">{edu.role}[cite: 1, 2]</h3>
                <p className="text-sm font-medium text-indigo-300 mt-1 mb-4">{edu.institution}[cite: 1, 2]</p>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-5">{edu.description}[cite: 1, 2]</p>
                
                <div className="inline-block px-4 py-1.5 bg-[#161c33] border border-slate-700/60 rounded-xl text-xs font-bold text-slate-200">
                  {edu.score}[cite: 1, 2]
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* --- 5. PROJECTS SECTION --- */}
        <section id="projects" className="space-y-6">
          <div className="text-center space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Featured Projects
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              Interactive web apps, machine learning models, and software architectures.
            </p>
          </div>

          <div className="space-y-6">
            {projects.map((p, idx) => (
              <div key={idx} className="bg-[#0f1426] border border-slate-800/90 rounded-3xl p-6 sm:p-8 space-y-5">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <span className="text-[10px] font-bold tracking-wider uppercase text-indigo-400">
                    {p.category}
                  </span>
                  <span className="text-[10px] font-bold px-2.5 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-md">
                    {p.status}
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-white mb-2">{p.title}[cite: 1, 2]</h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">{p.description}[cite: 1, 2]</p>
                  
                  <ul className="space-y-2 mb-6">
                    {p.bullets.map((b, bIdx) => (
                      <li key={bIdx} className="text-xs text-slate-400 flex items-start gap-2 leading-relaxed">
                        <span className="text-indigo-400 mt-0.5">•</span>
                        <span>{b}[cite: 1, 2]</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Pill Badges */}
                <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-800/80">
                  {p.tags.map((tag) => (
                    <span key={tag} className="text-[11px] px-3 py-1 bg-[#161c33] text-slate-300 rounded-lg border border-slate-800 font-medium">
                      {tag}[cite: 1, 2]
                    </span>
                  ))}
                </div>

                <div className="pt-2">
                  <a 
                    href={p.github} 
                    target="_blank" 
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#161c33] hover:bg-[#1e2746] text-xs font-semibold text-slate-200 border border-slate-700/60 transition active:scale-95"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
                    </svg>
                    Showcase Code
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* --- 6. RECOGNITION & ACHIEVEMENTS --- */}
        <section id="achievements" className="space-y-6">
          <div className="text-center space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Recognitions & Highlights
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              Community initiatives, leadership, and technical contributions.
            </p>
          </div>

          <div className="space-y-4">
            {achievements.map((item, idx) => (
              <div key={idx} className="bg-[#0f1426] border border-slate-800/80 rounded-2xl p-5 flex items-start gap-4">
                <div className="p-3 bg-indigo-500/10 text-indigo-400 rounded-xl border border-indigo-500/20">
                  <Award size={20} />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-bold text-white text-sm">{item.title}[cite: 1, 2]</h4>
                    <span className="text-[10px] px-2 py-0.5 bg-[#161c33] text-indigo-300 rounded-full border border-slate-700">
                      {item.tag}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">{item.detail}[cite: 1, 2]</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* --- 7. FOOTER / LET'S WORK TOGETHER --- */}
        <section id="contact" className="text-center space-y-6 pt-8 border-t border-slate-800/80">
          <div className="space-y-3">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Let's Work Together
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 max-w-sm mx-auto leading-relaxed">
              Open to Full Stack Development, Cloud & Software Engineering opportunities. My inbox is always open.
            </p>
          </div>

          <div className="flex flex-col gap-3 max-w-md mx-auto">
            <a 
              href="mailto:chandanlokeshnayaka@gmail.com" 
              className="w-full py-3.5 px-6 rounded-2xl bg-[#525CEB] hover:bg-[#434dd9] text-white font-semibold text-sm transition-all shadow-lg shadow-indigo-600/20 flex items-center justify-center gap-2"
            >
              <Mail size={16} /> Contact Me <ArrowRight size={16} />
            </a>
            
            <a 
              href="/resume.pdf" 
              download
              className="w-full py-3.5 px-6 rounded-2xl bg-[#111629] hover:bg-[#18203c] border border-slate-800 text-slate-200 font-semibold text-sm transition-all flex items-center justify-center gap-2"
            >
              <FileText size={16} /> Download Resume
            </a>
          </div>

          {/* Social Icons Strip */}
          <div className="flex justify-center gap-3 pt-4">
            <a 
              href="https://github.com/chandanbl" 
              target="_blank" 
              rel="noreferrer"
              className="p-3 bg-[#111629] border border-slate-800 text-slate-300 hover:text-white rounded-xl transition"
              aria-label="GitHub"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
              </svg>
            </a>
            <a 
              href="https://linkedin.com/in/chandan-b-1-9a0b08353" 
              target="_blank" 
              rel="noreferrer"
              className="p-3 bg-[#111629] border border-slate-800 text-slate-300 hover:text-white rounded-xl transition"
              aria-label="LinkedIn"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.45a1.64 1.64 0 1 0 0 3.28 1.64 1.64 0 0 0 0-3.28Z"/>
              </svg>
            </a>
            <a 
              href="tel:+919019207061" 
              className="p-3 bg-[#111629] border border-slate-800 text-slate-300 hover:text-white rounded-xl transition"
              aria-label="Phone"
            >
              <Phone size={20} />
            </a>
          </div>

          <p className="text-[11px] text-slate-500 pt-6">
            Designed & Developed by Chandan B L • Built with React & Tailwind CSS[cite: 1, 2]
          </p>
        </section>
      </main>
    </div>
  );
}