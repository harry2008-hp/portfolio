import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { Sun, Moon, Menu, X, Terminal, LogOut, LayoutDashboard } from 'lucide-react';

const Navbar = ({ activeSection, setActiveSection }) => {
  const { theme, toggleTheme } = useTheme();
  const { isAuthenticated, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'Projects', id: 'projects' },
    { name: 'Skills', id: 'skills' },
    { name: 'Blog', id: 'blog' },
    { name: 'Contact', id: 'contact' },
  ];

  const handleNavClick = (id) => {
    setActiveSection(id);
    setIsOpen(false);
    
    // Smooth scroll to element
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="glass" style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      zIndex: 1000,
      height: '70px',
      display: 'flex',
      alignItems: 'center',
      borderBottom: '1px solid hsl(var(--border-color))',
      transition: 'all 0.3s ease'
    }}>
      <div className="container" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '100%'
      }}>
        {/* Brand Logo */}
        <div 
          onClick={() => handleNavClick('home')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            cursor: 'pointer',
            fontSize: '1.25rem',
            fontWeight: 800,
            fontFamily: 'var(--font-heading)',
            background: 'linear-gradient(135deg, hsl(var(--accent)), hsl(var(--accent-secondary)))',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          <Terminal size={22} style={{ stroke: 'hsl(var(--accent))' }} />
          <span>DevPortfolio</span>
        </div>

        {/* Desktop Navigation Links */}
        <div className="desktop-nav" style={{
          display: 'flex',
          alignItems: 'center',
          gap: '32px'
        }}>
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              style={{
                background: 'transparent',
                border: 'none',
                color: activeSection === link.id ? 'hsl(var(--accent))' : 'hsl(var(--text-primary))',
                fontSize: '0.95rem',
                fontWeight: activeSection === link.id ? '600' : '400',
                padding: '8px 0',
                cursor: 'pointer',
                transition: 'color 0.2s ease',
                position: 'relative'
              }}
            >
              {link.name}
              {activeSection === link.id && (
                <span style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  width: '100%',
                  height: '2px',
                  backgroundColor: 'hsl(var(--accent))',
                  borderRadius: '2px',
                  animation: 'fadeIn 0.3s ease'
                }} />
              )}
            </button>
          ))}

          {/* Admin link */}
          {isAuthenticated ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <button
                onClick={() => setActiveSection('admin')}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: activeSection === 'admin' ? 'hsl(var(--accent-secondary))' : 'hsl(var(--text-secondary))',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: '0.9rem',
                  fontWeight: 500
                }}
                title="Admin Dashboard"
              >
                <LayoutDashboard size={18} />
                <span>Dashboard</span>
              </button>
              <button
                onClick={logout}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: 'hsl(var(--text-secondary))',
                  cursor: 'pointer',
                  padding: '4px',
                  display: 'flex',
                  alignItems: 'center'
                }}
                title="Log Out Admin"
              >
                <LogOut size={18} />
              </button>
            </div>
          ) : (
            <button
              onClick={() => setActiveSection('admin-login')}
              style={{
                background: 'transparent',
                border: 'none',
                color: activeSection === 'admin-login' ? 'hsl(var(--accent))' : 'hsl(var(--text-secondary))',
                fontSize: '0.9rem',
                cursor: 'pointer'
              }}
            >
              Admin Portal
            </button>
          )}

          {/* Theme Toggle Switch */}
          <button
            onClick={toggleTheme}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'hsl(var(--text-primary))',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '8px',
              borderRadius: '50%',
              backgroundColor: 'hsl(var(--border-color) / 0.3)',
              transition: 'background-color 0.3s ease'
            }}
            aria-label="Toggle Theme"
          >
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>
        </div>

        {/* Mobile Toggle Icons */}
        <div className="mobile-toggle" style={{
          display: 'none',
          alignItems: 'center',
          gap: '16px'
        }}>
          <button
            onClick={toggleTheme}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'hsl(var(--text-primary))',
              cursor: 'pointer',
              padding: '6px',
              borderRadius: '50%',
              backgroundColor: 'hsl(var(--border-color) / 0.3)'
            }}
            aria-label="Toggle Theme"
          >
            {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
          </button>
          <button
            onClick={() => setIsOpen(!isOpen)}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'hsl(var(--text-primary))',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center'
            }}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="glass mobile-menu" style={{
          position: 'absolute',
          top: '70px',
          left: 0,
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          padding: '24px',
          gap: '16px',
          borderBottom: '1px solid hsl(var(--border-color))',
          animation: 'fadeInUp 0.3s ease'
        }}>
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              style={{
                background: 'transparent',
                border: 'none',
                color: activeSection === link.id ? 'hsl(var(--accent))' : 'hsl(var(--text-primary))',
                fontSize: '1.1rem',
                fontWeight: activeSection === link.id ? '600' : '400',
                textAlign: 'left',
                padding: '8px 0',
                cursor: 'pointer'
              }}
            >
              {link.name}
            </button>
          ))}
          <div style={{ height: '1px', backgroundColor: 'hsl(var(--border-color))', margin: '8px 0' }} />
          {isAuthenticated ? (
            <>
              <button
                onClick={() => {
                  setActiveSection('admin');
                  setIsOpen(false);
                }}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: 'hsl(var(--accent-secondary))',
                  fontSize: '1.1rem',
                  fontWeight: '600',
                  textAlign: 'left',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
              >
                <LayoutDashboard size={18} />
                <span>Dashboard</span>
              </button>
              <button
                onClick={() => {
                  logout();
                  setIsOpen(false);
                }}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: 'hsl(var(--text-secondary))',
                  fontSize: '1.1rem',
                  textAlign: 'left',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
              >
                <LogOut size={18} />
                <span>Log Out</span>
              </button>
            </>
          ) : (
            <button
              onClick={() => {
                setActiveSection('admin-login');
                setIsOpen(false);
              }}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'hsl(var(--text-secondary))',
                fontSize: '1.1rem',
                textAlign: 'left',
                cursor: 'pointer'
              }}
            >
              Admin Portal
            </button>
          )}
        </div>
      )}

      {/* Responsive stylesheet embedded directly or defined via tag */}
      <style>{`
        @media (max-width: 768px) {
          .desktop-nav {
            display: none !important;
          }
          .mobile-toggle {
            display: flex !important;
          }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
