import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiAward, FiType } from 'react-icons/fi';

const achievements = [
  {
    emoji: <FiAward />,
    title: 'Zonal Chess Winner',
    description: 'Winner of the Zonal Chess Championship held in Erode, India (2026).',
    color: '#f59e0b',
    tag: 'Sports Winner',
  },
  {
    emoji: <FiType />,
    title: 'Hindi Pandit Certification',
    description: 'Successfully completed Hindi Pandit from Dakshin Bharat Hindi Prachar Sabha in 2021.',
    color: '#8b5cf6',
    tag: 'Language Proficiency',
  },
];

const Achievements = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <div style={{ padding: '100px 24px', background: 'rgba(15,23,42,0.5)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }} ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
        >
          <p style={{ textAlign: 'center', color: '#6366f1', fontFamily: "'Fira Code', monospace", fontSize: 14, marginBottom: 12 }}>
            {'// milestones & honors'}
          </p>
          <h2 className="section-heading">Honors & <span className="gradient-text">Achievements</span></h2>
          <p className="section-subheading">Recognitions and certifications from competitive events and language proficiency</p>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 24, padding: '0 20px'
        }}>
          {achievements.map((a, i) => (
            <motion.div
              key={a.title}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="glass"
              style={{
                borderRadius: 16, padding: 28, cursor: 'default',
                borderTop: `3px solid ${a.color}`, maxWidth: 500, margin: '0 auto'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16, marginBottom: 16 }}>
                <div style={{
                  width: 52, height: 52, borderRadius: 12, flexShrink: 0,
                  background: `${a.color}15`,
                  border: `1px solid ${a.color}30`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 24, color: a.color
                }}>
                  {a.emoji}
                </div>
                <div>
                  <span style={{
                    fontSize: 11, fontWeight: 600, color: a.color,
                    background: `${a.color}15`,
                    padding: '2px 10px', borderRadius: 100,
                    display: 'inline-block', marginBottom: 8
                  }}>
                    {a.tag}
                  </span>
                  <h3 style={{ fontSize: 16, fontWeight: 700, lineHeight: 1.3 }}>{a.title}</h3>
                </div>
              </div>
              <p style={{ color: '#94a3b8', fontSize: 13, lineHeight: 1.7 }}>{a.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Achievements;
