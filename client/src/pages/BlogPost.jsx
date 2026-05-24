import React, { useEffect, useState } from 'react';
import { fetchPostBySlug } from '../api';
import Markdown from '../components/Markdown';
import { ArrowLeft, Calendar, BookOpen, Loader } from 'lucide-react';

const BlogPost = ({ slug, setActiveSection }) => {
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const getPost = async () => {
      if (!slug) {
        setError('Invalid article link');
        setLoading(false);
        return;
      }
      try {
        const data = await fetchPostBySlug(slug);
        setPost(data);
      } catch (err) {
        console.error('Fetch post detail failed:', err);
        setError('Article not found.');
      } finally {
        setLoading(false);
      }
    };

    getPost();
  }, [slug]);

  const handleBack = () => {
    setActiveSection('blog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <section className="section" style={{ paddingTop: '120px', minHeight: '80vh' }}>
      <div className="container" style={{ maxWidth: '800px' }}>
        {/* Back Button */}
        <button
          onClick={handleBack}
          style={{
            background: 'transparent',
            border: 'none',
            color: 'hsl(var(--text-secondary))',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            cursor: 'pointer',
            fontSize: '0.95rem',
            fontWeight: 600,
            marginBottom: '32px',
            padding: '8px 0'
          }}
          className="back-btn"
        >
          <ArrowLeft size={16} />
          <span>Back to Articles</span>
        </button>

        {/* Loader check */}
        {loading && (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '100px 0', alignItems: 'center', gap: '8px' }}>
            <Loader size={20} className="animate-pulse" style={{ animation: 'spin 1.5s linear infinite' }} />
            <span>Loading article content...</span>
          </div>
        )}

        {/* Error Check */}
        {!loading && error && (
          <div className="glass" style={{
            padding: '24px',
            borderRadius: 'var(--border-radius-sm)',
            borderLeft: '4px solid hsl(0, 100%, 50%)',
            textAlign: 'center'
          }}>
            <p style={{ color: 'red', fontWeight: 600 }}>⚠️ Error loading article</p>
            <p style={{ fontSize: '0.9rem', marginTop: '6px' }}>{error}</p>
          </div>
        )}

        {/* Render Post details */}
        {!loading && !error && post && (
          <article className="animate-fade-in" style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '24px'
          }}>
            {/* Header info */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              borderBottom: '1px solid hsl(var(--border-color))',
              paddingBottom: '24px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <span style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: '0.85rem',
                  color: 'hsl(var(--text-secondary))'
                }}>
                  <Calendar size={14} />
                  <span>{formatDate(post.published_at)}</span>
                </span>
                <span style={{
                  fontSize: '0.85rem',
                  color: 'hsl(var(--accent))',
                  fontWeight: 600,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px'
                }}>
                  <BookOpen size={14} />
                  <span>Tutorial</span>
                </span>
              </div>

              <h1 style={{
                fontSize: 'clamp(2rem, 5vw, 3rem)',
                lineHeight: 1.15,
                fontWeight: 800,
                letterSpacing: '-0.02em',
                color: 'hsl(var(--text-primary))'
              }}>
                {post.title}
              </h1>

              <p style={{
                fontSize: '1.15rem',
                color: 'hsl(var(--text-secondary))',
                lineHeight: 1.5,
                fontStyle: 'italic',
                marginTop: '6px'
              }}>
                {post.summary}
              </p>
            </div>

            {/* Markdown Rendered Content */}
            <div style={{ padding: '12px 0 40px 0' }}>
              <Markdown content={post.content} />
            </div>
          </article>
        )}
      </div>

      <style>{`
        .back-btn {
          transition: transform 0.2s ease, color 0.2s ease;
        }
        .back-btn:hover {
          color: hsl(var(--accent)) !important;
          transform: translateX(-4px);
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
};

export default BlogPost;
