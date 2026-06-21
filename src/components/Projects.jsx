import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiGithub, FiChevronDown, FiChevronUp, FiCalendar } from 'react-icons/fi';
import { SiMongodb, SiExpress, SiReact, SiFastapi } from 'react-icons/si';
import { FaNode, FaRobot, FaBrain } from 'react-icons/fa';

const projects = [
  {
    id: 1,
    title: 'AI-Powered Online Bakery System',
    type: '(Consultancy Project)',
    year: '2026',
    description: 'This Full Stack Web Application automates orders, inventory, billing, and customer management while using AI-based sales prediction to forecast demand, reduce wastage, and improve business efficiency.',
    tech: ['React.js', 'Express.js', 'Node.js', 'MongoDB'],
    techIcons: [<SiReact />, <SiExpress />, <FaNode />, <SiMongodb />],
    github: 'https://github.com/sivagurunathan1836',
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    badge: 'Consultancy',
  },
  {
    id: 2,
    title: 'AI-Powered Resort Booking System',
    type: '(MERN Stack)',
    year: '2026',
    description: 'Built a full-stack booking platform with real-time reservations and admin management using RESTful APIs and MongoDB. Integrated a demand forecasting module to optimize pricing based on booking trends.',
    tech: ['React', 'Node.js', 'Express.js', 'MongoDB', 'FastAPI', 'LLM', 'Machine Learning'],
    techIcons: [<SiReact />, <FaNode />, <SiExpress />, <SiMongodb />, <SiFastapi />, <FaRobot />, <FaBrain />],
    github: 'https://github.com/sivagurunathan1836',
    gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    badge: 'MERN Stack',
  },
];

const ProjectCard = ({ project, index, inView }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.15 }}
      className="project-card glass"
    >
      <div style={{ height: 4, background: project.gradient, borderRadius: '16px 16px 0 0' }} />
      <div style={{ padding: 28 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
          <span style={{
            padding: '3px 10px', background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.3)',
            borderRadius: 100, fontSize: 10, fontWeight: 700, color: '#a5b4fc', textTransform: 'uppercase'
          }}>
            {project.badge}
          </span>
          <span style={{ color: '#64748b', fontSize: 11, display: 'flex', alignItems: 'center', gap: 4 }}>
            <FiCalendar size={12} /> {project.year}
          </span>
        </div>

        <h3 style={{ fontSize: 18, fontWeight: 800, marginBottom: 4 }}>{project.title}</h3>
        <p style={{ color: '#6366f1', fontSize: 12, fontFamily: "'Fira Code', monospace", marginBottom: 12 }}>{project.type}</p>
        <p style={{ color: '#94a3b8', fontSize: 14, lineHeight: 1.6, marginBottom: 20 }}>{project.description}</p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 24 }}>
          {project.tech.map((t, i) => (
            <span key={t} style={{
              display: 'flex', alignItems: 'center', gap: 5, padding: '4px 10px',
              background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: 6, fontSize: 11, color: '#cbd5e1', fontFamily: "'Fira Code', monospace"
            }}>
              <span style={{ fontSize: 14 }}>{project.techIcons[i]}</span> {t}
            </span>
          ))}
        </div>

        <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn-outline" style={{ justifyContent: 'center', width: '100%' }}>
          <FiGithub /> View on GitHub
        </a>
      </div>
    </motion.div>
  );
};

const Projects = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <div style={{ padding: '100px 24px', background: 'rgba(15, 23, 42, 0.4)' }}>
      <div style={{ maxWidth: 1000, margin: '0 auto' }} ref={ref}>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}>
          <p style={{ textAlign: 'center', color: '#6366f1', fontFamily: "'Fira Code', monospace", fontSize: 14, marginBottom: 12 }}>
            {'// my technical work'}
          </p>
          <h2 className="section-heading">Featured <span className="gradient-text">Projects</span></h2>
          <p className="section-subheading">Full stack and AI-driven solutions built during my consultancy and academic projects</p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: 30 }}>
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} inView={inView} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;
