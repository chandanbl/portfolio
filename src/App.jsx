import React from 'react';
import { motion } from 'framer-motion';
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
  ExternalLink
} from 'lucide-react';

const projects = [
  {
    title: "Stock Market Prediction System",
    tags: ["Python", "Machine Learning", "Pandas", "NumPy", "Scikit-learn", "React.js", "FastAPI"],
    description: "Built a machine learning application to predict stock price trends using historical financial data. Evaluated model performance using RMSE, MAE, and R² metrics with an interactive React dashboard for visualization.",
    github: "https://github.com/chandanbl"
  },
  {
    title: "AI-Assisted Mental Health Monitoring System",
    tags: ["Python", "FastAPI", "React.js", "Node.js", "Hugging Face", "NLP"],
    description: "Integrated transformer-based NLP models for emotion detection, sentiment analysis, and adaptive questionnaire generation with an interactive clinical insights dashboard.",
    github: "https://github.com/chandanbl"
  },
  {
    title: "Airline Management System",
    tags: ["Java", "MySQL", "JDBC", "Swing", "OOP"],
    description: "Comprehensive reservation platform for flight bookings, seat reservations, user authentication, and passenger management using object-oriented architecture and JDBC.",
    github: "https://github.com/chandanbl"
  }
];

const skillCategories = [
  {
    title: "Languages & Frameworks",
    icon: <Code size={20} className="text-indigo-400" />,
    skills: ["JavaScript", "Python", "Java", "C / C++", "React.js", "Node.js", "Express.js", "FastAPI", "Django"]
  },
  {
    title: "Databases & Cloud",
    icon: <Database size={20} className="text-indigo-400" />,
    skills: ["PostgreSQL", "MySQL", "SQLite", "AWS", "Docker"]
  },
  {
    title: "Developer Tools & CI/CD",
    icon: <Terminal size={20} className="text-indigo-400" />,
    skills: ["Git", "GitHub", "VS Code", "Docker", "Jenkins", "Postman"]
  },
  {
    title: "Coursework & Foundations",
    icon: <Cpu size={20} className="text-indigo-400" />,
    skills: ["Data Structures & Algorithms", "DBMS", "Operating Systems", "Computer Networks", "Machine Learning", "Cloud Computing"]
  }
];

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500 selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="text-xl font-bold tracking-tight text-white">Chandan B L</span>
          <div className="flex items-center gap-6 text-sm font-medium text-slate-300">
            <a href="#about" className="hover:text-indigo-400 transition">About</a>
            <a href="#skills" className="hover:text-indigo-400 transition">Skills</a>
            <a href="#projects" className="hover:text-indigo-400 transition">Projects</a>
            <a href="#achievements" className="hover:text-indigo-400 transition">Achievements</a>
            <a href="#contact" className="hover:text-indigo-400 transition">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero / About */}
      <section id="about" className="min-h-screen flex flex-col justify-center max-w-6xl mx-auto px-6 pt-24 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-8"
          >
            <span className="px-3.5 py-1.5 rounded-full bg-indigo-500/10 text-indigo-400 text-xs font-semibold uppercase tracking-wider border border-indigo-500/20">
              Computer Science Engineer
            </span>
            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white mt-4 mb-6">
              Hi, I'm <span className="text-indigo-400">Chandan B L</span>
            </h1>
            <p className="text-slate-300 text-lg leading-relaxed mb-6">
              Computer Science undergraduate with hands-on experience in full-stack development using React, Node.js, PostgreSQL, Docker, and AWS. Skilled in building scalable web applications, RESTful APIs, and machine learning models with strong problem-solving and algorithmic foundations[cite: 1].
            </p>

            <div className="flex flex-wrap gap-4 items-center">
              <a 
                href="/resume.pdf" 
                download 
                className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-xl shadow-lg transition"
              >
                <FileText size={18} /> Download Resume
              </a>
              <a 
                href="https://github.com/chandanbl" 
                target="_blank" 
                rel="noreferrer"
                className="p-3 bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white rounded-xl transition"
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
                className="p-3 bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white rounded-xl transition"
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
            <div className="relative w-64 h-64 sm:w-72 sm:h-72 rounded-2xl overflow-hidden border-2 border-indigo-500/30 shadow-2xl">
              <img 
                src="/profile.jpeg" 
                alt="Chandan B L" 
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Education */}
      <section className="py-12 bg-slate-900/40 border-y border-slate-800/80 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-indigo-500/10 text-indigo-400 rounded-xl border border-indigo-500/20">
              <GraduationCap size={28} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">Dayananda Sagar Academy Of Technology And Management</h3>
              <p className="text-slate-400 text-sm">Bachelor of Engineering in Computer Science & Engineering (2023 - 2027)[cite: 1]</p>
            </div>
          </div>
          <div className="px-5 py-2.5 bg-indigo-600/10 border border-indigo-500/30 rounded-xl text-indigo-300 font-semibold text-sm">
            CGPA: 8.69 / 10[cite: 1]
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="py-24 px-6 max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-white">Technical Skills & Expertise</h2>
          <p className="text-slate-400 mt-2">Tools, technologies, and foundational computer science disciplines</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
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

      {/* Projects */}
      <section id="projects" className="py-24 px-6 bg-slate-900/30 border-t border-slate-900">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white">Featured Projects</h2>
            <p className="text-slate-400 mt-2">Real-world applications across Machine Learning, Full-Stack, and Java Systems</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {projects.map((proj, idx) => (
              <motion.div 
                key={idx} 
                whileHover={{ y: -6 }}
                className="p-6 bg-slate-900 border border-slate-800 rounded-2xl flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-xl font-bold text-white mb-3">{proj.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-6">{proj.description}</p>
                </div>
                <div>
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {proj.tags.map(tag => (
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
        </div>
      </section>

      {/* Achievements */}
      <section id="achievements" className="py-24 px-6 max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-white">Achievements & Activities</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl flex items-start gap-4">
            <div className="p-3 bg-amber-500/10 text-amber-400 rounded-xl border border-amber-500/20">
              <Award size={24} />
            </div>
            <div>
              <h4 className="font-semibold text-white">Hackathon Organizer</h4>
              <p className="text-slate-400 text-sm mt-1">Organized 2 college-level hackathons with 100+ student participants across multiple colleges[cite: 1].</p>
            </div>
          </div>

          <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl flex items-start gap-4">
            <div className="p-3 bg-indigo-500/10 text-indigo-400 rounded-xl border border-indigo-500/20">
              <Code size={24} />
            </div>
            <div>
              <h4 className="font-semibold text-white">Computer Society of India</h4>
              <p className="text-slate-400 text-sm mt-1">Active member contributing to technical events and developer workshops[cite: 1].</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 px-6 border-t border-slate-900 bg-slate-950 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-4">Let's Get in Touch</h2>
          <p className="text-slate-400 mb-8 text-sm">
            I'm always open to discussing new opportunities, full-stack projects, and tech collaborations.
          </p>

          <div className="flex flex-wrap justify-center gap-6 text-sm">
            <a 
              href="mailto:chandanlokeshnayaka@gmail.com" 
              className="inline-flex items-center gap-2 px-5 py-3 bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-xl text-slate-200 transition"
            >
              <Mail size={16} className="text-indigo-400" /> chandanlokeshnayaka@gmail.com[cite: 1]
            </a>
            <a 
              href="tel:+919019207061" 
              className="inline-flex items-center gap-2 px-5 py-3 bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-xl text-slate-200 transition"
            >
              <Phone size={16} className="text-indigo-400" /> +91 9019207061[cite: 1]
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}