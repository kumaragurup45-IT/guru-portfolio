import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, X, Code, BrainCircuit, QrCode, ScanSearch, type LucideIcon } from 'lucide-react';
import yogshalaImg from '../photos/projects/yogshala.png';
import scholaraxisImg from '../photos/projects/scholaraxis.png';
import dermacheckImg from '../photos/projects/dermacheck.png';
import dermascanAiImg from '../photos/projects/dermascan-ai.svg';
import qrScamDetectImg from '../photos/projects/qr-scam-detect.svg';
import tumourTrackerAiImg from '../photos/projects/tumourtracker-ai.svg';

type Project = {
  id: number;
  title: string;
  subtitle: string;
  role: string;
  period: string;
  description: string;
  image?: string;
  icon: LucideIcon;
  visualClass: string;
  github: string;
  demo: string;
  details: string;
};

const projects: Project[] = [
  {
    id: 1,
    title: 'YOGSHALA',
    subtitle: 'Smart Yoga & Wellness Companion',
    role: 'Role: Mobile App Developer',
    period: 'Feb 2026 - Present',
    description: 'The YOGSHALA application, while functional and user-friendly, has strong potential for future improvements and advanced feature integration. Several enhancements can be implemented to improve performance, usability, and overall user experience.',
    image: yogshalaImg,
    icon: ScanSearch,
    visualClass: 'from-cyan-500/25 via-cyan-400/10 to-transparent',
    github: 'https://github.com',
    demo: 'https://yogshala-six.vercel.app/',
    details: 'Focused on building a smooth wellness experience with scalable architecture, clean navigation, and room for future smart recommendations, progress tracking, and personalized yoga guidance.'
  },
  {
    id: 2,
    title: 'ScholarAxis',
    subtitle: 'Student Management App',
    role: 'Role: Hybrid App Developer',
    period: 'Jan 2026 - Present',
    description: 'Designed and developed a mobile-based educational platform aimed at improving student learning and productivity. The application provides access to study materials, tracks academic progress, and offers a structured interface for managing learning activities.',
    image: scholaraxisImg,
    icon: ScanSearch,
    visualClass: 'from-violet-500/25 via-fuchsia-400/10 to-transparent',
    github: 'https://github.com/kumaragurup45-IT/scholaraxis',
    demo: 'https://demo.com',
    details: 'Built with a hybrid mobile framework, the app delivers a seamless experience while supporting scalable backend integration for user data and content management.'
  },
  {
    id: 3,
    title: 'Dermacheck',
    subtitle: 'AI Powered Skin Intelligence',
    role: 'Role: AI/ML Developer',
    period: 'Mar 2026 - Present',
    description: 'Dermacheck is an innovative AI-powered healthcare application developed to transform dermatology services through smart skin disease detection, secure patient management, and digital doctor consultation.',
    image: dermacheckImg,
    icon: BrainCircuit,
    visualClass: 'from-emerald-500/25 via-cyan-400/10 to-transparent',
    github: 'https://github.com',
    demo: 'https://demo.com',
    details: 'The platform is designed for both patients and clinicians, enabling faster preliminary skin condition analysis using advanced image recognition technology with a secure, user-friendly workflow.'
  },
  {
    id: 4,
    title: 'TumourTracker AI',
    subtitle: 'Brain MRI Upload Interface',
    role: 'Role: Healthcare UI Designer',
    period: 'Apr 2026 - Present',
    description: 'This screen provides a clean and intuitive interface for uploading brain MRI scans. Users can input patient details such as name and ID, ensuring proper record management.',
    image: tumourTrackerAiImg,
    icon: BrainCircuit,
    visualClass: 'from-cyan-500/30 via-sky-400/10 to-violet-500/20',
    github: 'https://github.com',
    demo: 'https://demo.com',
    details: 'The drag-and-drop upload flow supports JPG and PNG formats while organizing patient metadata for AI-driven tumor detection, helping clinicians move from intake to analysis with minimal friction.'
  },
  {
    id: 5,
    title: 'QR Scam Detect',
    subtitle: 'Secure QR Scanning Interface',
    role: 'Role: Security Product Designer',
    period: 'Apr 2026 - Present',
    description: 'This screen presents a modern and user-friendly interface for scanning QR codes securely. Users can either scan directly using the camera, upload a QR image, or paste a URL for analysis.',
    image: qrScamDetectImg,
    icon: QrCode,
    visualClass: 'from-rose-500/30 via-orange-400/10 to-amber-500/20',
    github: 'https://github.com',
    demo: 'https://demo.com',
    details: 'The experience is structured around real-time protection, giving users multiple input options while emphasizing AI-powered detection of phishing attempts, suspicious redirects, and malicious links.'
  },
  {
    id: 6,
    title: 'DermaScan AI',
    subtitle: 'Intelligent Skin Scanner Initialization',
    role: 'Role: AI Health Interface Designer',
    period: 'Apr 2026 - Present',
    description: 'A modern AI-powered dermatology system initializing the skin analysis process. The interface represents real-time scanning using advanced machine learning to detect skin conditions with accuracy and efficiency.',
    image: dermascanAiImg,
    icon: ScanSearch,
    visualClass: 'from-emerald-500/30 via-teal-400/10 to-cyan-500/20',
    github: 'https://github.com',
    demo: 'https://demo.com',
    details: 'This concept screen frames the start of the analysis workflow, balancing medical clarity with a polished visual system that communicates live processing, model confidence, and diagnostic readiness.'
  },
];

const ProjectVisual = ({ project }: { project: Project }) => {
  const Icon = project.icon;

  if (project.image) {
    return (
      <img
        src={project.image}
        alt={`${project.title} preview`}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
      />
    );
  }

  return (
    <div className={`relative h-full w-full overflow-hidden bg-gradient-to-br ${project.visualClass}`}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.18),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(0,245,255,0.14),transparent_30%)]" />
      <div className="absolute inset-6 rounded-[28px] border border-white/10 bg-black/20 backdrop-blur-md" />
      <div className="absolute left-6 top-6 h-16 w-16 rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md flex items-center justify-center shadow-[0_0_25px_rgba(0,245,255,0.15)]">
        <Icon className="text-white" size={30} />
      </div>
      <div className="absolute right-6 top-6 h-10 w-24 rounded-full border border-primary/20 bg-primary/10" />
      <div className="absolute left-6 right-6 top-28 space-y-3">
        <div className="h-3 w-24 rounded-full bg-white/20" />
        <div className="h-3 w-full rounded-full bg-white/12" />
        <div className="h-3 w-5/6 rounded-full bg-white/12" />
      </div>
      <div className="absolute bottom-6 left-6 right-6 grid grid-cols-3 gap-3">
        <div className="h-20 rounded-2xl border border-white/10 bg-white/8" />
        <div className="h-20 rounded-2xl border border-white/10 bg-white/8" />
        <div className="h-20 rounded-2xl border border-white/10 bg-white/8" />
      </div>
    </div>
  );
};

const ProjectCard = ({ project, index, onSelect }: { project: Project, index: number, onSelect: (p: Project) => void }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -10 }}
      className="glass-card group flex h-[22rem] flex-col overflow-hidden md:h-[24rem]"
    >
      <div 
        className="relative h-28 shrink-0 cursor-pointer overflow-hidden bg-gradient-to-br from-white/5 to-transparent md:h-32"
        onClick={() => onSelect(project)}
      >
        <ProjectVisual project={project} />
        
        {/* Lightweight hover overlay */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.28, ease: 'easeOut' }}
          className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-tr from-primary/20 via-transparent to-secondary/15"
        />
        
        <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-bg-dark/30 to-transparent opacity-75 group-hover:opacity-90 transition-opacity duration-500" />
        
      </div>

      <div className="flex min-h-0 flex-1 flex-col p-4">
        <div className="cursor-pointer" onClick={() => onSelect(project)}>
          <h3 className="mb-1 text-base font-bold transition-colors group-hover:text-primary md:text-lg">{project.title}</h3>
          <p className="mb-2 text-xs font-medium text-secondary">{project.subtitle}</p>
          <p className="mb-3 text-[10px] uppercase tracking-[0.2em] text-white/55">{project.role}</p>
        </div>

        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <p className="text-white/70 text-xs mb-3 leading-relaxed md:text-sm">
                {project.description}
              </p>
              <p className="text-white/50 text-[10px] mb-4 italic md:text-xs">
                {project.details}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {!isExpanded && (
          <p className="mb-3 line-clamp-3 text-xs leading-relaxed text-white/60 md:text-sm">
            {project.description}
          </p>
        )}

        <div className="mt-auto grid grid-cols-2 gap-3">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group/link flex min-h-16 flex-col justify-between rounded-xl border border-white/10 bg-white/[0.06] p-3 transition-all hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/10"
          >
            <Github size={18} className="text-white/60 transition-colors group-hover/link:text-white" />
            <span className="mt-2 text-xs font-bold text-white/80">GitHub</span>
          </a>
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="group/link flex min-h-16 flex-col justify-between rounded-xl border border-primary/25 bg-primary/[0.12] p-3 shadow-[0_0_18px_rgba(0,255,200,0.08)] transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:bg-primary/20"
          >
            <ExternalLink size={18} className="text-primary transition-transform group-hover/link:translate-x-0.5" />
            <span className="mt-2 text-xs font-bold text-primary">Live Demo</span>
          </a>
        </div>
      </div>
    </motion.div>
  );
};

export const Projects = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full mb-12" />
        </motion.div>

        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {projects.map((project, index) => (
            <ProjectCard 
              key={project.id} 
              project={project} 
              index={index} 
              onSelect={setSelectedProject} 
            />
          ))}
        </motion.div>
      </div>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-bg-dark/80 backdrop-blur-xl"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-4xl glass-card overflow-hidden max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-6 right-6 p-2 glass rounded-full z-10 hover:bg-white/10 transition-colors"
              >
                <X size={24} />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="h-64 md:h-auto overflow-hidden bg-gradient-to-br from-white/5 to-transparent">
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.6 }}
                    className="h-full w-full"
                  >
                    <ProjectVisual project={selectedProject} />
                  </motion.div>
                </div>
                <div className="p-8 md:p-12 space-y-6">
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <h2 className="text-4xl font-bold mb-2">{selectedProject.title}</h2>
                    <p className="text-xl text-secondary font-medium">{selectedProject.subtitle}</p>
                    <p className="text-sm text-white/60 mt-3">{selectedProject.role}</p>
                    <p className="text-sm text-white/40 mt-1">{selectedProject.period}</p>
                  </motion.div>

                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="space-y-4"
                  >
                    <h4 className="text-lg font-bold flex items-center gap-2">
                      <Code className="text-primary" size={20} /> Project Overview
                    </h4>
                    <p className="text-white/70 leading-relaxed">
                      {selectedProject.description}
                    </p>
                    <p className="text-white/70 leading-relaxed">
                      {selectedProject.details}
                    </p>
                  </motion.div>

                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="grid grid-cols-1 gap-4 pt-4 sm:grid-cols-2"
                  >
                    <a
                      href={selectedProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-20 flex-col items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 p-4 font-bold text-white/75 transition-all hover:border-white/25 hover:bg-white/10 hover:text-white"
                    >
                      <Github size={22} />
                      <span>GitHub</span>
                    </a>
                    <a
                      href={selectedProject.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-20 flex-col items-center justify-center gap-2 rounded-xl border border-primary/30 bg-primary/10 p-4 font-bold text-primary shadow-[0_0_20px_rgba(0,245,255,0.12)] transition-all hover:border-primary/50 hover:bg-primary/20 hover:shadow-[0_0_28px_rgba(0,245,255,0.22)]"
                    >
                      <ExternalLink size={22} />
                      <span>Live Demo</span>
                    </a>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
