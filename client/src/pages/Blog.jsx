import React, { useEffect, useState } from 'react';
import { fetchPosts } from '../api';
import { BookOpen, Calendar, Search, ArrowRight, Loader } from 'lucide-react';

const Blog = ({ setActiveSection, setSelectedPostSlug }) => {
  const [posts, setPosts] = useState([]);
  const [filteredPosts, setFilteredPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const loadPosts = async () => {
      try {
        const data = await fetchPosts();
        setPosts(data);
        setFilteredPosts(data);
      } catch (err) {
        console.error('Blog load error:', err);
        setError('Unable to load blog articles.');
      } finally {
        setLoading(false);
      }
    };

    loadPosts();
  }, []);

  useEffect(() => {
    if (searchQuery.trim() === '') {
      setFilteredPosts(posts);
    } else {
      const q = searchQuery.toLowerCase();
      const filtered = posts.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.summary.toLowerCase().includes(q) ||
          p.content.toLowerCase().includes(q)
      );
      setFilteredPosts(filtered);
    }
  }, [searchQuery, posts]);

  const handlePostClick = (slug) => {
    setSelectedPostSlug(slug);
    setActiveSection('blog-post');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <section id="blog" className="section" style={{
      position: 'relative'
    }}>
      <div className="container">
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '16px' }}>Developer Blog</h2>
          <p style={{ color: 'hsl(var(--text-secondary))', maxWidth: '600px', margin: '0 auto' }}>
            Thoughts, tutorials, and insights regarding full-stack software development, React architecture, database performance, and system configurations.
          </p>
        </div>

        {/* Search Bar */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          marginBottom: '48px'
        }}>
          <div style={{
            position: 'relative',
            width: '100%',
            maxWidth: '500px'
          }}>
            <input
              type="text"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="glass"
              style={{
                width: '100%',
                padding: '14px 16px 14px 46px',
                borderRadius: 'var(--border-radius-sm)',
                color: 'hsl(var(--text-primary))',
                fontSize: '0.95rem',
                outline: 'none',
              }}
            />
            <Search size={18} style={{
              position: 'absolute',
              left: '16px',
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'hsl(var(--text-secondary))'
            }} />
          </div>
        </div>

        {/* Loader check */}
        {loading && (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '60px 0', alignItems: 'center', gap: '8px' }}>
            <Loader size={20} className="animate-pulse" style={{ animation: 'spin 1.5s linear infinite' }} />
            <span>Loading articles...</span>
          </div>
        )}

        {/* Error Check */}
        {!loading && error && (
          <div className="glass" style={{
            padding: '24px',
            borderRadius: 'var(--border-radius-sm)',
            borderLeft: '4px solid hsl(0, 100%, 50%)',
            textAlign: 'center',
            maxWidth: '500px',
            margin: '0 auto'
          }}>
            <p style={{ color: 'red', fontWeight: 600 }}>⚠️ Backend connection not active</p>
            <p style={{ fontSize: '0.9rem', marginTop: '6px' }}>{error}</p>
          </div>
        )}

        {/* Articles List */}
        {!loading && !error && (
          filteredPosts.length > 0 ? (
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr',
              gap: '30px',
              maxWidth: '800px',
              margin: '0 auto'
            }}>
              {filteredPosts.map((post) => (
                <article
                  key={post.id}
                  className="glass blog-card"
                  onClick={() => handlePostClick(post.slug)}
                  style={{
                    padding: '30px',
                    borderRadius: 'var(--border-radius-md)',
                    cursor: 'pointer',
                    boxShadow: 'var(--card-shadow)',
                    transition: 'all 0.3s cubic-bezier(0.2, 0.8, 0.2, 1)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
                    {/* Date stamp */}
                    <span style={{
                      display: 'flex',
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
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px'
                    }}>
                      <BookOpen size={14} />
                      <span>Article</span>
                    </span>
                  </div>

                  <h3 style={{
                    fontSize: '1.5rem',
                    fontWeight: 700,
                    transition: 'color 0.2s ease'
                  }} className="blog-title">
                    {post.title}
                  </h3>

                  <p style={{
                    fontSize: '0.95rem',
                    color: 'hsl(var(--text-secondary))',
                    lineHeight: 1.6
                  }}>
                    {post.summary}
                  </p>

                  <div style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontSize: '0.9rem',
                    fontWeight: 600,
                    color: 'hsl(var(--accent))',
                    marginTop: '10px'
                  }}>
                    <span>Read Full Article</span>
                    <ArrowRight size={16} className="blog-arrow" />
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '40px 0', color: 'hsl(var(--text-secondary))' }}>
              No blog articles matched your search.
            </div>
          )
        )}
      </div>

      <style>{`
        .blog-card:hover {
          transform: translateY(-4px);
          border-color: hsl(var(--accent) / 0.5) !important;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.05) !important;
        }
        .blog-card:hover .blog-title {
          color: hsl(var(--accent)) !important;
        }
        .blog-card:hover .blog-arrow {
          transform: translateX(4px);
        }
        .blog-arrow {
          transition: transform 0.2s ease;
        }
      `}</style>
    </section>
  );
};

export default Blog;
