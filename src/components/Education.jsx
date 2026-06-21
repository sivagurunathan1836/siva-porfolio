import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiBook, FiCalendar, FiMapPin, FiAward } from 'react-icons/fi';

const Education = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <div style={{ padding: '100px 24px' }}>
      <div style={{ maxWidth: 900, margin: '0 auto' }} ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
        >
          <p style={{ textAlign: 'center', color: '#6366f1', fontFamily: "'Fira Code', monospace", fontSize: 14, marginBottom: 12 }}>
            {'// my academic journey'}
          </p>
          <h2 className="section-heading"><span className="gradient-text">Education</span></h2>
          <p className="section-subheading">Academic foundation that drives my passion for technology and innovation</p>
        </motion.div>

        {/* Timeline */}
        <div style={{ position: 'relative' }}>
          {/* Vertical line */}
          <div style={{
            position: 'absolute', left: '50%', top: 0, bottom: 0,
            width: 2, background: 'linear-gradient(180deg, #6366f1, #8b5cf6, #06b6d4, transparent)',
            transform: 'translateX(-50%)'
          }} />

          {/* --- B.Tech Card (right side) --- */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            style={{ position: 'relative', paddingLeft: '52%', paddingBottom: 36 }}
          >
            {/* Dot */}
            <div style={{
              position: 'absolute', left: '50%', top: 32,
              width: 16, height: 16, borderRadius: '50%',
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              transform: 'translateX(-50%)',
              boxShadow: '0 0 20px rgba(99,102,241,0.5)', zIndex: 1
            }} />

            <div className="glass glass-hover" style={{ borderRadius: 20, padding: 28, marginLeft: 28 }}>
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: 6,
                padding: '4px 14px',
                background: 'rgba(99,102,241,0.15)',
                border: '1px solid rgba(99,102,241,0.3)',
                borderRadius: 100, marginBottom: 18,
                fontSize: 12, color: '#a5b4fc', fontWeight: 600
              }}>
                <FiBook size={12} /> Currently Pursuing
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16, marginBottom: 16, flexWrap: 'wrap' }}>
                <div style={{
                  width: 56, height: 56, borderRadius: 14, flexShrink: 0,
                  background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26
                }}>🎓</div>
                <div style={{ flex: 1 }}>
                  <h3 style={{ fontSize: 20, fontWeight: 800, marginBottom: 4 }}>Bachelor of Technology</h3>
                  <p className="gradient-text" style={{ fontSize: 15, fontWeight: 600, marginBottom: 10 }}>
                    Artificial Intelligence and Data Science
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14 }}>
                    {[
                      { icon: <FiMapPin />, text: 'Kongu Engineering College, Erode' },
                      { icon: <FiCalendar />, text: '2023 – 2027' },
                      { icon: <FiAward />, text: 'CGPA: 7.49' },
                    ].map(item => (
                      <div key={item.text} style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#94a3b8', fontSize: 13 }}>
                        <span style={{ color: '#6366f1' }}>{item.icon}</span>
                        {item.text}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div style={{
                padding: '14px 18px',
                background: 'rgba(99,102,241,0.06)',
                borderRadius: 10, border: '1px solid rgba(99,102,241,0.15)'
              }}>
                <p style={{ color: '#64748b', fontSize: 12, fontFamily: "'Fira Code', monospace", marginBottom: 10 }}>
                  {'// relevant coursework'}
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {[
                    'Data Structures & Algorithms', 'Machine Learning', 'Deep Learning',
                    'Computer Vision', 'Database Management', 'Web Technologies',
                    'Software Engineering', 'Data Analytics'
                  ].map(course => (
                    <span key={course} style={{
                      padding: '4px 12px', background: 'rgba(99,102,241,0.1)',
                      borderRadius: 6, fontSize: 12, color: '#94a3b8'
                    }}>{course}</span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* --- Higher Secondary Card (left side) --- */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4 }}
            style={{ position: 'relative', paddingRight: '52%', paddingBottom: 36 }}
          >
            <div style={{
              position: 'absolute', left: '50%', top: 28,
              width: 14, height: 14, borderRadius: '50%',
              background: '#8b5cf6', transform: 'translateX(-50%)',
              boxShadow: '0 0 14px rgba(139,92,246,0.5)', zIndex: 1
            }} />
            <div className="glass glass-hover" style={{ borderRadius: 18, padding: 26, marginRight: 28 }}>
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: 6,
                padding: '3px 12px',
                background: 'rgba(139,92,246,0.12)',
                border: '1px solid rgba(139,92,246,0.3)',
                borderRadius: 100, marginBottom: 16,
                fontSize: 11, color: '#c4b5fd', fontWeight: 600
              }}>
                <FiAward size={11} /> Completed 2023
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14, flexWrap: 'wrap' }}>
                <div style={{
                  width: 50, height: 50, borderRadius: 12, flexShrink: 0,
                  background: 'linear-gradient(135deg, #8b5cf6, #06b6d4)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22
                }}>🏫</div>
                <div style={{ flex: 1 }}>
                  <h4 style={{ fontSize: 17, fontWeight: 700, marginBottom: 4 }}>
                    Higher Secondary Education (12th)
                  </h4>
                  <p style={{ color: '#8b5cf6', fontSize: 13, fontWeight: 600, marginBottom: 8 }}>
                    Cheran Matric Higher Secondary School
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                    {[
                      { icon: <FiMapPin />, text: 'Karur, India' },
                      { icon: <FiAward />, text: 'Percentage: 89%' },
                      { icon: <FiCalendar />, text: 'Year of Completion: 2023' },
                    ].map(item => (
                      <div key={item.text} style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#94a3b8', fontSize: 13 }}>
                        <span style={{ color: '#8b5cf6' }}>{item.icon}</span>
                        {item.text}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* --- Certifications Card (right side) --- */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.6 }}
            style={{ position: 'relative', paddingLeft: '52%', paddingBottom: 0 }}
          >
            <div style={{
              position: 'absolute', left: '50%', top: 24,
              width: 12, height: 12, borderRadius: '50%',
              background: '#06b6d4', transform: 'translateX(-50%)',
              boxShadow: '0 0 12px rgba(6,182,212,0.5)', zIndex: 1
            }} />
            <div className="glass" style={{ borderRadius: 16, padding: 22, marginLeft: 28 }}>
              <p style={{ color: '#06b6d4', fontSize: 12, fontFamily: "'Fira Code', monospace", marginBottom: 12 }}>
                🏅 Certifications
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                {[
                  { name: 'Java SE-17 Developer', color: '#f89820' },
                  { name: 'MongoDB Associate Developer', color: '#4db33d' },
                ].map(cert => (
                  <span key={cert.name} style={{
                    padding: '6px 14px',
                    background: `${cert.color}15`,
                    border: `1px solid ${cert.color}40`,
                    borderRadius: 100, fontSize: 13, color: cert.color, fontWeight: 600
                  }}>
                    ✓ {cert.name}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Education;
