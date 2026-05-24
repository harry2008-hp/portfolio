import React from 'react';
import { Mail, ArrowUp } from 'lucide-react';
import { Github, Linkedin, Twitter } from './Icons';

const Footer = ({ setActiveSection }) => {
  const currentYear = new Date().getFullYear();

  const handleBackToTop = () => {
    setActiveSection('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer style={{
      borderTop: '1px solid hsl(var(--border-color))',
      padding: '48px 0',
      backgroundColor: 'hsl(var(--bg-secondary))',
      transition: 'background-color 0.4s ease'
    }}>
      <div className="container" style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '24px'
      }}>
        {/* Social Links */}
        <div style={{
          display: 'flex',
          gap: '24px',
          alignItems: 'center'
        }}>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" style={{ color: 'hsl(var(--text-secondary))' }} aria-label="GitHub">
            <Github size={20} className="social-icon" />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" style={{ color: 'hsl(var(--text-secondary))' }} aria-label="LinkedIn">
            <Linkedin size={20} className="social-icon" />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" style={{ color: 'hsl(var(--text-secondary))' }} aria-label="Twitter">
            <Twitter size={20} className="social-icon" />
          </a>
          <a href="mailto:your_email@domain.com" style={{ color: 'hsl(var(--text-secondary))' }} aria-label="Email">
            <Mail size={20} className="social-icon" />
          </a>
        </div>

        {/* Brand and Description */}
        <div style={{ textAlign: 'center', maxWidth: '400px' }}>
          <p style={{ fontSize: '0.9rem', marginBottom: '8px' }}>
            A premium portfolio website designed for developers. Built with React, Express, and PostgreSQL.
          </p>
        </div>

        {/* Divider & Copyright */}
        <div style={{
          width: '100%',
          height: '1px',
          backgroundColor: 'hsl(var(--border-color))',
          margin: '12px 0'
        }} />

        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          width: '100%',
          flexWrap: 'wrap',
          gap: '16px'
        }}>
          <p style={{ fontSize: '0.85rem' }}>
            &copy; {currentYear} DevPortfolio. All rights reserved.
          </p>

          <button
            onClick={handleBackToTop}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'hsl(var(--text-secondary))',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              cursor: 'pointer',
              fontSize: '0.85rem',
              fontWeight: 500,
              padding: '8px'
            }}
          >
            <span>Back to top</span>
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
      <style>{`
        .social-icon {
          transition: transform 0.2s ease, color 0.2s ease;
        }
        .social-icon:hover {
          color: hsl(var(--accent)) !important;
          transform: translateY(-3px);
        }
      `}</style>
    </footer>
  );
};

export default Footer;
