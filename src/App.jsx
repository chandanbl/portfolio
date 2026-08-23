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
  Terminal, 
  CheckCircle2,
  Menu,
  X
} from 'lucide-react';

const stats = [
  { label: "PROJECTS", value: "3+" },
  { label: "ACADEMIC CGPA", value: "8.69" },
  { label: "PRIMARY STACK", value: "React • Node" },
  { label: "JOURNEY", value: "2023 - 2027" }
];

// Interactive floating ecosystem nodes with distinct floating paths & durations
const techEcosystem = [
  { 
    name: "React.js", 
    size: "w-28 h-28", 
    color: "from-cyan-500/20 to-blue-600/30 border-cyan-400/50 text-cyan-300 shadow-cyan-500/20", 
    pos: "top-8 left-[8%]",
    animate: { y: [0, -14, 0], x: [0, 8, 0] },
    duration: 5.5
  },
  { 
    name: "Node.js", 
    size: "w-24 h-24", 
    color: "from-emerald-500/20 to-green-600/30 border-emerald-400/50 text-emerald-300 shadow-emerald-500/20", 
    pos: "top-10 right-[10%]",
    animate: { y: [0, 16, 0], x: [0, -10, 0] },
    duration: 6.2
  },
  { 
    name: "Python", 
    size: "w-26 h-26", 
    color: "from-indigo-500/20 to-blue-700/30 border-indigo-400/50 text-indigo-300 shadow-indigo-500/20", 
    pos: "bottom-10 left-[14%]",
    animate: { y: [0, -18, 0], x: [0, 12, 0] },
    duration: 7
  },
  { 
    name: "PostgreSQL", 
    size: "w-24 h-24", 
    color: "from-sky-500/20 to-indigo-600/30 border-sky-400/50 text-sky-300 shadow-sky-500/20", 
    pos: "bottom-8 right-[14%]",
    animate: { y: [0, 15, 0], x: [0, -8, 0] },
    duration: 5.8
  },
  { 
    name: "FastAPI", 
    size: "w-22 h-22", 
    color: "from-teal-500/20 to-emerald-600/30 border-teal-400/50 text-teal-300 shadow-teal-500/20", 
    pos: "top-1/2 left-[36%] -translate-y-1/2",
    animate: { y: [-8, 12, -8], x: [-6, 6, -6] },
    duration: 6.5
  },
  { 
    name: "Docker", 
    size: "w-22 h-22", 
    color: "from-blue-600/20 to-indigo-600/30 border-blue-400/50 text-blue-300 shadow-blue-500/20", 
    pos: "top-1/3 right-[34%]",
    animate: { y: [12, -14, 12], x: [8, -8, 8] },
    duration: 6
  }
];

const educationHistory = [
  {
    institution: "Dayananda Sagar Academy of Technology and Management",
    degree: "Bachelor of Engineering in Computer Science and Engineering",
    period: "2023 - 2027",
    location: "Bengaluru, Karnataka",
    status: "CURRENT",
    cgpa: "8.69 / 10",
    details: "Focusing on Full Stack Development, Cloud Computing, Database Management, and Machine Learning algorithms."
  }
];

const skillCategories = [
  {
    title: "Languages & Frameworks",
    icon: <Code size={20} className="text-indigo-400" />,
    skills: ["C", "C++", "Java", "Python", "JavaScript", "ReactJS", "NodeJS", "ExpressJS", "FastAPI", "Django", "Bootstrap", "SQL"]
  },
  {
    title: "Databases & Cloud",
    icon: <Database size={20} className="text-indigo-400" />,
    skills: ["PostgreSQL", "MySQL", "SQLite", "AWS", "Docker"]
  },
  {
    title: "Developer Tools & CI/CD",
    icon: <Terminal size={20} className="text-indigo-400" />,
    skills: ["VS Code", "Git-Controls", "Docker", "Jenkins", "Postman"]
  },
  {
    title: "Relevant Coursework",
    icon: <Cpu size={20} className="text-indigo-400" />,
    skills: ["Data Structures", "Algorithms Analysis", "Database Management", "Operating System", "Computer Architecture", "Computer Networks", "Machine Learning", "Cloud Computing"]
  }
];

const projects = [
  {
    title: "Stock Market Prediction System",
    category: "Machine Learning & Web App",
    timeline: "2024",
    description: "Built a machine learning application to predict stock price trends using historical financial data.",
    bullets: [
      "Performed data preprocessing, feature engineering, and model training to improve prediction accuracy.",
      "Developed REST APIs and an interactive dashboard to visualize historical data and forecasted stock prices.",
      "Evaluated model performance using RMSE, MAE, and R² metrics to optimize prediction accuracy."
    ],
    tags: ["Python", "Machine Learning", "Pandas", "NumPy", "Scikit-learn", "React.js", "FastAPI"],
    github: "https://github.com/chandanbl"
  },
  {
    title: "AI-Assisted Mental Health Monitoring and Decision Support System",
    category: "AI / NLP Platform",
    timeline: "2024",
    description: "Developed an AI-assisted platform to analyze speech and text responses for supporting mental health assessments.",
    bullets: [
      "Integrated transformer-based NLP models for emotion detection, sentiment analysis, and adaptive questionnaire generation.",
      "Built REST APIs using FastAPI and Node.js to enable seamless communication between frontend and AI services.",
      "Designed a responsive React.js dashboard to conduct assessments and generate AI-powered clinical insights."
    ],
    tags: ["Python", "FastAPI", "React.js", "Node.js", "SQLite", "Hugging Face", "NLP"],
    github: "https://github.com/chandanbl"
  },
  {
    title: "Airline Management System",
    category: "Desktop & Database System",
    timeline: "2023",
    description: "Developed a comprehensive airline reservation system for flight booking, ticket cancellation, and passenger management.",
    bullets: [
      "Implemented modules for user authentication, flight scheduling, seat reservation, and booking history.",
      "Designed and managed a MySQL database using JDBC for efficient CRUD operations and secure data storage.",
      "Applied object-oriented programming principles to build a modular, scalable, and maintainable application."
    ],
    tags: ["Java", "MySQL", "JDBC", "Swing", "OOP"],
    github: "https://github.com/chandanbl"
  }
];

const achievements = [
  {
    title: "Hackathon Organizer",
    tag: "Leadership",
    detail: "Organized 2 College level Hackathons with 100+ students participation across Colleges."
  },
  {
    title: "Computer Society of India",
    tag: "Technical Member",
    detail: "Active Member of Computer Society of India participating in technical activities."
  },
  {
    title: "Academic Excellence",
    tag: "Academics",
    detail: "Maintained a strong CGPA of 8.69 throughout Bachelor of Engineering coursework."
  }
];

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500 selection:text-white relative overflow-x-hidden">
      
      {/* Navigation Header */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#about" className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
            Chandan B L
          </a>
          
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300">
            <a href="#about" className="hover:text-indigo-400 transition">About</a>
            <a href="#education" className="hover:text-indigo-400 transition">Education</a>
            <a href="#skills" className="hover:text-indigo-400 transition">Skills</a>
            <a href="#ecosystem" className="hover:text-indigo-400 transition">Ecosystem</a>
            <a href="#projects" className="hover:text-indigo-400 transition">Projects</a>
            <a href="#achievements" className="hover:text-indigo-400 transition">Achievements</a>
            <a href="#contact" className="hover:text-indigo-400 transition">Contact</a>
          </div>

          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-slate-300 hover:text-white"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-slate-900 border-b border-slate-800 px-6 py-4 flex flex-col gap-3 text-sm font-medium"
            >
              <a onClick={() => setMobileMenuOpen(false)} href="#about" className="text-slate-300 hover:text-indigo-400">About</a>
              <a onClick={() => setMobileMenuOpen(false)} href="#education" className="text-slate-300 hover:text-indigo-400">Education</a>
              <a onClick={() => setMobileMenuOpen(false)} href="#skills" className="text-slate-300 hover:text-indigo-400">Skills</a>
              <a onClick={() => setMobileMenuOpen(false)} href="#ecosystem" className="text-slate-300 hover:text-indigo-400">Ecosystem</a>
              <a onClick={() => setMobileMenuOpen(false)} href="#projects" className="text-slate-300 hover:text-indigo-400">Projects</a>
              <a onClick={() => setMobileMenuOpen(false)} href="#achievements" className="text-slate-300 hover:text-indigo-400">Achievements</a>
              <a onClick={() => setMobileMenuOpen(false)} href="#contact" className="text-slate-300 hover:text-indigo-400">Contact</a>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero / About Section */}
      <section id="about" className="min-h-screen flex flex-col justify-center max-w-6xl mx-auto px-6 pt-24 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-8"
          >
            <span className="px-3.5 py-1.5 rounded-full bg-indigo-500/10 text-indigo-400 text-xs font-semibold uppercase tracking-wider border border-indigo-500/20">
              Computer Science Undergraduate
            </span>
            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white mt-4 mb-6">
              Namaste, I'm <span className="text-indigo-400">Chandan B L</span>
            </h1>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-6">
              Computer Science undergraduate with hands-on experience in full-stack development using React, Node.js, PostgreSQL, Docker, and AWS. Skilled in building web applications, RESTful APIs with strong problem-solving and data structures and algorithms knowledge.
            </p>

            {/* Quick Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
              {['Frontend', 'Backend', 'Databases', 'Full Stack'].map((item) => (
                <div key={item} className="bg-slate-900 border border-slate-800 py-2.5 px-3 rounded-xl flex items-center gap-2 text-xs font-semibold text-slate-200">
                  <CheckCircle2 size={14} className="text-indigo-400" />
                  {item}
                </div>
              ))}
            </div>

            {/* CTA Actions */}
            <div className="flex flex-wrap gap-4 items-center">
              <a 
                href="/resume.pdf" 
                download 
                className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-xl shadow-lg transition active:scale-95"
              >
                <FileText size={18} /> Download Resume
              </a>
              <a 
                href="https://github.com/chandanbl" 
                target="_blank" 
                rel="noreferrer"
                className="p-3 bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white rounded-xl transition active:scale-95"
                aria-label="GitHub Profile"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
                </svg>
              </a>
              <a 
                href="https://linkedin.com/in/chandan-b-1-9a0b08353" 
                target="_blank" 
                rel="noreferrer"
                className="p-3 bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white rounded-xl transition active:scale-95"
                aria-label="LinkedIn Profile"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.45a1.64 1.64 0 1 0 0 3.28 1.64 1.64 0 0 0 0-3.28Z"/>
                </svg>
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-4 flex justify-center"
          >
            <div className="relative w-60 h-60 sm:w-68 sm:h-68 rounded-2xl overflow-hidden border-2 border-indigo-500/30 shadow-2xl bg-slate-900">
              <img 
                src="/profile.jpeg" 
                alt="Chandan B L" 
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* 4 Stat Overview Cards */}
      <section className="py-6 max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((s, idx) => (
            <div key={idx} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 text-center flex flex-col justify-center">
              <span className="text-2xl sm:text-3xl font-black text-white tracking-tight">{s.value}</span>
              <span className="text-[11px] tracking-widest text-slate-400 font-bold uppercase mt-1">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Education History Section */}
      <section id="education" className="py-20 px-6 max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white">Education History</h2>
          <p className="text-slate-400 mt-2">Academic background and institutional milestones</p>
        </div>

        <div className="space-y-6">
          {educationHistory.map((edu, idx) => (
            <div key={idx} className="p-6 sm:p-8 bg-slate-900 border border-slate-800 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="flex items-start gap-4">
                <div className="p-3.5 bg-indigo-500/10 text-indigo-400 rounded-xl border border-indigo-500/20">
                  <GraduationCap size={28} />
                </div>
                <div>
                  <div className="flex items-center gap-3 flex-wrap">
                    <h3 className="text-lg sm:text-xl font-bold text-white">{edu.institution}</h3>
                    <span className="px-2.5 py-0.5 bg-indigo-500/10 text-indigo-400 text-xs font-semibold rounded-full border border-indigo-500/20">
                      {edu.status}
                    </span>
                  </div>
                  <p className="text-indigo-300 text-sm font-medium mt-1">{edu.degree}</p>
                  <p className="text-slate-400 text-xs mt-0.5">{edu.location} • {edu.period}</p>
                  <p className="text-slate-300 text-sm mt-3 max-w-2xl leading-relaxed">{edu.details}</p>
                </div>
              </div>

              <div className="px-5 py-2.5 bg-indigo-600/10 border border-indigo-500/30 rounded-xl text-indigo-300 font-bold text-sm whitespace-nowrap">
                CGPA: {edu.cgpa}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Technical Skills Categorized */}
      <section id="skills" className="py-20 px-6 max-w-6xl mx-auto border-t border-slate-900">
        <div className="text-center mb-14">
          <h2 className="text-3xl font-bold text-white">Technical Skills & Expertise</h2>
          <p className="text-slate-400 mt-2">Languages, frameworks, tools, and foundational coursework</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillCategories.map((cat, idx) => (
            <div key={idx} className="p-6 bg-slate-900 border border-slate-800 rounded-2xl">
              <div className="flex items-center gap-3 mb-5">
                {cat.icon}
                <h3 className="font-semibold text-lg text-white">{cat.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span key={skill} className="text-xs font-medium px-3 py-1.5 bg-slate-800 text-slate-300 rounded-lg border border-slate-700/50">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Dynamic Animated Technology Ecosystem Canvas */}
      <section id="ecosystem" className="py-20 px-6 max-w-6xl mx-auto border-t border-slate-900 text-center">
        <div className="mb-10">
          <h2 className="text-3xl font-bold text-white">Technology Ecosystem</h2>
          <p className="text-slate-400 text-sm max-w-md mx-auto mt-2">
            Interactive, interconnected technologies that collaborate together inside every project I build.
          </p>
        </div>

        <div className="relative h-80 sm:h-96 w-full bg-slate-900/90 border border-slate-800 rounded-3xl overflow-hidden flex items-center justify-center shadow-2xl">
          {/* Subtle Grid Backdrop */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#33415518_1px,transparent_1px),linear-gradient(to_bottom,#33415518_1px,transparent_1px)] bg-[size:28px_28px]" />
          
          {/* Connecting Network Constellation SVG */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none stroke-slate-700/40" strokeWidth="1.5" strokeDasharray="4 4">
            <line x1="15%" y1="20%" x2="40%" y2="50%" />
            <line x1="85%" y1="22%" x2="65%" y2="35%" />
            <line x1="20%" y1="80%" x2="40%" y2="50%" />
            <line x1="80%" y1="80%" x2="65%" y2="35%" />
            <line x1="40%" y1="50%" x2="65%" y2="35%" />
          </svg>

          {/* Floating Animated Tech Bubbles */}
          {techEcosystem.map((tech, idx) => (
            <motion.div
              key={idx}
              animate={tech.animate}
              transition={{
                duration: tech.duration,
                repeat: Infinity,
                repeatType: "reverse",
                ease: "easeInOut"
              }}
              whileHover={{ scale: 1.25, zIndex: 30 }}
              className={`absolute ${tech.pos} ${tech.size} rounded-full bg-gradient-to-br ${tech.color} border backdrop-blur-md flex items-center justify-center font-bold text-xs sm:text-sm shadow-xl cursor-pointer select-none transition-shadow`}
            >
              {tech.name}
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Projects */}
      <section id="projects" className="py-20 px-6 max-w-6xl mx-auto border-t border-slate-900">
        <div className="text-center mb-14">
          <h2 className="text-3xl font-bold text-white">Featured Projects</h2>
          <p className="text-slate-400 mt-2">Real-world systems with detailed architectures and implementation bullets</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {projects.map((proj, idx) => (
            <motion.div 
              key={idx} 
              whileHover={{ y: -6 }}
              className="p-6 bg-slate-900 border border-slate-800 rounded-2xl flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-400">
                    {proj.category}
                  </span>
                  <span className="text-[10px] font-mono text-slate-400">
                    {proj.timeline}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white mb-3">{proj.title}</h3>
                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-4">{proj.description}</p>
                
                <ul className="space-y-2 mb-6">
                  {proj.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="text-xs text-slate-300 flex items-start gap-2 leading-relaxed">
                      <span className="text-indigo-400 mt-0.5">•</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="flex flex-wrap gap-1.5 mb-6 pt-3 border-t border-slate-800/80">
                  {proj.tags.map((tag) => (
                    <span key={tag} className="text-[11px] px-2.5 py-1 bg-slate-800 text-indigo-300 rounded-md">
                      {tag}
                    </span>
                  ))}
                </div>

                <a 
                  href={proj.github} 
                  target="_blank" 
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-400 hover:text-indigo-300 transition"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
                  </svg>
                  View on GitHub
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Achievements & Recognition */}
      <section id="achievements" className="py-20 px-6 max-w-6xl mx-auto border-t border-slate-900">
        <div className="text-center mb-14">
          <h2 className="text-3xl font-bold text-white">Achievements & Activities</h2>
          <p className="text-slate-400 mt-2">Hackathon leadership, professional memberships, and consistency</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {achievements.map((item, idx) => (
            <div key={idx} className="p-6 bg-slate-900 border border-slate-800 rounded-2xl flex flex-col justify-between">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-indigo-500/10 text-indigo-400 rounded-xl border border-indigo-500/20">
                  <Award size={22} />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <h4 className="font-bold text-white text-base">{item.title}</h4>
                  </div>
                  <span className="text-[10px] font-semibold px-2 py-0.5 bg-slate-800 text-indigo-300 rounded-full border border-slate-700/60 inline-block mb-2">
                    {item.tag}
                  </span>
                  <p className="text-slate-400 text-xs leading-relaxed">{item.detail}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 border-t border-slate-900 bg-slate-950 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-4">Let's Get in Touch</h2>
          <p className="text-slate-400 mb-8 text-sm leading-relaxed">
            Open to Full Stack Development, Cloud Computing, and Software Engineering opportunities.
          </p>

          <div className="flex flex-wrap justify-center gap-4 text-sm mb-10">
            <a 
              href="mailto:chandanlokeshnayaka@gmail.com" 
              className="inline-flex items-center gap-2 px-5 py-3 bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-xl text-slate-200 transition active:scale-95"
            >
              <Mail size={16} className="text-indigo-400" /> chandanlokeshnayaka@gmail.com
            </a>
            <a 
              href="tel:+919019207061" 
              className="inline-flex items-center gap-2 px-5 py-3 bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-xl text-slate-200 transition active:scale-95"
            >
              <Phone size={16} className="text-indigo-400" /> +91 9019207061
            </a>
          </div>

          <p className="text-[11px] text-slate-500">
            Designed & Developed by Chandan B L • Built with React & Tailwind CSS
          </p>
        </div>
      </section>
    </div>
  );
}