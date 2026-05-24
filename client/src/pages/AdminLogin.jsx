import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { ShieldAlert, Key, AlertCircle } from 'lucide-react';

const AdminLogin = ({ setActiveSection }) => {
  const { login } = useAuth();
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (!password.trim()) {
      setError('Please provide the administrative access key');
      setLoading(false);
      return;
    }

    const result = await login(password);

    if (result.success) {
      setActiveSection('admin');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setError(result.message || 'Authentication failed. Please check access credentials.');
    }
    setLoading(false);
  };

  return (
    <section className="section" style={{
      minHeight: '80vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      paddingTop: '120px'
    }}>
      <div className="glass" style={{
        padding: '40px',
        borderRadius: 'var(--border-radius-md)',
        maxWidth: '420px',
        width: '100%',
        boxShadow: 'var(--card-shadow)',
        display: 'flex',
        flexDirection: 'column',
        gap: '24px'
      }}>
        {/* Title */}
        <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
          <div className="glass" style={{
            padding: '12px',
            borderRadius: '50%',
            backgroundColor: 'hsl(var(--accent-secondary) / 0.1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <ShieldAlert size={28} style={{ color: 'hsl(var(--accent-secondary))' }} />
          </div>
          <h2 style={{ fontSize: '1.6rem', fontWeight: 800 }}>Admin Portal</h2>
          <p style={{ fontSize: '0.85rem', color: 'hsl(var(--text-secondary))' }}>
            Provide the secret administrative key to unlock content creation and CRUD dashboards.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {error && (
            <div style={{
              padding: '10px 14px',
              borderRadius: 'var(--border-radius-sm)',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '0.85rem',
              backgroundColor: 'rgba(235,87,87,0.1)',
              borderLeft: '3px solid #eb5757',
              color: '#eb5757',
              animation: 'fadeIn 0.2s ease'
            }}>
              <AlertCircle size={16} />
              <span>{error}</span>
            </div>
          )}

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', position: 'relative' }}>
            <label htmlFor="adminKey" style={{ fontSize: '0.85rem', fontWeight: 600 }}>Access Password</label>
            <div style={{ position: 'relative' }}>
              <input
                id="adminKey"
                type="password"
                placeholder="••••••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{
                  width: '100%',
                  padding: '12px 16px 12px 42px',
                  borderRadius: 'var(--border-radius-sm)',
                  border: '1px solid hsl(var(--border-color))',
                  backgroundColor: 'transparent',
                  color: 'hsl(var(--text-primary))',
                  outline: 'none',
                  fontSize: '1rem'
                }}
                required
              />
              <Key size={16} style={{
                position: 'absolute',
                left: '14px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'hsl(var(--text-secondary))'
              }} />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary"
            style={{
              width: '100%',
              marginTop: '10px',
              opacity: loading ? 0.7 : 1,
              pointerEvents: loading ? 'none' : 'auto'
            }}
          >
            {loading ? 'Verifying access key...' : 'Access Dashboard'}
          </button>
        </form>
      </div>
    </section>
  );
};

export default AdminLogin;
