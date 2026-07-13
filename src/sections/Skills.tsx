import React, { useRef, useState, useMemo } from 'react';
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'framer-motion';
import { Database, Brain, Layout, Search, Filter, Sparkles, Code2, Terminal, Cpu, Award, ExternalLink, X, Briefcase } from 'lucide-react';
import guviHtmlCssImage from '../photos/certificate/Guvi (HTML @  CSS).jpeg';
import guviFigmaImage from '../photos/certificate/HCL GUVI (Figma).png';
import guviGenAiWorkshopImage from '../photos/certificate/HCL GUVI (Generative Ai -Workshop).png';
import guviUiUxImage from '../photos/certificate/HCL GUVI (UI & UX).png';
import infoTechAiImage from '../photos/certificate/INFO-TECH (AI).png';
import infoTechRoadImage from '../photos/certificate/INFO-TECH.png';
import hpImage from '../photos/certificate/HP.png';
import webDevImage from '../photos/certificate/WEB DEVELOPMENT-HTML & CSS.png';
import blockchainImage from '../photos/certificate/BLACK-CHAIN.png';
import excelImage from '../photos/certificate/Excel.png';
import offerLetterImage from '../photos/internship/Offer letter.png';
import lorImage from '../photos/internship/LOR.png';
import internshipCertificationImage from '../photos/internship/Internship certification.png';

interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  image: string;
  link: string;
  tags: string[];
}

interface Internship {
  id: string;
  title: string;
  company: string;
  role: string;
  duration: string;
  description: string;
  image: string;
  tags: string[];
  status: 'Completed' | 'Ongoing';
}

interface BrandLogo {
  name: string;
  logo: string;
  href?: string;
}

const brandLogos: BrandLogo[] = [
  { name: 'HTML', logo: 'https://cdn.simpleicons.org/html5/E34F26' },
  { name: 'CSS', logo: 'https://cdn.simpleicons.org/css/1572B6' },
  { name: 'JavaScript', logo: 'https://cdn.simpleicons.org/javascript/F7DF1E' },
  { name: 'React', logo: 'https://cdn.simpleicons.org/react/61DAFB' },
  { name: 'Node.js', logo: 'https://cdn.simpleicons.org/nodedotjs/339933' },
  { name: 'Python', logo: 'https://cdn.simpleicons.org/python/3776AB' },
  { name: 'MySQL', logo: 'https://cdn.simpleicons.org/mysql/4479A1' },
  { name: 'MongoDB', logo: 'https://cdn.simpleicons.org/mongodb/47A248' },
  { name: 'GitHub', logo: 'https://cdn.simpleicons.org/github/181717' },
  { name: 'Figma', logo: 'https://cdn.simpleicons.org/figma/F24E1E' },
  { name: 'AWS', logo: 'https://cdn.simpleicons.org/amazonaws/FF9900' },
  { name: 'Docker', logo: 'https://cdn.simpleicons.org/docker/2496ED' },
];

const sampleCertificates: Certificate[] = [
  {
    id: '1',
    title: 'HTML & CSS Project',
    issuer: 'GUVI | HCL',
    date: 'Feb 2026',
    image: guviHtmlCssImage,
    link: guviHtmlCssImage,
    tags: ['HTML', 'CSS', 'Web Development']
  },
  {
    id: '2',
    title: 'From Student to UX Professional',
    issuer: 'GUVI | HCL',
    date: 'Mar 2026',
    image: guviUiUxImage,
    link: guviUiUxImage,
    tags: ['UI', 'UX', 'Design']
  },
  {
    id: '3',
    title: '90-Minute Generative AI Workshop',
    issuer: 'GUVI | HCL',
    date: 'Mar 2026',
    image: guviGenAiWorkshopImage,
    link: guviGenAiWorkshopImage,
    tags: ['Generative AI', 'Workshop', 'Career Growth']
  },
  {
    id: '4',
    title: 'Design Faster with Figma',
    issuer: 'GUVI | HCL',
    date: 'Mar 2026',
    image: guviFigmaImage,
    link: guviFigmaImage,
    tags: ['Figma', 'UI Design', 'Collaboration']
  },
  {
    id: '5',
    title: 'AI based Gesture Recognition in Embedded Systems',
    issuer: 'Indian Info Tech',
    date: 'Aug 2025',
    image: infoTechAiImage,
    link: infoTechAiImage,
    tags: ['AI', 'Embedded Systems', 'Gesture Recognition']
  },
  {
    id: '6',
    title: 'Road Sign Detection using AI',
    issuer: 'Indian Info Tech',
    date: 'Aug 2025',
    image: infoTechRoadImage,
    link: infoTechRoadImage,
    tags: ['AI', 'Computer Vision', 'Object Detection']
  },
  {
    id: '7',
    title: 'Presenting Data',
    issuer: 'HP LIFE | HP Foundation',
    date: 'Sep 2025',
    image: hpImage,
    link: hpImage,
    tags: ['Data', 'Analysis', 'Presentation']
  },
  {
    id: '8',
    title: 'WEB DEVELOPMENT - HTML & CSS',
    issuer: 'PRO AGGRESSIVE TECHIE',
    date: 'Oct 2025',
    image: webDevImage,
    link: webDevImage,
    tags: ['HTML', 'CSS', 'Web Development']
  },
  {
    id: '9',
    title: 'Blockchain Technology and its Applications',
    issuer: 'Indian Info Tech',
    date: 'Aug 2025',
    image: blockchainImage,
    link: blockchainImage,
    tags: ['Blockchain', 'Web3', 'Decentralization']
  },
  {
    id: '10',
    title: 'Getting Started with Microsoft Excel',
    issuer: 'Coursera',
    date: 'May 2026',
    image: excelImage,
    link: excelImage,
    tags: ['Microsoft Excel', 'Spreadsheets', 'Data Analysis']
  },

];

const sampleInternships: Internship[] = [
  {
    id: 'codec-technologies-offer-letter',
    title: 'Internship Offer Letter',
    company: 'Codec Technologies Pvt. Ltd.',
    role: 'Project Intern',
    duration: 'Issued 11/06/2026',
    description: 'Official offer letter for the 1 month internship program as Project Intern.',
    image: offerLetterImage,
    tags: ['Offer Letter', 'Project Intern', 'AICTE'],
    status: 'Completed'
  },
  {
    id: 'codec-technologies-lor',
    title: 'Letter of Recommendation',
    company: 'Codec Technologies Pvt. Ltd.',
    role: 'MERN Stack Developer Intern',
    duration: 'Issued 06/30/2026',
    description: 'Letter of recommendation recognizing internship performance, dedication, and technical skills.',
    image: lorImage,
    tags: ['LOR', 'Performance', 'Recommendation'],
    status: 'Completed'
  },
  {
    id: 'codec-technologies-certification',
    title: 'Internship Certification',
    company: 'Codec Technologies Pvt. Ltd.',
    role: 'MERN Stack Developer Intern',
    duration: '11/06/2026 - 11/07/2026',
    description: 'Completion certificate for the 1 month AICTE and ICAC approved internship program.',
    image: internshipCertificationImage,
    tags: ['Certificate', 'MERN Stack', 'Full Stack'],
    status: 'Completed'
  },
];

const CertificateCard = ({ cert, index, onFilter, onShowDetails }: { cert: Certificate; index: number; onFilter: () => void; onShowDetails: (e: React.MouseEvent) => void }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        perspective: "1000px",
      }}
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ scale: 1.04 }}
      transition={{ duration: 0.3 }}
      className="glass-card group relative flex h-[28rem] w-[320px] shrink-0 cursor-pointer flex-col overflow-hidden p-5 text-left md:h-[30rem] md:w-[360px]"
      onClick={onFilter}
    >
      {/* Pulsing Background Glow */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.4, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute inset-0 bg-primary/20 blur-[60px] rounded-full"
        />
      </div>

      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div
        style={{ transform: "translateZ(40px)" }}
        className="relative z-10 mb-5 overflow-hidden rounded-2xl border border-white/10 bg-white/5"
      >
        <img
          src={cert.image}
          alt={cert.title}
          className="h-44 w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
          referrerPolicy="no-referrer"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg-dark/35 via-transparent to-white/10" />
      </div>

      <h4
        style={{ transform: "translateZ(30px)" }}
        className="relative z-10 mb-2 text-xl font-bold leading-tight group-hover:text-primary transition-colors"
      >
        {cert.title}
      </h4>
      <p
        style={{ transform: "translateZ(20px)" }}
        className="relative z-10 mb-4 text-xs font-bold uppercase tracking-widest text-white/40"
      >
        {cert.issuer} • {cert.date}
      </p>

      <div className="relative z-10 mb-4 flex items-center gap-3">
        <div className="rounded-2xl bg-white/5 p-3 transition-all duration-300 group-hover:bg-primary/10 group-hover:shadow-[0_0_20px_rgba(0,245,255,0.2)]">
          <Award className="text-primary" size={22} />
        </div>
        <p className="text-sm leading-relaxed text-white/60">
          Verified participation and practical learning milestone in {cert.title}.
        </p>
      </div>

      <div
        style={{ transform: "translateZ(10px)" }}
        className="relative z-10 mt-auto mb-4 flex flex-wrap gap-2"
      >
        {cert.tags.map(tag => (
          <span key={tag} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] uppercase tracking-wide text-white/45">
            {tag}
          </span>
        ))}
      </div>

      <button
        onClick={onShowDetails}
        className="relative z-10 mt-2 inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[10px] font-bold uppercase tracking-widest transition-all duration-300 hover:border-primary hover:bg-primary hover:text-bg-dark"
      >
        View Details
      </button>

      <div className="absolute -bottom-1 -left-1 -right-1 h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity blur-sm" />
    </motion.div>
  );
};

const InternshipCard = ({ internship, index }: { internship: Internship; index: number }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["12deg", "-12deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-12deg", "12deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        perspective: "1000px",
      }}
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ scale: 1.03 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className="glass-card group relative flex h-[34rem] flex-col overflow-hidden md:h-[36rem]"
    >
      <div className="relative z-10 p-4 pb-3">
        <p className="mb-1 text-xs font-semibold text-secondary">{internship.company}</p>
        <h4 className="text-lg font-bold leading-tight group-hover:text-primary transition-colors">
          {internship.title}
        </h4>
      </div>

      <div className="relative h-64 shrink-0 overflow-hidden border-y border-white/10 bg-white md:h-72">
        <img
          src={internship.image}
          alt={internship.title}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-contain object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg-dark/20 via-transparent to-transparent" />
        <span className={`absolute top-3 right-3 rounded-full border px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider ${
          internship.status === 'Ongoing'
            ? 'border-primary/30 bg-primary/20 text-primary'
            : 'border-white/20 bg-white/10 text-white/60'
        }`}>
          {internship.status}
        </span>
      </div>

      <div className="flex min-h-0 flex-1 flex-col p-4">
        <div className="mb-3 flex items-start gap-3">
          <div className="rounded-xl bg-white/5 p-2 transition-colors group-hover:bg-primary/10">
            <Briefcase className="text-primary" size={20} />
          </div>
          <div>
            <span className="text-primary text-[10px] font-bold uppercase tracking-[0.28em]">
              {internship.duration}
            </span>
            <p className="mt-1 text-xs font-medium text-white/60">{internship.role}</p>
          </div>
        </div>

        <p className="mb-3 line-clamp-3 text-xs leading-relaxed text-white/60 md:text-sm">
          {internship.description}
        </p>

        <div className="mt-auto flex flex-wrap gap-2">
          {internship.tags.map(tag => (
            <span
              key={tag}
              className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[9px] font-medium text-white/45"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const CertificateModal = ({ cert, onClose, allSkills }: { cert: Certificate; onClose: () => void; allSkills: any[] }) => {
  const relatedSkills = useMemo(() => {
    const certTags = cert.tags.map(t => t.toLowerCase());
    return allSkills.filter(skill => {
      const skillName = skill.name.toLowerCase();
      const skillTags = (skill.tags || []).map((t: string) => t.toLowerCase());
      return certTags.some(tag => skillName.includes(tag) || tag.includes(skillName)) ||
        skillTags.some((st: string) => certTags.some(ct => st.includes(ct) || ct.includes(st)));
    });
  }, [cert, allSkills]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-bg-dark/90 backdrop-blur-xl"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="relative max-w-5xl w-full bg-bg-darker border border-white/10 rounded-3xl overflow-hidden shadow-2xl"
        onClick={e => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-6 right-6 z-10 p-2 bg-white/5 hover:bg-white/10 rounded-full transition-colors"
        >
          <X size={24} />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="relative aspect-[4/3] lg:aspect-auto">
            <img
              src={cert.image}
              alt={cert.title}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="p-8 md:p-12 flex flex-col justify-center max-h-[90vh] overflow-y-auto">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-primary/10 rounded-2xl">
                <Award className="text-primary" size={32} />
              </div>
              <div>
                <p className="text-primary font-bold uppercase tracking-[0.2em] text-xs mb-1">{cert.issuer}</p>
                <p className="text-white/40 text-sm">{cert.date}</p>
              </div>
            </div>

            <h3 className="text-3xl md:text-4xl font-bold mb-6 leading-tight">{cert.title}</h3>

            <p className="text-white/60 mb-8 text-lg leading-relaxed">
              This certification validates advanced proficiency in {cert.title}, demonstrating a commitment to professional growth and technical excellence.
            </p>

            {relatedSkills.length > 0 && (
              <div className="mb-8">
                <p className="text-white/40 text-xs font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
                  <Sparkles size={14} className="text-primary" />
                  Validated Skills
                </p>
                <div className="flex flex-wrap gap-2">
                  {relatedSkills.map(skill => (
                    <div key={skill.name} className="px-3 py-1 bg-primary/5 border border-primary/20 rounded-lg flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      <span className="text-sm text-white/80">{skill.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="flex flex-wrap gap-2 mb-10">
              {cert.tags.map(tag => (
                <span key={tag} className="px-4 py-1.5 bg-white/5 border border-white/10 rounded-full text-xs text-white/60 uppercase tracking-widest">
                  {tag}
                </span>
              ))}
            </div>

            <a
              href={cert.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-bg-dark font-bold rounded-full hover:shadow-[0_0_30px_rgba(0,245,255,0.4)] transition-all duration-300 group"
            >
              Verify Certificate
              <ExternalLink size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const CircularProgress = ({ level, index }: { level: number; index: number }) => {
  const radius = 36;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (level / 100) * circumference;
  const gradientId = `gradient-${index}`;

  return (
    <div className="relative flex items-center justify-center w-24 h-24">
      <svg className="w-full h-full transform -rotate-90">
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00f5ff" />
            <stop offset="100%" stopColor="#8b5cf6" />
          </linearGradient>
        </defs>
        <circle
          cx="48"
          cy="48"
          r={radius}
          stroke="currentColor"
          strokeWidth="6"
          fill="transparent"
          className="text-white/5"
        />
        <motion.circle
          cx="48"
          cy="48"
          r={radius}
          stroke={`url(#${gradientId})`}
          strokeWidth="6"
          fill="transparent"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          whileInView={{ strokeDashoffset: offset }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, delay: 0.2, ease: "easeOut" }}
          className="drop-shadow-[0_0_8px_rgba(0,245,255,0.5)]"
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-lg font-bold text-white">{level}%</span>
      </div>
    </div>
  );
};

const SkillCard = ({ skill, index }: { skill: any; index: number }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const getSkillLevelText = (level: number) => {
    if (level >= 90) return "Expert";
    if (level >= 80) return "Advanced";
    if (level >= 70) return "Intermediate";
    return "Learning";
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        perspective: "1000px",
      }}
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.3 }}
      className="glass-card p-6 flex flex-col items-center text-center group relative overflow-hidden"
    >
      {/* Shimmering Pulse Effect */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        animate={{
          opacity: [0.1, 0.3, 0.1],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 via-transparent to-secondary/5" />
      </motion.div>

      {/* Moving Shimmer Streak */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        initial={{ x: '-150%', skewX: -20 }}
        animate={{ x: '150%', skewX: -20 }}
        transition={{
          duration: 2.5,
          repeat: Infinity,
          ease: "easeInOut",
          repeatDelay: 4
        }}
      >
        <div className="w-1/2 h-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </motion.div>

      {/* Pulsing Background Glow */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.4, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute inset-0 bg-primary/20 blur-[60px] rounded-full"
        />
      </div>

      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div
        style={{ transform: "translateZ(50px)" }}
        className="relative z-10 mb-4 p-4 bg-white/5 rounded-2xl group-hover:scale-110 group-hover:bg-primary/10 transition-all duration-300 group-hover:shadow-[0_0_20px_rgba(0,245,255,0.2)]"
      >
        <CircularProgress level={skill.level} index={index} />
      </div>

      <h4
        style={{ transform: "translateZ(30px)" }}
        className="relative z-10 text-xl font-bold mb-1 group-hover:text-primary transition-colors"
      >
        {skill.name}
      </h4>
      <p
        style={{ transform: "translateZ(20px)" }}
        className="relative z-10 text-white/40 text-xs uppercase tracking-widest font-bold mb-3"
      >
        {getSkillLevelText(skill.level)}
      </p>

      <div
        style={{ transform: "translateZ(10px)" }}
        className="relative z-10 flex flex-wrap justify-center gap-1 mt-auto"
      >
        {skill.tags?.map((tag: string) => (
          <span key={tag} className="px-2 py-0.5 bg-white/5 border border-white/10 rounded text-[8px] text-white/40 uppercase tracking-tighter">
            {tag}
          </span>
        ))}
      </div>

      <div className="absolute -bottom-1 -left-1 -right-1 h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity blur-sm" />
    </motion.div>
  );
};

const skillCategories = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    icon: <Layout className="text-primary" />,
    skills: [
      { name: 'HTML', level: 90, tags: ['CSS', 'JavaScript'] },
      { name: 'React', level: 50, tags: ['Hooks', 'Context', 'Redux'] },


    ]
  },
  {
    id: 'backend',
    title: 'Backend & Database',
    icon: <Database className="text-secondary" />,
    skills: [
      { name: 'Java', level: 65, tags: ['Spring Boot', 'OOP', 'Multithreading'] },


    ]
  },
  {
    id: 'ai',
    title: 'AI & Machine Learning',
    icon: <Brain className="text-accent" />,
    skills: [

      { name: 'Python', level: 70, tags: ['Pandas', 'NumPy', 'Scikit-Learn'] },


    ]
  },
  {
    id: 'tools',
    title: 'DevOps & Tools',
    icon: <Terminal className="text-white/60" />,
    skills: [
      { name: 'Git/GitHub', level: 85, tags: ['Version Control', 'Actions', 'Workflow'] },


    ]
  }
];

const BrandLogosShowcase = ({ items }: { items: BrandLogo[] }) => {
  const [hoveredLogo, setHoveredLogo] = useState<string | null>(null);
  const marqueeItems = [...items, ...items];

  return (
    <div className="mb-20">
      <div className="mx-auto max-w-6xl rounded-3xl border border-white/10 bg-white/[0.03] px-6 py-10 shadow-[0_18px_70px_rgba(0,0,0,0.35)] backdrop-blur-xl md:px-10 md:py-12">
        <div className="mb-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/45">Trusted Technologies</p>
          <h3 className="mt-3 text-2xl font-semibold text-white/85 md:text-3xl">
            Skills & Tools I Build With
          </h3>
        </div>

        <div className="hidden lg:block">
          <div className="brand-marquee-frame">
            <div className="brand-marquee-track">
              {marqueeItems.map((item, index) => {
                const isHovered = hoveredLogo === item.name;
                const shouldDim = hoveredLogo !== null && !isHovered;

                return (
                  <a
                    key={`${item.name}-${index}`}
                    href={item.href ?? '#'}
                    onClick={(e) => !item.href && e.preventDefault()}
                    onMouseEnter={() => setHoveredLogo(item.name)}
                    onMouseLeave={() => setHoveredLogo(null)}
                    className="brand-logo-item"
                    aria-label={item.name}
                  >
                    <img
                      src={item.logo}
                      alt=""
                      loading="lazy"
                      className={`h-9 w-auto max-w-[6.2rem] object-contain transition-all duration-400 ease-in-out ${isHovered ? 'grayscale-0 opacity-100 scale-[1.08]' : 'grayscale opacity-70 scale-100'} ${shouldDim ? 'opacity-45' : ''}`}
                    />
                    <span className={`brand-logo-label ${isHovered ? 'text-white/85' : ''} ${shouldDim ? 'opacity-45' : ''}`}>
                      {item.name}
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 items-center justify-items-center gap-x-6 gap-y-8 sm:grid-cols-4 md:grid-cols-6 lg:hidden">
          {items.map((item) => {
            const isHovered = hoveredLogo === item.name;
            const shouldDim = hoveredLogo !== null && !isHovered;

            return (
              <a
                key={item.name}
                href={item.href ?? '#'}
                onClick={(e) => !item.href && e.preventDefault()}
                onMouseEnter={() => setHoveredLogo(item.name)}
                onMouseLeave={() => setHoveredLogo(null)}
                className="brand-logo-item"
                aria-label={item.name}
              >
                <img
                  src={item.logo}
                  alt=""
                  loading="lazy"
                  className={`h-8 w-auto max-w-[5.1rem] object-contain transition-all duration-400 ease-in-out sm:h-9 sm:max-w-[5.8rem] ${isHovered ? 'grayscale-0 opacity-100 scale-[1.08]' : 'grayscale opacity-70 scale-100'} ${shouldDim ? 'opacity-45' : ''}`}
                />
                <span className={`brand-logo-label ${isHovered ? 'text-white/85' : ''} ${shouldDim ? 'opacity-45' : ''}`}>
                  {item.name}
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export const Skills = () => {
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);
  const [activeCertId, setActiveCertId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'skills' | 'certs' | 'internship'>('skills');

  const activeCert = useMemo(() =>
    activeCertId ? sampleCertificates.find(c => c.id === activeCertId) : null
    , [activeCertId]);

  const allSkillsList = useMemo(() => {
    let all: any[] = [];
    skillCategories.forEach(cat => {
      all = [...all, ...cat.skills.map(s => ({ ...s, category: cat.id }))];
    });
    return all;
  }, []);

  const filteredSkills = useMemo(() => {
    if (activeCert) {
      const certTags = activeCert.tags.map(t => t.toLowerCase());
      return allSkillsList.filter(skill => {
        const skillName = skill.name.toLowerCase();
        const skillTags = (skill.tags || []).map((t: string) => t.toLowerCase());

        // Match if skill name is in cert tags or any skill tag is in cert tags
        return certTags.some(tag => skillName.includes(tag) || tag.includes(skillName)) ||
          skillTags.some((st: string) => certTags.some(ct => st.includes(ct) || ct.includes(st)));
      });
    }

    return allSkillsList;
  }, [activeCert, allSkillsList]);

  const filteredCerts = useMemo(() => {
    return sampleCertificates;
  }, []);

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold font-display mb-6">
            Technical <span className="text-gradient">Arsenal</span>
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto text-lg">
            A comprehensive overview of my technical expertise, professional certifications, and internship experience.
          </p>
        </motion.div>

        {/* View Switcher */}
        <div className="flex justify-center mb-12">
          <div className="flex flex-wrap justify-center gap-1 rounded-2xl border border-white/10 bg-white/5 p-1">
            <button
              onClick={() => setActiveTab('skills')}
              className={`flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-bold transition-all duration-300 md:px-8 ${activeTab === 'skills'
                ? 'bg-primary text-bg-dark shadow-[0_0_20px_rgba(0,245,255,0.3)]'
                : 'text-white/40 hover:bg-white/5 hover:text-white'
                }`}
            >
              <Cpu size={18} />
              Technical Skills
            </button>
            <button
              onClick={() => setActiveTab('certs')}
              className={`flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-bold transition-all duration-300 md:px-8 ${activeTab === 'certs'
                ? 'bg-primary text-bg-dark shadow-[0_0_20px_rgba(0,245,255,0.3)]'
                : 'text-white/40 hover:bg-white/5 hover:text-white'
                }`}
            >
              <Award size={18} />
              Certifications
            </button>
            <button
              onClick={() => setActiveTab('internship')}
              className={`flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-bold transition-all duration-300 md:px-8 ${activeTab === 'internship'
                ? 'bg-primary text-bg-dark shadow-[0_0_20px_rgba(0,245,255,0.3)]'
                : 'text-white/40 hover:bg-white/5 hover:text-white'
                }`}
            >
              <Briefcase size={18} />
              Internship
            </button>
          </div>
        </div>

        {activeTab === 'skills' && (
          <>
            <BrandLogosShowcase items={brandLogos} />
          </>
        )}

        {/* Certifications Section */}
        {activeTab === 'certs' && filteredCerts.length > 0 && (
          <div className="mt-8">
            <motion.div
              layout
              className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3"
            >
              <AnimatePresence mode="popLayout">
                {filteredCerts.map((cert, index) => (
                  <CertificateCard
                    key={cert.id}
                    cert={cert}
                    index={index}
                    onFilter={() => {
                      setActiveCertId(cert.id);
                      setActiveTab('skills');
                      document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    onShowDetails={(e) => {
                      e.stopPropagation();
                      setSelectedCert(cert);
                    }}
                  />
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        )}

        {activeTab === 'internship' && (
          <div className="mt-8">
            {sampleInternships.length > 0 ? (
              <motion.div
                layout
                className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
              >
                <AnimatePresence mode="popLayout">
                  {sampleInternships.map((internship, index) => (
                    <InternshipCard
                      key={internship.id}
                      internship={internship}
                      index={index}
                    />
                  ))}
                </AnimatePresence>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="mx-auto max-w-xl rounded-2xl border border-white/10 bg-white/[0.03] px-8 py-16 text-center"
              >
                <Briefcase className="mx-auto mb-4 text-primary/60" size={40} />
                <h3 className="mb-2 text-xl font-bold">Internship Experience</h3>
                <p className="text-sm leading-relaxed text-white/50">
                  Internship details will be added here soon.
                </p>
              </motion.div>
            )}
          </div>
        )}

        {(filteredSkills.length === 0 && filteredCerts.length === 0) && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <Sparkles className="mx-auto text-white/10 mb-4" size={48} />
            <p className="text-white/40">No results found matching your search.</p>
          </motion.div>
        )}
      </div>

      {/* Certificate Viewer Modal */}
      <AnimatePresence>
        {selectedCert && (
          <CertificateModal
            cert={selectedCert}
            onClose={() => setSelectedCert(null)}
            allSkills={allSkillsList}
          />
        )}
      </AnimatePresence>
    </section>
  );
};
