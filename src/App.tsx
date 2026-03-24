/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  Phone, 
  ExternalLink, 
  Code2, 
  Database, 
  BrainCircuit, 
  BarChart3, 
  Globe, 
  Cpu, 
  GraduationCap, 
  Award,
  ChevronRight,
  Terminal,
  User,
  Briefcase,
  MessageSquare,
  Menu,
  X,
  Download
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const CV_DATA = {
  name: "Masineedi Lokesh",
  role: "Data Science Enthusiast",
  email: "lokeshmasineedi233@gmail.com",
  phone: "+91 7013589889",
  location: "Phagwara, Punjab",
  linkedin: "https://www.linkedin.com/in/masineedilokesh/",
  github: "https://github.com/Lokeshmasineedi",
  resumeUrl: "/Lokesh_CV.pdf", // Place your Lokesh_CV.pdf in the public folder
  about: "I am currently pursuing a degree in Computer Science with a specialization in Data Science. My interests lie in machine learning, data analysis, and building scalable applications that leverage data for intelligent decision-making.\n\nI have worked on projects involving AI-based image processing and data visualization dashboards, and I am passionate about applying my skills to solve real-world challenges.",
  bio: "Aspiring Data Scientist focused on machine learning, data analysis, and building data-driven solutions.",
  skills: [
    { category: "Programming", items: ["Python", "SQL", "C", "C++", "Java"], icon: Cpu },
    { category: "Core CS", items: ["Data Structures & Algorithms", "DBMS", "OS", "Networking"], icon: Database },
    { category: "Data Science", items: ["Pandas", "NumPy", "Matplotlib", "Seaborn", "Scikit-learn"], icon: BrainCircuit },
    { category: "BI Tools", items: ["Power BI", "Excel"], icon: BarChart3 },
    { category: "Web", items: ["HTML", "CSS", "React"], icon: Globe },
    { category: "Frameworks", items: ["Django", "FastAPI"], icon: Terminal },
    { category: "Soft Skills", items: ["Problem-solving", "Leadership", "Teamwork", "Time Management"], icon: Code2 }
  ],
  projects: [
    {
      title: "Med Plant AI",
      date: "Feb 2026",
      description: [
        "AI-powered medicinal plant identification system.",
        "Image upload + plant info generation using Gemini API.",
        "React + TypeScript frontend with authentication and history.",
        "REST API integration for seamless data flow."
      ],
      tech: ["React", "TypeScript", "Gemini API", "Context API", "CSS Modules"],
      github: "https://github.com/Lokeshmasineedi/MedPlant-AI"
    },
    {
      title: "MGNREGA Dashboard",
      date: "Nov 2025",
      description: [
        "Power BI dashboard for workforce and expenditure analysis.",
        "Data cleaning with Power Query for accurate insights.",
        "DAX measures and visualization for trend identification."
      ],
      tech: ["Power BI", "DAX", "Data Modeling", "Power Query"],
      github: "https://github.com/Lokeshmasineedi/MGNREGA-Employment-and-Expenditure-Dashboard"
    }
  ],
  training: [
    {
      title: "Summer Trainee",
      organization: "Lovely Professional University",
      period: "June 2025 – July 2025",
      certificateUrl: "https://drive.google.com/file/d/1gZRgSqN_xNFsoq5W7MDTKAqDoQkWy922/view",
      description: [
        "Developed a console-based Library Management System to efficiently manage book records including addition, deletion, and display operations.",
        "Implemented searching and sorting functionalities to quickly retrieve and organize book information.",
        "Applied core Data Structures and Algorithms concepts to ensure optimized data handling and performance.",
        "Tech: C++, Data Structures (Arrays, Linked Lists, Searching & Sorting)"
      ]
    }
  ],
  education: [
    {
      school: "Lovely Professional University",
      degree: "B.Tech in Computer Science and Engineering",
      period: "2023 – Present",
      grade: "CGPA: 5.9"
    },
    {
      school: "Tirumala Junior College",
      degree: "Intermediate",
      period: "2021 – 2023",
      grade: "76%"
    },
    {
      school: "Sri Gowthami EM High School",
      degree: "Matriculation",
      period: "2020 – 2021",
      grade: "100%"
    }
  ],
  certificates: [
    { 
      title: "Build Generative AI Apps and Solutions with No-Code Tools", 
      date: "August 2025",
      certificateUrl: "https://drive.google.com/file/d/1W_OIyjYRz0Q4s1s3h5fFOmV6arEUhiHh/view"
    },
    { 
      title: "Introduction to Hardware and Operating Systems", 
      date: "September 2024",
      certificateUrl: "https://drive.google.com/file/d/1NzY4eT8JhcdFXsYtIrrUbMoS6AV-CkUK/view"
    },
    { 
      title: "Unrevealing Basics Python Towards ML/AI", 
      date: "March 2024",
      certificateUrl: "https://drive.google.com/file/d/1wkfrOi2jlzMGvHEi_7Uv0fwwGKUrsFyt/view"
    },
    { 
      title: "Foundations of Cyber Security", 
      date: "February 2024",
      certificateUrl: "https://drive.google.com/file/d/12s62oRwPdtNSRrCjA1nARhdIYNHV-x-L/view"
    }
  ]
};

interface NavLinkProps {
  href: string;
  children: React.ReactNode;
  onClick?: () => void;
}

const NavLink: React.FC<NavLinkProps> = ({ href, children, onClick }) => (
  <a 
    href={href} 
    onClick={onClick}
    className="text-zinc-400 hover:text-blue-500 font-medium transition-colors duration-300"
  >
    {children}
  </a>
);

interface SectionProps {
  id: string;
  title: string;
  children: React.ReactNode;
  icon?: any;
}

const Section: React.FC<SectionProps> = ({ id, title, children, icon: Icon }) => (
  <section id={id} className="py-24 scroll-mt-16">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <div className="flex items-center gap-4 mb-12">
        {Icon && (
          <div className="p-3 bg-blue-500/10 rounded-2xl border border-blue-500/20">
            <Icon className="w-6 h-6 text-blue-500" />
          </div>
        )}
        <h2 className="text-3xl font-bold text-white">{title}</h2>
        <div className="flex-grow h-px bg-gradient-to-r from-blue-500/20 to-transparent ml-4" />
      </div>
      {children}
    </motion.div>
  </section>
);

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#050505] text-zinc-300 font-sans selection:bg-blue-500/30 selection:text-blue-200">
      {/* Navbar */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#050505]/80 backdrop-blur-lg border-b border-zinc-800 py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-6xl mx-auto px-6 flex justify-end items-center">
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <NavLink href="#home">Home</NavLink>
            <NavLink href="#about">About</NavLink>
            <NavLink href="#skills">Skills</NavLink>
            <NavLink href="#projects">Projects</NavLink>
            <NavLink href="#education">Education</NavLink>
            <NavLink href="#contact">Contact</NavLink>
            <a 
              href={CV_DATA.resumeUrl} 
              target="_blank"
              rel="noopener noreferrer"
              download="Lokesh_CV.pdf"
              className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-full transition-all flex items-center gap-2"
            >
              <Download className="w-4 h-4" /> Resume
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-[#0a0a0a] border-b border-zinc-800 overflow-hidden"
            >
              <div className="flex flex-col p-6 gap-4">
                {['Home', 'About', 'Skills', 'Projects', 'Education', 'Contact'].map(item => (
                  <NavLink key={item} href={`#${item.toLowerCase()}`} onClick={() => setIsMenuOpen(false)}>{item}</NavLink>
                ))}
                <a 
                  href={CV_DATA.resumeUrl} 
                  target="_blank"
                  rel="noopener noreferrer"
                  download="Lokesh_CV.pdf"
                  className="text-blue-500 font-bold flex items-center gap-2 mt-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <Download className="w-4 h-4" /> Resume
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <header id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/10 blur-[120px] rounded-full" />
        
        <div className="max-w-4xl mx-auto px-6 w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-6xl md:text-8xl font-black text-white tracking-tighter leading-[0.9] mb-4">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">
                MASINEEDI LOKESH
              </span>
            </h1>
            <h2 className="text-2xl md:text-3xl font-bold text-zinc-500 mb-6 tracking-tight">
              {CV_DATA.role}
            </h2>
            <p className="text-xl text-zinc-400 mb-8 max-w-2xl leading-relaxed whitespace-pre-line">
              {CV_DATA.bio}
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="flex gap-3">
                <a href={CV_DATA.github} target="_blank" rel="noopener noreferrer" className="p-4 bg-zinc-900 border border-zinc-800 rounded-xl hover:border-blue-500/50 transition-all">
                  <Github className="w-5 h-5" />
                </a>
                <a href={CV_DATA.linkedin} target="_blank" rel="noopener noreferrer" className="p-4 bg-zinc-900 border border-zinc-800 rounded-xl hover:border-blue-500/50 transition-all">
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6">
        {/* About Section */}
        <Section id="about" title="About Me" icon={User}>
          <div className="max-w-4xl">
            <p className="text-xl leading-relaxed text-zinc-400 mb-8 whitespace-pre-line">
              {CV_DATA.about}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-6 bg-zinc-900/50 rounded-2xl border border-zinc-800">
                <h4 className="text-blue-500 font-bold mb-2">Education</h4>
                <p className="text-white font-medium">B.Tech CSE</p>
                <p className="text-sm text-zinc-500">Lovely Professional University</p>
              </div>
              <div className="p-6 bg-zinc-900/50 rounded-2xl border border-zinc-800">
                <h4 className="text-blue-500 font-bold mb-2">Location</h4>
                <p className="text-white font-medium">Punjab, India</p>
                <p className="text-sm text-zinc-500">Open to Relocation</p>
              </div>
            </div>
          </div>
        </Section>

        {/* Skills Section */}
        <Section id="skills" title="My Skills" icon={Code2}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CV_DATA.skills.map((skill, idx) => (
              <motion.div
                key={skill.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-8 bg-zinc-900/30 rounded-3xl border border-zinc-800 hover:border-blue-500/30 transition-all group"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-zinc-800 rounded-xl group-hover:bg-blue-500/10 transition-colors">
                    <skill.icon className="w-5 h-5 text-zinc-400 group-hover:text-blue-500" />
                  </div>
                  <h3 className="text-lg font-bold text-white">{skill.category}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {skill.items.map(item => (
                    <span key={item} className="px-3 py-1 bg-zinc-800 text-zinc-400 text-sm rounded-lg border border-zinc-700">
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </Section>

        {/* Projects Section */}
        <Section id="projects" title="Featured Projects">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {CV_DATA.projects.map((project, idx) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="group relative bg-zinc-900/50 rounded-[2rem] border border-zinc-800 overflow-hidden hover:border-blue-500/30 transition-all"
              >
                <div className="p-8">
                  <div className="flex justify-between items-start mb-6">
                    <div className="w-1 h-1" />
                    <span className="text-xs font-bold text-zinc-500 uppercase tracking-widest bg-zinc-800 px-3 py-1 rounded-full">
                      {project.date}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-blue-500 transition-colors">
                    {project.title}
                  </h3>
                  <ul className="space-y-3 mb-8">
                    {project.description.map((item, i) => (
                      <li key={i} className="text-zinc-400 text-sm flex items-start gap-3">
                        <ChevronRight className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.tech.map(t => (
                      <span key={t} className="text-[10px] font-bold uppercase tracking-widest text-blue-400 bg-blue-500/5 px-2 py-1 rounded border border-blue-500/10">
                        {t}
                      </span>
                    ))}
                  </div>
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-white font-bold hover:text-blue-500 transition-colors">
                    View Project
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </Section>

        {/* Training Section */}
        <Section id="training" title="Training" icon={Award}>
          <div className="space-y-6">
            {CV_DATA.training.map(item => (
              <div key={item.title} className="p-8 bg-zinc-900/30 rounded-3xl border border-zinc-800">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                  <div className="flex items-center gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-xl font-bold text-white">{item.title}</h3>
                        {item.certificateUrl && (
                          <a 
                            href={item.certificateUrl} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="p-1.5 bg-zinc-800 rounded-lg text-blue-500 hover:bg-blue-500/10 transition-colors"
                            title="View Certificate"
                          >
                            <Award className="w-4 h-4" />
                          </a>
                        )}
                      </div>
                      <p className="text-blue-500 font-medium">{item.organization}</p>
                    </div>
                  </div>
                  <span className="text-sm text-zinc-500 font-medium">{item.period}</span>
                </div>
                <ul className="space-y-3">
                  {item.description.map((desc, i) => (
                    <li key={i} className="text-zinc-400 text-sm flex items-start gap-3">
                      <ChevronRight className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                      {desc}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        {/* Education Section */}
        <Section id="education" title="Education" icon={GraduationCap}>
          <div className="space-y-8">
            {CV_DATA.education.map((edu, idx) => (
              <div key={edu.school} className="relative pl-12 before:absolute before:left-0 before:top-0 before:bottom-0 before:w-px before:bg-zinc-800">
                <div className="absolute left-[-4px] top-0 w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]" />
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                  <div>
                    <h3 className="text-xl font-bold text-white">{edu.school}</h3>
                    <p className="text-zinc-400">{edu.degree}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-blue-500 font-bold">{edu.grade}</p>
                    <p className="text-sm text-zinc-500">{edu.period}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* Certifications Section */}
        <Section id="certifications" title="Certifications">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CV_DATA.certificates.map(cert => (
              <a 
                key={cert.title} 
                href={cert.certificateUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-6 bg-zinc-900/30 rounded-2xl border border-zinc-800 hover:bg-zinc-900/50 hover:border-blue-500/30 transition-all group block"
              >
                <Award className="w-8 h-8 text-blue-500 mb-4 group-hover:scale-110 transition-transform" />
                <h4 className="font-bold text-white mb-1">{cert.title}</h4>
                <p className="text-sm text-zinc-500">{cert.date}</p>
              </a>
            ))}
          </div>
        </Section>

        {/* Contact Section */}
        <Section id="contact" title="Get In Touch" icon={MessageSquare}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h3 className="text-4xl font-black text-white tracking-tighter mb-6">Let's discuss your project</h3>
              <p className="text-zinc-400 mb-8 text-lg">
                I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
              </p>
              <div className="space-y-6">
                <a href={`mailto:${CV_DATA.email}`} className="flex items-center gap-4 p-4 bg-zinc-900/50 rounded-2xl border border-zinc-800 hover:border-blue-500/30 transition-all group">
                  <div className="p-3 bg-zinc-800 rounded-xl group-hover:bg-blue-500/10 transition-colors">
                    <Mail className="w-5 h-5 text-blue-500" />
                  </div>
                  <div>
                    <p className="text-xs text-zinc-500 uppercase tracking-widest font-bold">Email Me</p>
                    <p className="text-white font-medium">{CV_DATA.email}</p>
                  </div>
                </a>
                <a href={`tel:${CV_DATA.phone}`} className="flex items-center gap-4 p-4 bg-zinc-900/50 rounded-2xl border border-zinc-800 hover:border-blue-500/30 transition-all group">
                  <div className="p-3 bg-zinc-800 rounded-xl group-hover:bg-blue-500/10 transition-colors">
                    <Phone className="w-5 h-5 text-blue-500" />
                  </div>
                  <div>
                    <p className="text-xs text-zinc-500 uppercase tracking-widest font-bold">Call Me</p>
                    <p className="text-white font-medium">{CV_DATA.phone}</p>
                  </div>
                </a>
              </div>
            </div>
            
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input type="text" placeholder="Your Name" className="w-full p-4 bg-zinc-900 border border-zinc-800 rounded-xl focus:outline-none focus:border-blue-500 transition-colors" />
                <input type="email" placeholder="Your Email" className="w-full p-4 bg-zinc-900 border border-zinc-800 rounded-xl focus:outline-none focus:border-blue-500 transition-colors" />
              </div>
              <input type="text" placeholder="Subject" className="w-full p-4 bg-zinc-900 border border-zinc-800 rounded-xl focus:outline-none focus:border-blue-500 transition-colors" />
              <textarea placeholder="Message" rows={5} className="w-full p-4 bg-zinc-900 border border-zinc-800 rounded-xl focus:outline-none focus:border-blue-500 transition-colors resize-none" />
              <button className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-blue-600/20">
                Send Message
              </button>
            </form>
          </div>
        </Section>
      </main>
    </div>
  );
}
