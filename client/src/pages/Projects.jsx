import React, { useEffect, useState } from 'react';
import { fetchProjects } from '../api';
import { ExternalLink, Search, Filter, Loader } from 'lucide-react';
import { Github } from '../components/Icons';

const FALLBACK_IMAGE = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmcnIHdpZHRoPSI4MDAiIGhlaWdodD0iNDAwIiB2aWV3Qm94PSIwIDAgODAwIDQwMCI+CiAgPGRlZnM+CiAgICA8bGluZWFyR3JhZGllbnQgaWQ9ImciIHgxPSIwJSIgeTE9IjAlIiB4Mj0iMTAwJSIgeTI9IjEwMCUiPgogICAgICA8c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjMGYxNzJhIiAvPgogICAgICA8c3RvcCBvZmZzZXQ9IjUwJSIgc3RvcC1jb2xvcj0iIzFlMWI0YiIgLz4KICAgICAgPHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjMzExMDQyIiAvPgogICAgPC9saW5lYXJHcmFkaWVudD4KICA8L2RlZnM+CiAgPHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNnKSIgLz4KICA8Y2lyY2xlIGN4PSI0MDAiIGN5PSIyMDAiIHI9IjYwIiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIwLjAzIiAvPgogIDxwYXRoIGQ9Ik0zODAgMTgwIEwzNjAgMjAwIEwzODAgMjIwIE00MjAgMTgwIEw0NDAgMjAwIEw0MjAgMjIwIE0zOTUgMjI1IEw0MDUgMTc1IiBzdHJva2U9IiMwNmI2ZDQiIHN0cm9rZS13aWR0aD0iNCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBmaWxsPSJub25lIiBvcGFjaXR5PSIwLjgiIC8+CiAgPHRleHQgeD0iNDAwIiB5PSIyNzAiIGZpbGw9IiM5NGEzYjgiIGZvbnQtZmFtaWx5PSJzYW5zLXNlcmlmLCBhcmlhbCIgZm9udC1zaXplPSIxNCIgZm9udC13ZWlnaHQ9IjYwMCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgbGV0dGVyLXNwYWNpbmc9IjIiPkRFVkVMT1BNRU5UIFNIT1dDQVNFPC90ZXh0Pgo8L3N2Zz4=";

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [filteredProjects, setFilteredProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState('All');

  useEffect(() => {
    const loadProjects = async () => {
      try {
        const data = await fetchProjects();
        setProjects(data);
        setFilteredProjects(data);
      } catch (err) {
        console.error('Projects list error:', err);
        setError('Could not connect to the API server.');
      } finally {
        setLoading(false);
      }
    };

    loadProjects();
  }, []);

  // Update filters whenever search or selected tag changes
  useEffect(() => {
    let result = [...projects];

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.tech_stack.some((tag) => tag.toLowerCase().includes(q))
      );
    }

    if (selectedTag !== 'All') {
      result = result.filter((p) =>
        p.tech_stack.some((tag) => tag.toLowerCase() === selectedTag.toLowerCase())
      );
    }

    setFilteredProjects(result);
  }, [searchQuery, selectedTag, projects]);

  // Extract all unique tags across projects
  const allTags = ['All', ...new Set(projects.flatMap((p) => p.tech_stack))];

  return (
    <section id="projects" className="section" style={{
      backgroundColor: 'hsl(var(--bg-secondary))',
      transition: 'background-color 0.4s ease',
      position: 'relative'
    }}>
      <div className="container">
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '16px' }}>Projects Showcase</h2>
          <p style={{ color: 'hsl(var(--text-secondary))', maxWidth: '600px', margin: '0 auto' }}>
            A curated list of applications designed to solve real-world problems. From cloud dashboards to intelligence content creators.
          </p>
        </div>

        {/* Filter Toolbar */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '20px',
          flexWrap: 'wrap',
          marginBottom: '40px'
        }}>
          {/* Search bar */}
          <div style={{
            position: 'relative',
            width: '100%',
            maxWidth: '350px'
          }}>
            <input
              type="text"
              placeholder="Search projects or stack..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="glass"
              style={{
                width: '100%',
                padding: '12px 16px 12px 42px',
                borderRadius: 'var(--border-radius-sm)',
                color: 'hsl(var(--text-primary))',
                fontSize: '0.95rem',
                outline: 'none',
              }}
            />
            <Search size={18} style={{
              position: 'absolute',
              left: '14px',
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'hsl(var(--text-secondary))'
            }} />
          </div>

          {/* Tags Filter Pill list */}
          <div style={{
            display: 'flex',
            gap: '8px',
            flexWrap: 'wrap',
            alignItems: 'center'
          }}>
            <Filter size={16} style={{ color: 'hsl(var(--text-secondary))', marginRight: '4px' }} />
            {allTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className="glass"
                style={{
                  padding: '8px 16px',
                  borderRadius: '100px',
                  fontSize: '0.85rem',
                  fontWeight: 500,
                  cursor: 'pointer',
                  backgroundColor: selectedTag === tag ? 'hsl(var(--accent))' : 'transparent',
                  color: selectedTag === tag ? 'white' : 'hsl(var(--text-primary))',
                  border: '1px solid hsl(var(--border-color))',
                  transition: 'all 0.3s ease'
                }}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Loader State */}
        {loading && (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '100px 0', gap: '8px', alignItems: 'center' }}>
            <Loader className="animate-pulse" size={24} style={{ animation: 'spin 1.5s linear infinite' }} />
            <span>Retrieving portfolio projects...</span>
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div className="glass" style={{
            padding: '24px',
            borderRadius: 'var(--border-radius-sm)',
            borderLeft: '4px solid hsl(0, 100%, 50%)',
            textAlign: 'center',
            maxWidth: '500px',
            margin: '40px auto'
          }}>
            <p style={{ color: 'red', fontWeight: 600 }}>⚠️ Backend connection not active</p>
            <p style={{ fontSize: '0.9rem', marginTop: '6px' }}>{error}</p>
          </div>
        )}

        {/* Projects Grid */}
        {!loading && !error && (
          filteredProjects.length > 0 ? (
            <div className="projects-grid" style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
              gap: '30px'
            }}>
              {filteredProjects.map((p) => (
                <article
                  key={p.id}
                  className="glass project-card"
                  style={{
                    borderRadius: 'var(--border-radius-md)',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                    height: '100%',
                    boxShadow: 'var(--card-shadow)',
                    transition: 'transform 0.3s cubic-bezier(0.2, 0.8, 0.2, 1), box-shadow 0.3s ease',
                    position: 'relative'
                  }}
                >
                  {/* Featured Badge */}
                  {p.featured && (
                    <span className="glass" style={{
                      position: 'absolute',
                      top: '16px',
                      left: '16px',
                      padding: '4px 12px',
                      borderRadius: '100px',
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      backgroundColor: 'hsl(var(--accent-secondary))',
                      color: 'white',
                      zIndex: 2,
                      border: 'none'
                    }}>
                      Featured
                    </span>
                  )}

                  {/* Thumbnail Image */}
                  <div style={{
                    width: '100%',
                    height: '200px',
                    overflow: 'hidden',
                    position: 'relative',
                    backgroundColor: 'hsl(var(--border-color) / 0.5)'
                  }}>
                    <img
                      src={p.image_url || FALLBACK_IMAGE}
                      alt={p.title}
                      loading="lazy"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = FALLBACK_IMAGE;
                      }}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        transition: 'transform 0.5s ease'
                      }}
                      className="project-image"
                    />
                  </div>

                  {/* Content body */}
                  <div style={{
                    padding: '24px',
                    display: 'flex',
                    flexDirection: 'column',
                    flexGrow: 1,
                    gap: '12px'
                  }}>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>{p.title}</h3>
                    <p style={{
                      fontSize: '0.9rem',
                      color: 'hsl(var(--text-secondary))',
                      flexGrow: 1,
                      lineHeight: 1.6
                    }}>
                      {p.description}
                    </p>

                    {/* Tech Stack Badges */}
                    <div style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: '6px',
                      margin: '12px 0 6px 0'
                    }}>
                      {p.tech_stack.map((tag) => (
                        <span
                          key={tag}
                          style={{
                            fontSize: '0.75rem',
                            fontWeight: 500,
                            padding: '4px 10px',
                            borderRadius: '100px',
                            backgroundColor: 'hsl(var(--border-color) / 0.6)',
                            color: 'hsl(var(--text-primary))'
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Action Links */}
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      paddingTop: '16px',
                      borderTop: '1px solid hsl(var(--border-color))',
                      marginTop: '6px'
                    }}>
                      {p.github_url ? (
                        <a
                          href={p.github_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px',
                            fontSize: '0.85rem',
                            fontWeight: 500,
                            color: 'hsl(var(--text-secondary))'
                          }}
                          className="project-link"
                          title="View Code on GitHub"
                        >
                          <Github size={16} />
                          <span>Code repository</span>
                        </a>
                      ) : <span />}

                      {p.live_url ? (
                        <a
                          href={p.live_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px',
                            fontSize: '0.85rem',
                            fontWeight: 600,
                            color: 'hsl(var(--accent))'
                          }}
                          className="project-link"
                          title="Open Live Demonstration"
                        >
                          <span>Live Demo</span>
                          <ExternalLink size={16} />
                        </a>
                      ) : <span />}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '60px 0', color: 'hsl(var(--text-secondary))' }}>
              No projects found matching the selection criteria.
            </div>
          )
        )}
      </div>

      <style>{`
        .project-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 12px 30px rgba(0, 0, 0, 0.1) !important;
        }
        .project-card:hover .project-image {
          transform: scale(1.05);
        }
        .project-link:hover {
          color: hsl(var(--accent)) !important;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
};

export default Projects;
