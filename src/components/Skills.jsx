import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  FaJava, FaPython, FaJs, FaDatabase, FaHtml5, FaCss3Alt,
  FaReact, FaNode, FaGitAlt, FaGithub
} from 'react-icons/fa';
import {
  SiExpress, SiMongodb, SiMysql, SiPostman
} from 'react-icons/si';
import { FiAward, FiCpu, FiLayout } from 'react-icons/fi';

const skillCategories = [
  {
    name: 'Programming Languages',
    skills: [
      { name: 'Java', icon: <FaJava />, level: 85, color: '#f89820' },
      { name: 'Python', icon: <FaPython />, level: 90, color: '#3776ab' },
      { name: 'SQL', icon: <FaDatabase />, level: 80, color: '#e38c00' },
    ]
  },
  {
    name: 'Web Development',
    skills: [
      { name: 'React.js', icon: <FaReact />, level: 88, color: '#61dafb' },
      { name: 'Node.js', icon: <FaNode />, level: 82, color: '#339933' },
      { name: 'Express.js', icon: <SiExpress />, level: 80, color: '#ffffff' },
      { name: 'HTML / CSS', icon: <FaHtml5 />, level: 95, color: '#e34f26' },
    ]
  },
  {
    name: 'Database',
    skills: [
      { name: 'MongoDB', icon: <SiMongodb />, level: 85, color: '#4db33d' },
      { name: 'MySQL', icon: <SiMysql />, level: 80, color: '#4479a1' },
    ]
  },
  {
    name: 'Tools',
    skills: [
      { name: 'Git', icon: <FaGitAlt />, level: 88, color: '#f05032' },
      { name: 'GitHub', icon: <FaGithub />, level: 90, color: '#ffffff' },
      { name: 'Postman', icon: <SiPostman />, level: 85, color: '#ff6c37' },
    ]
  },
];

const SkillBar = ({ skill, inView }) => (
  <div style={{ marginBottom: 16 }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, alignItems: 'center' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#e2e8f0', fontSize: 13, fontWeight: 500 }}>
        <span style={{ color: skill.color, fontSize: 14 }}>{skill.icon}</span>
        {skill.name}
      </div>
      <span style={{ color: '#6366f1', fontSize: 11, fontFamily: "'Fira Code', monospace" }}>{skill.level}%</span>
    </div>
    <div style={{ height: 4, background: 'rgba(255,255,255,0.06)', borderRadius: 100, overflow: 'hidden' }}>
      <motion.div
        initial={{ width: 0 }}
        animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
        transition={{ duration: 1, ease: 'easeOut' }}
        style={{ height: '100%', borderRadius: 100, background: `linear-gradient(90deg, #6366f1, ${skill.color})` }}
      />
    </div>
  </div>
);

const Skills = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <div style={{ padding: '100px 24px' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }} ref={ref}>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}>
          <p style={{ textAlign: 'center', color: '#6366f1', fontFamily: "'Fira Code', monospace", fontSize: 14, marginBottom: 12 }}>
            {'// technical proficiency'}
          </p>
          <h2 className="section-heading">Technical <span className="gradient-text">Skills</span></h2>
          <p className="section-subheading">Core competencies as listed in my professional profile</p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 24 }}>
          {skillCategories.map((category, ci) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: ci * 0.1 }}
              className="glass"
              style={{ borderRadius: 16, padding: 24 }}
            >
              <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 20, color: '#a5b4fc', textTransform: 'uppercase' }}>
                {category.name}
              </h3>
              {category.skills.map(skill => <SkillBar key={skill.name} skill={skill} inView={inView} />)}
            </motion.div>
          ))}
        </div>

        {/* Certs & Interests */}
        <div style={{ marginTop: 40, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24 }}>
          <motion.div className="glass" style={{ borderRadius: 16, padding: 24 }}>
            <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 16, color: '#a5b4fc', display: 'flex', alignItems: 'center', gap: 8 }}>
              <FiAward /> Certifications
            </h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
              {['Java SE-17 Developer', 'MongoDB Associate Developer'].map(c => (
                <li key={c} style={{ color: '#94a3b8', fontSize: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ color: '#6366f1' }}>✓</span> {c}
                </li>
              ))}
            </ul>
          </motion.div>
          <motion.div className="glass" style={{ borderRadius: 16, padding: 24 }}>
            <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 16, color: '#a5b4fc', display: 'flex', alignItems: 'center', gap: 8 }}>
              <FiCpu /> Area of Interest
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              {['Database Management System', 'Machine Learning'].map(i => (
                <span key={i} style={{ padding: '5px 14px', background: 'rgba(99,102,241,0.1)', borderRadius: 100, color: '#a5b4fc', fontSize: 12, fontWeight: 600 }}>
                  {i}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Skills;
