import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail, FiArrowUp, FiHeart } from 'react-icons/fi';
import { SiLeetcode } from 'react-icons/si';

const Footer = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  const year = new Date().getFullYear();

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Education', href: '#education' },
    { label: 'Contact', href: '#contact' },
  ];

  const socials = [
    { icon: <FiGithub />, href: 'https://github.com/sivagurunathan1836', label: 'GitHub' },
    { icon: <FiLinkedin />, href: 'https://linkedin.com/in/sivagurunathan1836', label: 'LinkedIn' },
    { icon: <SiLeetcode />, href: 'https://leetcode.com/u/sivagurunathan1836/', label: 'LeetCode' },
    { icon: <FiMail />, href: 'mailto:sivagurunathan1836@gmail.com', label: 'Email' },
  ];

  return (
    <footer style={{
      borderTop: '1px solid rgba(255,255,255,0.05)',
      padding: '48px 24px 24px',
      background: 'rgba(2, 6, 23, 0.9)',
      position: 'relative'
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        {/* Top */}
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start',
          flexWrap: 'wrap', gap: 40, marginBottom: 48
        }}>
          {/* Brand */}
          <div style={{ maxWidth: 300 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <div style={{
                width: 36, height: 36,
                background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                borderRadius: 8,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 18, fontWeight: 800, color: 'white',
                fontFamily: "'Fira Code', monospace"
              }}>S</div>
              <span style={{ fontWeight: 700, fontSize: 18, color: 'white' }}>
                Sivagurunathan<span style={{ color: '#6366f1' }}>.</span>
              </span>
            </div>
            <p style={{ color: '#64748b', fontSize: 14, lineHeight: 1.7 }}>
              AI & Data Science Student | Full Stack Developer | MERN Stack Developer. 
              Building the future, one line of code at a time.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ color: '#94a3b8', fontSize: 13, fontWeight: 600, marginBottom: 16, fontFamily: "'Fira Code', monospace" }}>
              {'// quick links'}
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
              {navLinks.map(link => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    style={{
                      color: '#64748b', fontSize: 14, textDecoration: 'none',
                      transition: 'color 0.3s', cursor: 'pointer'
                    }}
                    onMouseEnter={e => e.target.style.color = '#a5b4fc'}
                    onMouseLeave={e => e.target.style.color = '#64748b'}
                  >
                    → {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ color: '#94a3b8', fontSize: 13, fontWeight: 600, marginBottom: 16, fontFamily: "'Fira Code', monospace" }}>
              {'// get in touch'}
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <a href="mailto:sivagurunathan1836@gmail.com" style={{ color: '#64748b', fontSize: 14, textDecoration: 'none' }}
                onMouseEnter={e => e.target.style.color = '#a5b4fc'}
                onMouseLeave={e => e.target.style.color = '#64748b'}>
                📧 sivagurunathan1836@gmail.com
              </a>
              <a href="tel:+919790622422" style={{ color: '#64748b', fontSize: 14, textDecoration: 'none' }}
                onMouseEnter={e => e.target.style.color = '#a5b4fc'}
                onMouseLeave={e => e.target.style.color = '#64748b'}>
                📞 +91 9790622422
              </a>
              <span style={{ color: '#64748b', fontSize: 14 }}>📍 Tamil Nadu, India</span>
            </div>
            {/* Socials */}
            <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
              {socials.map(s => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -3, scale: 1.1 }}
                  style={{
                    width: 36, height: 36,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    borderRadius: 8,
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    color: '#94a3b8', fontSize: 16,
                    textDecoration: 'none', transition: 'all 0.3s'
                  }}
                  title={s.label}
                >
                  {s.icon}
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div style={{ height: 1, background: 'rgba(255,255,255,0.05)', marginBottom: 20 }} />

        {/* Bottom */}
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          flexWrap: 'wrap', gap: 12
        }}>
          <p style={{ color: '#475569', fontSize: 13, display: 'flex', alignItems: 'center', gap: 6 }}>
            © {year} Sivagurunathan C. Made with <FiHeart style={{ color: '#ec4899', fill: '#ec4899' }} /> in Tamil Nadu, India.
          </p>

          {/* Back to top */}
          <motion.button
            onClick={scrollToTop}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            style={{
              display: 'flex', alignItems: 'center', gap: 6,
              padding: '8px 16px',
              background: 'rgba(99,102,241,0.1)',
              border: '1px solid rgba(99,102,241,0.3)',
              borderRadius: 8, color: '#a5b4fc',
              cursor: 'pointer', fontSize: 13, fontWeight: 500
            }}
          >
            <FiArrowUp /> Back to Top
          </motion.button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
