import React from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { FiMail, FiGithub, FiLinkedin, FiArrowDown } from 'react-icons/fi';
import { SiLeetcode } from 'react-icons/si';

const Hero = () => {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', padding: '100px 24px 60px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', width: '100%' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 60, alignItems: 'center' }}>
          <motion.div initial={{ opacity: 0, x: -60 }} animate={{ opacity: 1, x: 0 }}>
            <motion.div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 16px', background: 'rgba(99, 102, 241, 0.1)', border: '1px solid rgba(99, 102, 241, 0.3)', borderRadius: 100, marginBottom: 24, fontSize: 13, color: '#a5b4fc', fontFamily: "'Fira Code', monospace" }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#6ee7b7', display: 'inline-block' }} /> Available for opportunities
            </motion.div>
            <h1 style={{ fontSize: 'clamp(2.4rem, 6vw, 4rem)', fontWeight: 900, marginBottom: 16 }}>Hi, I'm <span className="gradient-text">Sivagurunathan C</span></h1>
            <div style={{ fontSize: 'clamp(1.1rem, 2.5vw, 1.4rem)', fontWeight: 600, marginBottom: 24, minHeight: 60, color: '#cbd5e1' }}>
              <TypeAnimation
                sequence={[
                  'AI & Data Science Student', 2000,
                  'Full Stack Developer', 2000,
                  'MERN Stack Developer', 2000,
                  'ML Enthusiast', 2000,
                ]}
                wrapper="span" speed={50} repeat={Infinity}
              />
            </div>
            <p style={{ color: '#94a3b8', fontSize: 16, lineHeight: 1.8, marginBottom: 36, maxWidth: 520 }}>
              Motivated AI and Data Science student seeking opportunities in <span style={{ color: '#a5b4fc' }}>Full Stack Development</span> or <span style={{ color: '#67e8f9' }}>Data Science</span>.
            </p>
            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginBottom: 40 }}>
              <a href="mailto:sivagurunathan1836@gmail.com" className="btn-primary"><FiMail /> Contact Me</a>
              <button onClick={() => scrollTo('projects')} className="btn-outline"><FiArrowDown /> View Projects</button>
            </div>
            <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
              {[
                { icon: <FiGithub />, href: 'https://github.com/sivagurunathan1836', label: 'GitHub' },
                { icon: <FiLinkedin />, href: 'https://linkedin.com/in/sivagurunathan1836', label: 'LinkedIn' },
                { icon: <SiLeetcode />, href: 'https://leetcode.com/u/sivagurunathan1836/', label: 'LeetCode' },
              ].map(s => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" style={{ width: 42, height: 42, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 10, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', color: '#94a3b8', fontSize: 18 }}>{s.icon}</a>
              ))}
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} style={{ display: 'flex', justifyContent: 'center' }}>
            <div className="floating glass" style={{ width: 300, height: 300, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
              <div style={{ fontFamily: "'Fira Code', monospace", fontSize: 13, color: '#a5b4fc', textAlign: 'left', padding: 20 }}>
                <div><span style={{ color: '#f472b6' }}>const</span> <span style={{ color: '#67e8f9' }}>dev</span> = {'{'}</div>
                <div style={{ paddingLeft: 16 }}>name: <span style={{ color: '#fde68a' }}>"Sivagurunathan C"</span>,</div>
                <div style={{ paddingLeft: 16 }}>role: <span style={{ color: '#fde68a' }}>"AI & Data Science"</span>,</div>
                <div style={{ paddingLeft: 16 }}>passion: <span style={{ color: '#fde68a' }}>"Building"</span></div>
                <div>{'}'};</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
