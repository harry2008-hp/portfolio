import React, { useState } from 'react';
import { submitContactForm } from '../api';
import { Send, CheckCircle, AlertCircle, Mail, MapPin, Phone } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: '', text: '' });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', text: '' });

    // Validate inputs
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus({ type: 'error', text: 'All form fields are required' });
      setLoading(false);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setStatus({ type: 'error', text: 'Please enter a valid email address' });
      setLoading(false);
      return;
    }

    try {
      const response = await submitContactForm(formData);
      setStatus({ type: 'success', text: response.message || 'Message sent successfully!' });
      setFormData({ name: '', email: '', message: '' }); // reset
    } catch (err) {
      console.error('Contact submission error:', err);
      setStatus({
        type: 'error',
        text: err.message || 'Failed to submit contact message. Please try again.'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="section" style={{
      backgroundColor: 'hsl(var(--bg-secondary))',
      transition: 'background-color 0.4s ease',
      position: 'relative'
    }}>
      <div className="container">
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '16px' }}>Let's Connect</h2>
          <p style={{ color: 'hsl(var(--text-secondary))', maxWidth: '600px', margin: '0 auto' }}>
            Have a project idea, question, or just want to say hi? Fill out the contact form below and I will get back to you!
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '48px',
          alignItems: 'start'
        }}>
          {/* Info Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Contact Information</h3>
            <p style={{ color: 'hsl(var(--text-secondary))', lineHeight: 1.7 }}>
              Feel free to reach out via these channels or submit the contact form directly.
              I will read and respond to all developer queries as quickly as possible.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div className="glass" style={{
                  padding: '12px',
                  borderRadius: 'var(--border-radius-sm)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <Mail size={20} style={{ color: 'hsl(var(--accent))' }} />
                </div>
                <div>
                  <h4 style={{ fontSize: '0.9rem', color: 'hsl(var(--text-secondary))' }}>Email</h4>
                  <p style={{ fontWeight: 600 }}>alex.mercer@developer.com</p>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div className="glass" style={{
                  padding: '12px',
                  borderRadius: 'var(--border-radius-sm)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <MapPin size={20} style={{ color: 'hsl(var(--accent))' }} />
                </div>
                <div>
                  <h4 style={{ fontSize: '0.9rem', color: 'hsl(var(--text-secondary))' }}>Location</h4>
                  <p style={{ fontWeight: 600 }}>San Francisco, CA</p>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div className="glass" style={{
                  padding: '12px',
                  borderRadius: 'var(--border-radius-sm)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <Phone size={20} style={{ color: 'hsl(var(--accent))' }} />
                </div>
                <div>
                  <h4 style={{ fontSize: '0.9rem', color: 'hsl(var(--text-secondary))' }}>Phone</h4>
                  <p style={{ fontWeight: 600 }}>+1 (415) 555-0199</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Column */}
          <div className="glass" style={{
            padding: '40px',
            borderRadius: 'var(--border-radius-md)',
            boxShadow: 'var(--card-shadow)'
          }}>
            <form onSubmit={handleFormSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {/* Feedback messages */}
              {status.text && (
                <div style={{
                  padding: '12px 16px',
                  borderRadius: 'var(--border-radius-sm)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  fontSize: '0.9rem',
                  backgroundColor: status.type === 'success' ? 'rgba(38,166,91,0.1)' : 'rgba(235,87,87,0.1)',
                  borderLeft: status.type === 'success' ? '3px solid #26a65b' : '3px solid #eb5757',
                  color: status.type === 'success' ? '#26a65b' : '#eb5757',
                  animation: 'fadeIn 0.3s ease'
                }}>
                  {status.type === 'success' ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
                  <span>{status.text}</span>
                </div>
              )}

              {/* Name */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label htmlFor="name" style={{ fontSize: '0.9rem', fontWeight: 600 }}>Full Name</label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="John Doe"
                  style={{
                    padding: '12px 16px',
                    borderRadius: 'var(--border-radius-sm)',
                    border: '1px solid hsl(var(--border-color))',
                    backgroundColor: 'transparent',
                    color: 'hsl(var(--text-primary))',
                    outline: 'none',
                    fontSize: '0.95rem'
                  }}
                  required
                />
              </div>

              {/* Email */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label htmlFor="email" style={{ fontSize: '0.9rem', fontWeight: 600 }}>Email Address</label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="john@example.com"
                  style={{
                    padding: '12px 16px',
                    borderRadius: 'var(--border-radius-sm)',
                    border: '1px solid hsl(var(--border-color))',
                    backgroundColor: 'transparent',
                    color: 'hsl(var(--text-primary))',
                    outline: 'none',
                    fontSize: '0.95rem'
                  }}
                  required
                />
              </div>

              {/* Message */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label htmlFor="message" style={{ fontSize: '0.9rem', fontWeight: 600 }}>Your Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Tell me about your project idea..."
                  style={{
                    padding: '12px 16px',
                    borderRadius: 'var(--border-radius-sm)',
                    border: '1px solid hsl(var(--border-color))',
                    backgroundColor: 'transparent',
                    color: 'hsl(var(--text-primary))',
                    outline: 'none',
                    fontSize: '0.95rem',
                    resize: 'none',
                    fontFamily: 'inherit'
                  }}
                  required
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="btn btn-primary"
                style={{
                  width: '100%',
                  marginTop: '10px',
                  gap: '8px',
                  opacity: loading ? 0.7 : 1,
                  pointerEvents: loading ? 'none' : 'auto'
                }}
              >
                {loading ? 'Submitting...' : 'Send Message'}
                <Send size={16} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
