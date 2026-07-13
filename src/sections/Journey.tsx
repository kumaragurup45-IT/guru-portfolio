import React, { type CSSProperties } from 'react';
import { motion } from 'framer-motion';
import { School, BookOpen, Code, Briefcase, Rocket, Star } from 'lucide-react';
import ssclImage from '../photos/journey photo/ssslc.png';
import hscImage from '../photos/journey photo/hsc.png';
import btechImage from '../photos/journey photo/b tech.png';
import internImage from '../photos/journey photo/full statc.png';
import projectImage from '../photos/journey photo/project.png';
import futureImage from '../photos/journey photo/ai engineering.png';

const journeyData = [
  {
    year: '2021 - 2022',
    title: 'School Foundation (SSLC)',
    institution: 'Government Higher Secondary School',
    description: 'Built my academic base through school with strong interest in mathematics, science, discipline, and problem solving.',
    icon: <BookOpen className="text-primary" size={24} />,
    tags: ['Mathematics', 'Science', 'Basics'],
    image: ssclImage
  },
  {
    year: '2023 - 2024',
    title: 'Higher Secondary Education (HSC)',
    institution: 'Government Higher Secondary School',
    description: 'Completed higher secondary studies with Biology and Mathematics while growing my interest in programming and logic.',
    icon: <School className="text-primary" size={24} />,
    tags: ['Biology', 'Physics', 'Mathematics'],
    image: hscImage
  },
  {
    year: '2024 - Present',
    title: 'College: B.Tech Information Technology',
    institution: 'Mahendra Engineering College',
    description: 'Started my college journey in Information Technology, learning programming, data structures, web development, and AI concepts.',
    icon: <Rocket className="text-primary" size={24} />,
    tags: ['C', 'C++', 'Data Structures'],
    image: btechImage
  },
  {
    year: '2025 - 2026',
    title: 'Full Stack Learning Path',
    institution: 'Self Study / Practice',
    description: 'Focused on building responsive web applications, improving UI quality, and connecting frontend ideas with backend logic.',
    icon: <Briefcase className="text-primary" size={24} />,
    tags: ['React', 'Node.js', 'MERN stack'],
    image: internImage
  },
  {
    year: 'Present',
    title: 'AI Projects & Team Work',
    institution: 'Self-Initiated / Team Projects',
    description: 'Building project ideas such as smart agricultural monitoring using AI-focused approaches without depending on IoT hardware.',
    icon: <Code className="text-primary" size={24} />,
    tags: ['Deep Learning', 'Machine Learning', 'AI'],
    image: projectImage
  },
  {
    year: 'Future Goal',
    title: 'Future: AI Engineer',
    institution: 'Ongoing Learning',
    description: 'My next goal is to become a strong AI Engineer by mastering Generative AI, MLOps, and scalable full-stack systems.',
    icon: <Star className="text-primary" size={24} />,
    tags: ['GenAI', 'MLOps', 'Full Stack'],
    image: futureImage
  }
];

export const Journey = () => {
  const glowColors = [
    '0, 255, 200',
    '91, 108, 255',
    '25, 194, 255',
    '168, 85, 247',
    '16, 185, 129',
    '255, 255, 255'
  ];

  return (
    <section id="journey" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">
            My <span className="text-gradient">Journey</span>
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full mb-6" />
          <p className="text-white/60 max-w-2xl mx-auto">
            From school foundation to college growth, project practice, and my future goal of becoming an AI Engineer.
          </p>
        </motion.div>

        <div className="relative journey-carousel-shell">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="relative overflow-hidden py-4"
          >
            <div className="journey-carousel" aria-label="Journey timeline carousel">
              <label className="journey-carousel-control left" title="Spin left">
                <input type="radio" name="journey-carousel-control" aria-label="Rotate journey left" />
              </label>
              <label className="journey-carousel-control right" title="Spin right">
                <input type="radio" name="journey-carousel-control" aria-label="Rotate journey right" defaultChecked />
              </label>

              <div className="journey-carousel-rotation">
                <ul className="journey-carousel-track" style={{ '--_num-elements': journeyData.length } as CSSProperties}>
                  {journeyData.map((item, index) => (
                    <li
                      key={item.title}
                      className="journey-carousel-item"
                      style={{
                        '--_index': index + 1,
                        '--_image-url': `url("${item.image}")`,
                        '--_glow': glowColors[index % glowColors.length]
                      } as CSSProperties}
                    >
                      <article className="journey-carousel-card" aria-label={item.title}>
                        <img
                          src={item.image}
                          alt={item.title}
                          loading="lazy"
                          decoding="async"
                          className="journey-carousel-image"
                        />
                        <div className="journey-carousel-content">
                          <div className="journey-carousel-icon">{item.icon}</div>
                          <span>{item.year}</span>
                          <h3>{item.title}</h3>
                          <p className="journey-carousel-institution">{item.institution}</p>
                          <p className="journey-carousel-description">{item.description}</p>
                          <div className="journey-carousel-tags">
                            {item.tags.map(tag => (
                              <em key={`${item.title}-${tag}`}>{tag}</em>
                            ))}
                          </div>
                        </div>
                      </article>
                    </li>
                  ))}
                  <li className="journey-carousel-ground" aria-hidden="true" />
                </ul>
              </div>
            </div>
          </motion.div>

          <div className="mt-6 flex items-center justify-center gap-3 text-center text-xs uppercase tracking-[0.32em] text-white/35">
            <span className="h-px w-10 bg-white/15" />
            School to college to future
            <span className="h-px w-10 bg-white/15" />
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 glass rounded-full text-sm font-medium text-white/60">
            <Star className="text-primary" size={18} />
            Continuously learning and evolving...
          </div>
        </motion.div>
      </div>
    </section>
  );
};
