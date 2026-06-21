import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiMapPin, FiMail, FiPhone, FiCode, FiAward } from 'react-icons/fi';

const stats = [
  { value: 4, suffix: '+', label: 'Completed Projects' },
  { value: 12, suffix: '+', label: 'Technologies Used' },
  { value: 7.49, suffix: '', label: 'Academic CGPA' },
  { value: 2026, suffix: '', label: 'Chess Zonal Win' },
];

const useCountUp = (end, duration = 2000, active = false) => {
  const [count, setCount] = useState(0);
  const rafRef = useRef(null);

  useEffect(() => {
    if (!active) return;
    let startTime = null;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const current = progress * end;
      // Handle float display for CGPA
      setCount(end % 1 === 0 ? Math.floor(current) : parseFloat(current.toFixed(2)));
      if (progress < 1) rafRef.current = requestAnimationFrame(step);
      else setCount(end);
    };
    rafRef.current = requestAnimationFrame(step);
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, [active, end, duration]);

  return count;
};

const StatCard = ({ stat, index, inView }) => {
  const count = useCountUp(stat.value, 1800 + index * 200, inView);
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="glass"
      style={{ borderRadius: 16, padding: '28px 20px', textAlign: 'center', cursor: 'default' }}
    >
      <div style={{ fontSize: 36, fontWeight: 900, marginBottom: 6 }}>
        <span className="gradient-text">{count}{stat.suffix}</span>
      </div>
      <div style={{ color: '#94a3b8', fontSize: 13, fontWeight: 500 }}>{stat.label}</div>
    </motion.div>
  );
};

const About = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  const contactItems = [
    { id: 'loc', icon: <FiMapPin />, text: 'Tamil Nadu, India' },
    { id: 'mail', icon: <FiMail />, text: 'sivagurunathan1836@gmail.com' },
    { id: 'phone', icon: <FiPhone />, text: '+91 9790622422' },
    { id: 'edu', icon: <FiAward />, text: 'B.Tech AI & Data Science (KEC)' },
  ];

  return (
    <div style={{ padding: '100px 24px', background: 'rgba(15, 23, 42, 0.5)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }} ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p style={{ textAlign: 'center', color: '#6366f1', fontFamily: "'Fira Code', monospace", fontSize: 14, marginBottom: 12 }}>
            {'// identity & objective'}
          </p>
          <h2 className="section-heading">About <span className="gradient-text">Me</span></h2>
          <p className="section-subheading">Merging Data Science expertise with Full Stack Engineering</p>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 48, alignItems: 'center', marginBottom: 60
        }}>
          {/* Left Card */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            style={{ display: 'flex', justifyContent: 'center' }}
          >
            <div className="glass" style={{
              borderRadius: 24, padding: 32, textAlign: 'center',
              maxWidth: 320, width: '100%', position: 'relative'
            }}>
              <div style={{
                width: 120, height: 120, borderRadius: '50%',
                background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 48, fontWeight: 800, color: 'white',
                margin: '0 auto 20px',
                fontFamily: "'Fira Code', monospace",
                boxShadow: '0 10px 30px rgba(99,102,241,0.4)',
                border: '4px solid rgba(255,255,255,0.05)'
              }}>SC</div>
              <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 6 }}>Sivagurunathan C</h3>
              <p style={{ color: '#6366f1', fontSize: 13, fontFamily: "'Fira Code', monospace", marginBottom: 20 }}>
                AI &amp; Data Science Student
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12, textAlign: 'left' }}>
                {contactItems.map(item => (
                  <div key={item.id} style={{ display: 'flex', alignItems: 'center', gap: 10, color: '#94a3b8', fontSize: 13 }}>
                    <span style={{ color: '#6366f1', flexShrink: 0 }}>{item.icon}</span>
                    <span style={{ wordBreak: 'break-all' }}>{item.text}</span>
                  </div>
                ))}
              </div>
              <div style={{ margin: '20px 0', height: 1, background: 'rgba(255,255,255,0.06)' }} />
              <div style={{ display: 'flex', gap: 10 }}>
                <a href="#contact" className="btn-primary" style={{ flex: 1, fontSize: 12, padding: '10px' }}>Contact</a>
                <a href="/resume.pdf" download="Sivagurunathan_C_Resume.pdf" className="btn-outline" style={{ flex: 1, fontSize: 12, padding: '10px' }}>Resume</a>
              </div>
            </div>
          </motion.div>

          {/* Right Text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <h3 style={{ fontSize: 28, fontWeight: 700, marginBottom: 20 }}>
              Passionate AI &amp; <span className="gradient-text">Full Stack Developer</span>
            </h3>
            <p style={{ color: '#f8fafc', fontWeight: 500, fontSize: 16, lineHeight: 1.6, marginBottom: 20 }}>
              "Motivated AI and Data Science student seeking entry-level opportunities in Full Stack Development or Data Science, with a strong interest in building scalable applications and applying machine learning."
            </p>
            <p style={{ color: '#94a3b8', lineHeight: 1.8, marginBottom: 16, fontSize: 15 }}>
              I am a final year student at <strong>Kongu Engineering College</strong> (2023-2027) with a proven track record in building complex web ecosystems. My expertise spans the <strong>MERN</strong> and <strong>Django</strong> stacks, complemented by a deep understanding of <strong>Machine Learning</strong> and <strong>Neural Networks</strong>.
            </p>
            <p style={{ color: '#94a3b8', lineHeight: 1.8, marginBottom: 28, fontSize: 15 }}>
              From automating bakery operations to publishing research in IEEE conferences, I focus on delivering high-impact technological solutions. I am a certified <strong>Java SE-17</strong> and <strong>MongoDB Associate</strong> developer, always pushing the boundaries of what's possible with code.
            </p>

            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              {['Continuous Learner', 'Certified Developer', 'Research Author', 'Problem Solver'].map(tag => (
                <span key={tag} style={{
                  padding: '6px 14px', background: 'rgba(99,102,241,0.1)',
                  border: '1px solid rgba(99,102,241,0.3)', borderRadius: 8,
                  fontSize: 12, color: '#a5b4fc', fontWeight: 600
                }}>{tag}</span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.5 }}
          style={{
            display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 20
          }}
        >
          {stats.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} index={i} inView={inView} />
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default About;
