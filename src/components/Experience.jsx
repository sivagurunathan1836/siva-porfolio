import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiBriefcase, FiCode, FiCpu, FiCalendar, FiMapPin, FiFileText } from 'react-icons/fi';

const experiences = [
  {
    icon: <FiBriefcase size={20} />,
    title: 'Intern – Python Programming',
    company: 'Infotech',
    companySub: 'Bhavani, India',
    duration: 'Jul 2023',
    color: '#6366f1',
    description: 'Student Training Support Intern: Assisted students in understanding core programming concepts and problem-solving approaches.',
    skills: ['Python', 'Problem Solving', 'Training Support'],
  },
  {
    icon: <FiCode size={20} />,
    title: 'Full Stack Development using Django',
    company: 'Self-Driven Project Experience',
    companySub: 'Blood Bank Management System',
    duration: 'Aug 2024 – Jan 2025',
    color: '#8b5cf6',
    description: 'Developed a full-stack web application using Django, Python, HTML, CSS, JavaScript, and SQL with authentication, CRUD operations, and RESTful APIs. Designed and integrated a responsive frontend with seamless database interaction.',
    skills: ['Django', 'Python', 'SQL', 'RESTful APIs', 'CRUD'],
  },
  {
    icon: <FiFileText size={20} />,
    title: 'IEEE Publication',
    company: 'Epileptic Seizure Prediction using Deep Learning',
    companySub: 'IEEE Conference at PSG iTech',
    duration: 'Publication',
    color: '#ec4899',
    description: 'Developed and published research on EEG-based seizure prediction using deep neural networks.',
    skills: ['Deep Learning', 'EEG Processing', 'Neural Networks'],
  },
];

const Experience = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <div style={{ padding: '100px 24px' }}>
      <div style={{ maxWidth: 900, margin: '0 auto' }} ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
        >
          <p style={{ textAlign: 'center', color: '#6366f1', fontFamily: "'Fira Code', monospace", fontSize: 14, marginBottom: 12 }}>
            {'// my track record'}
          </p>
          <h2 className="section-heading"><span className="gradient-text">Experience</span> & Publication</h2>
          <p className="section-subheading">Professional internships, self-driven engineering projects, and research work</p>
        </motion.div>

        <div style={{ position: 'relative', paddingLeft: 40 }}>
          <div style={{
            position: 'absolute', left: 16, top: 8, bottom: 0,
            width: 2, background: 'linear-gradient(180deg, #6366f1, #8b5cf6, #ec4899, transparent)',
          }} />

          {experiences.map((exp, i) => (
            <motion.div
              key={exp.title + i}
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              style={{ position: 'relative', marginBottom: 40 }}
            >
              <div style={{
                position: 'absolute', left: -32, top: 26,
                width: 16, height: 16, borderRadius: '50%',
                background: exp.color,
                boxShadow: `0 0 16px ${exp.color}60`,
                border: '3px solid var(--color-bg)'
              }} />

              <div className="glass glass-hover" style={{ borderRadius: 16, padding: '24px 28px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, marginBottom: 16 }}>
                  <div style={{ display: 'flex', gap: 16 }}>
                    <div style={{
                      width: 44, height: 44, borderRadius: 10, flexShrink: 0,
                      background: `${exp.color}15`, border: `1px solid ${exp.color}30`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center', color: exp.color
                    }}>
                      {exp.icon}
                    </div>
                    <div>
                      <h3 style={{ fontSize: 18, fontWeight: 700 }}>{exp.title}</h3>
                      <p style={{ color: exp.color, fontSize: 14, fontWeight: 600 }}>{exp.company}</p>
                      <p style={{ color: '#64748b', fontSize: 12 }}>{exp.companySub}</p>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span style={{
                      padding: '4px 12px', background: 'rgba(255,255,255,0.04)', borderRadius: 100,
                      fontSize: 11, color: '#94a3b8', fontFamily: "'Fira Code', monospace"
                    }}>
                      {exp.duration}
                    </span>
                  </div>
                </div>

                <p style={{ color: '#94a3b8', fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
                  {exp.description}
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {exp.skills.map(skill => (
                    <span key={skill} style={{
                      padding: '3px 10px', background: 'rgba(99,102,241,0.06)',
                      border: '1px solid rgba(99,102,241,0.15)',
                      borderRadius: 6, fontSize: 11, color: '#a5b4fc'
                    }}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Experience;
