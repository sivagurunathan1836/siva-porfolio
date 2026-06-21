import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  FiMail, FiPhone, FiMapPin, FiSend,
  FiGithub, FiLinkedin, FiCheck, FiAlertCircle
} from 'react-icons/fi';
import { SiLeetcode } from 'react-icons/si';

const Contact = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState(null); // null | 'sending' | 'success' | 'error'

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    // To use Web3Forms, get your free access key at https://web3forms.com/
    // and replace 'YOUR_ACCESS_KEY_HERE' with it.
    const ACCESS_KEY = "YOUR_ACCESS_KEY_HERE"; 

    if (ACCESS_KEY === "YOUR_ACCESS_KEY_HERE") {
      // Fallback to mailto if no key is provided
      window.open(
        `mailto:sivagurunathan1836@gmail.com?subject=${encodeURIComponent(form.subject || 'Portfolio Contact')}&body=${encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)}`,
      );
      setStatus('success');
    } else {
      try {
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: ACCESS_KEY,
            name: form.name,
            email: form.email,
            subject: form.subject || "New Portfolio Message",
            message: form.message,
          }),
        });

        const result = await response.json();
        if (result.success) {
          setStatus('success');
        } else {
          setStatus('error');
        }
      } catch (error) {
        console.error("Submission error:", error);
        setStatus('error');
      }
    }

    setTimeout(() => { 
      if (status !== 'error') {
        setForm({ name: '', email: '', subject: '', message: '' }); 
      }
      setStatus(null); 
    }, 4000);
  };

  const contactInfo = [
    { icon: <FiMail />, label: 'Email', value: 'sivagurunathan1836@gmail.com', href: 'mailto:sivagurunathan1836@gmail.com' },
    { icon: <FiPhone />, label: 'Phone', value: '+91 9790622422', href: 'tel:+919790622422' },
    { icon: <FiMapPin />, label: 'Location', value: 'Tamil Nadu, India', href: null },
  ];

  const socials = [
    { icon: <FiGithub />, label: 'GitHub', href: 'https://github.com/sivagurunathan1836', color: '#ffffff' },
    { icon: <FiLinkedin />, label: 'LinkedIn', href: 'https://linkedin.com/in/sivagurunathan1836', color: '#0a66c2' },
    { icon: <SiLeetcode />, label: 'LeetCode', href: 'https://leetcode.com/u/sivagurunathan1836/', color: '#ffa116' },
  ];

  return (
    <div style={{ padding: '100px 24px', background: 'rgba(15,23,42,0.4)' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }} ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
        >
          <p style={{ textAlign: 'center', color: '#6366f1', fontFamily: "'Fira Code', monospace", fontSize: 14, marginBottom: 12 }}>
            {'// let\'s work together'}
          </p>
          <h2 className="section-heading">Get In <span className="gradient-text">Touch</span></h2>
          <p className="section-subheading">Have a project in mind or want to collaborate? I'd love to hear from you!</p>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 40
        }}>
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
          >
            <h3 style={{ fontSize: 24, fontWeight: 700, marginBottom: 8 }}>Let's Connect</h3>
            <p style={{ color: '#94a3b8', fontSize: 14, lineHeight: 1.8, marginBottom: 32 }}>
              I'm currently open to new opportunities and interesting projects. 
              Whether you have a question, a proposal, or just want to say hi — my inbox is always open!
            </p>

            {/* Contact items */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 32 }}>
              {contactInfo.map(item => (
                <motion.div
                  key={item.label}
                  whileHover={{ x: 6 }}
                  style={{ display: 'flex', alignItems: 'center', gap: 16 }}
                >
                  <div style={{
                    width: 44, height: 44, borderRadius: 10,
                    background: 'rgba(99,102,241,0.1)',
                    border: '1px solid rgba(99,102,241,0.2)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: '#6366f1', fontSize: 18, flexShrink: 0
                  }}>
                    {item.icon}
                  </div>
                  <div>
                    <p style={{ color: '#475569', fontSize: 12, marginBottom: 2 }}>{item.label}</p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      {item.href ? (
                        <a href={item.href} style={{ color: '#e2e8f0', fontSize: 14, textDecoration: 'none', fontWeight: 500 }}>
                          {item.value}
                        </a>
                      ) : (
                        <p style={{ color: '#e2e8f0', fontSize: 14, fontWeight: 500 }}>{item.value}</p>
                      )}
                      {item.label === 'Email' && (
                        <button 
                          onClick={() => {
                            navigator.clipboard.writeText(item.value);
                            alert('Email copied to clipboard!');
                          }}
                          style={{ background: 'none', border: 'none', color: '#6366f1', cursor: 'pointer', display: 'flex', padding: 4 }}
                          title="Copy Email"
                        >
                          <FiCheck size={14} />
                        </button>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Social links */}
            <p style={{ color: '#475569', fontSize: 12, fontFamily: "'Fira Code', monospace", marginBottom: 16 }}>
              {'// social profiles'}
            </p>
            <div style={{ display: 'flex', gap: 12 }}>
              {socials.map(s => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -3 }}
                  style={{
                    width: 48, height: 48,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    borderRadius: 12,
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    color: s.color, fontSize: 20,
                    textDecoration: 'none',
                    transition: 'all 0.3s'
                  }}
                  title={s.label}
                >
                  {s.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="glass"
            style={{ borderRadius: 20, padding: 32 }}
          >
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <div>
                  <label style={{ color: '#64748b', fontSize: 12, display: 'block', marginBottom: 6 }}>Name *</label>
                  <input
                    type="text" name="name" required
                    value={form.name} onChange={handleChange}
                    placeholder="Your Name"
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label style={{ color: '#64748b', fontSize: 12, display: 'block', marginBottom: 6 }}>Email *</label>
                  <input
                    type="email" name="email" required
                    value={form.email} onChange={handleChange}
                    placeholder="your@email.com"
                    style={inputStyle}
                  />
                </div>
              </div>

              <div>
                <label style={{ color: '#64748b', fontSize: 12, display: 'block', marginBottom: 6 }}>Subject</label>
                <input
                  type="text" name="subject"
                  value={form.subject} onChange={handleChange}
                  placeholder="Project Collaboration / Job Opportunity"
                  style={inputStyle}
                />
              </div>

              <div>
                <label style={{ color: '#64748b', fontSize: 12, display: 'block', marginBottom: 6 }}>Message *</label>
                <textarea
                  name="message" required rows={5}
                  value={form.message} onChange={handleChange}
                  placeholder="Tell me about your project or opportunity..."
                  style={{ ...inputStyle, resize: 'vertical', minHeight: 120 }}
                />
              </div>

              <button
                type="submit"
                disabled={status === 'sending' || status === 'success'}
                className="btn-primary"
                style={{ justifyContent: 'center', opacity: status === 'sending' ? 0.7 : 1 }}
              >
                {status === 'sending' ? (
                  <>Sending...</>
                ) : status === 'success' ? (
                  <><FiCheck /> Message Sent!</>
                ) : (
                  <><FiSend /> Send Message</>
                )}
              </button>

              {status === 'success' && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  style={{ color: '#86efac', fontSize: 13, textAlign: 'center' }}
                >
                  ✅ Thanks! Your message has been sent.
                </motion.p>
              )}

              {status === 'error' && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  style={{ color: '#f87171', fontSize: 13, textAlign: 'center' }}
                >
                  ❌ Error: Failed to send. Please check your Access Key.
                </motion.p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

const inputStyle = {
  width: '100%', padding: '12px 16px',
  background: 'rgba(255,255,255,0.04)',
  border: '1px solid rgba(255,255,255,0.08)',
  borderRadius: 10,
  color: '#e2e8f0', fontSize: 14,
  outline: 'none',
  transition: 'border-color 0.3s',
  fontFamily: 'Inter, sans-serif',
  boxSizing: 'border-box',
};

export default Contact;
