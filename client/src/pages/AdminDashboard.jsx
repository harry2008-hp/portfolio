import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  fetchProjects,
  createProject,
  updateProject,
  deleteProject,
  fetchMessages,
  createPost
} from '../api';
import {
  Briefcase,
  Mail,
  BookOpen,
  Plus,
  Trash2,
  Edit,
  CheckCircle,
  AlertCircle,
  Eye,
  LogOut
} from 'lucide-react';

const AdminDashboard = ({ setActiveSection }) => {
  const { token, isAuthenticated, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('projects'); // projects, messages, blog

  // Data states
  const [projects, setProjects] = useState([]);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [alert, setAlert] = useState({ type: '', text: '' });

  // Projects CRUD forms
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [projectForm, setProjectForm] = useState({
    title: '',
    description: '',
    tech_stack: '',
    live_url: '',
    github_url: '',
    image_url: '',
    featured: false
  });

  // Blog publishing form
  const [blogForm, setBlogForm] = useState({
    title: '',
    slug: '',
    summary: '',
    content: ''
  });

  useEffect(() => {
    if (!isAuthenticated) {
      setActiveSection('admin-login');
      return;
    }

    const loadDashboardData = async () => {
      try {
        setLoading(true);
        const [projectsData, messagesData] = await Promise.all([
          fetchProjects(),
          fetchMessages(token)
        ]);
        setProjects(projectsData);
        setMessages(messagesData);
      } catch (err) {
        console.error('Failed to load dashboard data:', err);
        setAlert({ type: 'error', text: 'Error fetching server database data.' });
      } finally {
        setLoading(false);
      }
    };

    loadDashboardData();
  }, [isAuthenticated, token]);

  const showAlert = (type, text) => {
    setAlert({ type, text });
    setTimeout(() => setAlert({ type: '', text: '' }), 4000);
  };

  // Reset CRUD project form
  const resetProjectForm = () => {
    setProjectForm({
      title: '',
      description: '',
      tech_stack: '',
      live_url: '',
      github_url: '',
      image_url: '',
      featured: false
    });
    setIsEditing(false);
    setEditingId(null);
  };

  // Project CRUD Actions
  const handleProjectSubmit = async (e) => {
    e.preventDefault();

    if (!projectForm.title || !projectForm.description || !projectForm.tech_stack) {
      showAlert('error', 'Title, description and tech stack are required');
      return;
    }

    try {
      const payload = {
        ...projectForm,
        tech_stack: Array.isArray(projectForm.tech_stack) 
          ? projectForm.tech_stack 
          : projectForm.tech_stack.split(',').map(tag => tag.trim())
      };

      if (isEditing) {
        const updated = await updateProject(editingId, payload, token);
        setProjects(projects.map(p => p.id === editingId ? updated : p));
        showAlert('success', 'Project updated successfully');
      } else {
        const created = await createProject(payload, token);
        setProjects([created, ...projects]);
        showAlert('success', 'Project created successfully');
      }
      resetProjectForm();
    } catch (err) {
      console.error(err);
      showAlert('error', err.message || 'Project action failed');
    }
  };

  const handleEditClick = (p) => {
    setIsEditing(true);
    setEditingId(p.id);
    setProjectForm({
      title: p.title,
      description: p.description,
      tech_stack: p.tech_stack.join(', '),
      live_url: p.live_url || '',
      github_url: p.github_url || '',
      image_url: p.image_url || '',
      featured: p.featured || false
    });
    window.scrollTo({ top: 150, behavior: 'smooth' });
  };

  const handleDeleteClick = async (id) => {
    if (!window.confirm('Are you absolutely sure you want to delete this project?')) return;

    try {
      await deleteProject(id, token);
      setProjects(projects.filter(p => p.id !== id));
      showAlert('success', 'Project deleted successfully');
    } catch (err) {
      console.error(err);
      showAlert('error', err.message || 'Deletion failed');
    }
  };

  // Blog publishing action
  const handleBlogSubmit = async (e) => {
    e.preventDefault();

    if (!blogForm.title || !blogForm.slug || !blogForm.summary || !blogForm.content) {
      showAlert('error', 'All blog article fields are required.');
      return;
    }

    try {
      await createPost(blogForm, token);
      showAlert('success', 'Blog article published successfully!');
      setBlogForm({ title: '', slug: '', summary: '', content: '' }); // reset
    } catch (err) {
      console.error(err);
      showAlert('error', err.message || 'Failed to publish blog post');
    }
  };

  const handleLogout = () => {
    logout();
    setActiveSection('home');
  };

  return (
    <section className="section" style={{ paddingTop: '120px', minHeight: '90vh' }}>
      <div className="container">
        {/* Header toolbar */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: '1px solid hsl(var(--border-color))',
          paddingBottom: '20px',
          marginBottom: '32px',
          flexWrap: 'wrap',
          gap: '16px'
        }}>
          <div>
            <h1 style={{ fontSize: '2.2rem', fontWeight: 800 }}>Admin Dashboard</h1>
            <p style={{ color: 'hsl(var(--text-secondary))', fontSize: '0.9rem' }}>
              Add, update and manage developer projects, check user feedback, and publish blog articles.
            </p>
          </div>

          <button
            onClick={handleLogout}
            style={{
              backgroundColor: 'hsl(var(--border-color) / 0.5)',
              color: 'hsl(var(--text-primary))',
              border: '1px solid hsl(var(--border-color))',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            <LogOut size={16} />
            <span>Log Out</span>
          </button>
        </div>

        {/* Status Alerts */}
        {alert.text && (
          <div style={{
            padding: '12px 16px',
            borderRadius: 'var(--border-radius-sm)',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            fontSize: '0.95rem',
            backgroundColor: alert.type === 'success' ? 'rgba(38,166,91,0.1)' : 'rgba(235,87,87,0.1)',
            borderLeft: alert.type === 'success' ? '3px solid #26a65b' : '3px solid #eb5757',
            color: alert.type === 'success' ? '#26a65b' : '#eb5757',
            marginBottom: '24px',
            animation: 'fadeIn 0.3s ease'
          }}>
            {alert.type === 'success' ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
            <span>{alert.text}</span>
          </div>
        )}

        {/* Dashboard Tabs */}
        <div style={{
          display: 'flex',
          gap: '12px',
          marginBottom: '40px',
          borderBottom: '1px solid hsl(var(--border-color))',
          paddingBottom: '10px',
          flexWrap: 'wrap'
        }}>
          {[
            { id: 'projects', label: 'Manage Projects', icon: Briefcase },
            { id: 'messages', label: 'Received Messages', icon: Mail },
            { id: 'blog', label: 'Publish Blog', icon: BookOpen }
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: activeTab === tab.id ? 'hsl(var(--accent))' : 'hsl(var(--text-secondary))',
                  fontWeight: activeTab === tab.id ? 600 : 400,
                  fontSize: '1rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '10px 16px',
                  cursor: 'pointer',
                  borderBottom: activeTab === tab.id ? '2px solid hsl(var(--accent))' : '2px solid transparent',
                  transition: 'all 0.3s ease'
                }}
              >
                <Icon size={18} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '60px 0' }}>Loading data...</div>
        ) : (
          <>
            {/* Tab 1: Manage Projects */}
            {activeTab === 'projects' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
                {/* Form to Create/Edit Projects */}
                <div className="glass" style={{
                  padding: '30px',
                  borderRadius: 'var(--border-radius-md)',
                  boxShadow: 'var(--card-shadow)'
                }}>
                  <h3 style={{
                    fontSize: '1.3rem',
                    fontWeight: 700,
                    marginBottom: '20px',
                    color: 'hsl(var(--accent-secondary))'
                  }}>
                    {isEditing ? 'Edit Existing Project' : 'Create New Portfolio Project'}
                  </h3>

                  <form onSubmit={handleProjectSubmit} style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                    gap: '20px'
                  }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      <label htmlFor="title" style={{ fontSize: '0.85rem', fontWeight: 600 }}>Project Title *</label>
                      <input
                        id="title"
                        type="text"
                        placeholder="Cloud Analytics SaaS"
                        value={projectForm.title}
                        onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
                        style={{ padding: '10px 14px', borderRadius: '4px', border: '1px solid hsl(var(--border-color))', backgroundColor: 'transparent', color: 'hsl(var(--text-primary))' }}
                        required
                      />
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      <label htmlFor="tech" style={{ fontSize: '0.85rem', fontWeight: 600 }}>Tech Stack Tags * (comma separated)</label>
                      <input
                        id="tech"
                        type="text"
                        placeholder="React.js, Node.js, Express, PostgreSQL"
                        value={projectForm.tech_stack}
                        onChange={(e) => setProjectForm({ ...projectForm, tech_stack: e.target.value })}
                        style={{ padding: '10px 14px', borderRadius: '4px', border: '1px solid hsl(var(--border-color))', backgroundColor: 'transparent', color: 'hsl(var(--text-primary))' }}
                        required
                      />
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      <label htmlFor="liveUrl" style={{ fontSize: '0.85rem', fontWeight: 600 }}>Live URL</label>
                      <input
                        id="liveUrl"
                        type="url"
                        placeholder="https://cloudsphere-demo.com"
                        value={projectForm.live_url}
                        onChange={(e) => setProjectForm({ ...projectForm, live_url: e.target.value })}
                        style={{ padding: '10px 14px', borderRadius: '4px', border: '1px solid hsl(var(--border-color))', backgroundColor: 'transparent', color: 'hsl(var(--text-primary))' }}
                      />
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      <label htmlFor="githubUrl" style={{ fontSize: '0.85rem', fontWeight: 600 }}>GitHub Repository URL</label>
                      <input
                        id="githubUrl"
                        type="url"
                        placeholder="https://github.com/alex/cloudsphere"
                        value={projectForm.github_url}
                        onChange={(e) => setProjectForm({ ...projectForm, github_url: e.target.value })}
                        style={{ padding: '10px 14px', borderRadius: '4px', border: '1px solid hsl(var(--border-color))', backgroundColor: 'transparent', color: 'hsl(var(--text-primary))' }}
                      />
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      <label htmlFor="imageUrl" style={{ fontSize: '0.85rem', fontWeight: 600 }}>Thumbnail Image URL</label>
                      <input
                        id="imageUrl"
                        type="url"
                        placeholder="https://images.unsplash.com/photo-..."
                        value={projectForm.image_url}
                        onChange={(e) => setProjectForm({ ...projectForm, image_url: e.target.value })}
                        style={{ padding: '10px 14px', borderRadius: '4px', border: '1px solid hsl(var(--border-color))', backgroundColor: 'transparent', color: 'hsl(var(--text-primary))' }}
                      />
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', paddingTop: '24px' }}>
                      <input
                        id="featured"
                        type="checkbox"
                        checked={projectForm.featured}
                        onChange={(e) => setProjectForm({ ...projectForm, featured: e.target.checked })}
                        style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                      />
                      <label htmlFor="featured" style={{ fontSize: '0.9rem', fontWeight: 600, cursor: 'pointer' }}>
                        Feature on portfolio homepage
                      </label>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', gridColumn: '1 / -1' }}>
                      <label htmlFor="description" style={{ fontSize: '0.85rem', fontWeight: 600 }}>Project Description *</label>
                      <textarea
                        id="description"
                        rows="3"
                        placeholder="Provide details about features, databases structure and tech stacks utilized..."
                        value={projectForm.description}
                        onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })}
                        style={{ padding: '10px 14px', borderRadius: '4px', border: '1px solid hsl(var(--border-color))', backgroundColor: 'transparent', color: 'hsl(var(--text-primary))', fontFamily: 'inherit', resize: 'none' }}
                        required
                      />
                    </div>

                    <div style={{ display: 'flex', gap: '12px', gridColumn: '1 / -1', marginTop: '10px' }}>
                      <button type="submit" className="btn btn-primary" style={{ gap: '8px' }}>
                        {isEditing ? <Edit size={16} /> : <Plus size={16} />}
                        <span>{isEditing ? 'Update Project' : 'Create Project'}</span>
                      </button>
                      <button type="button" onClick={resetProjectForm} className="btn btn-secondary">
                        Cancel
                      </button>
                    </div>
                  </form>
                </div>

                {/* Projects table list */}
                <div className="glass" style={{
                  padding: '24px',
                  borderRadius: 'var(--border-radius-md)',
                  boxShadow: 'var(--card-shadow)',
                  overflowX: 'auto'
                }}>
                  <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '16px' }}>Project Database Items</h3>
                  {projects.length > 0 ? (
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '600px' }}>
                      <thead>
                        <tr style={{ borderBottom: '1px solid hsl(var(--border-color))', fontSize: '0.9rem', color: 'hsl(var(--text-secondary))' }}>
                          <th style={{ padding: '12px 8px' }}>Title</th>
                          <th style={{ padding: '12px 8px' }}>Featured</th>
                          <th style={{ padding: '12px 8px' }}>Tech Tags</th>
                          <th style={{ padding: '12px 8px', textAlign: 'right' }}>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {projects.map((p) => (
                          <tr key={p.id} style={{ borderBottom: '1px solid hsl(var(--border-color))', fontSize: '0.95rem' }} className="table-row">
                            <td style={{ padding: '16px 8px', fontWeight: 600 }}>{p.title}</td>
                            <td style={{ padding: '16px 8px' }}>
                              {p.featured ? (
                                <span style={{ color: '#26a65b', fontSize: '0.85rem', fontWeight: 600 }}>Yes</span>
                              ) : (
                                <span style={{ color: 'hsl(var(--text-secondary))', fontSize: '0.85rem' }}>No</span>
                              )}
                            </td>
                            <td style={{ padding: '16px 8px' }}>
                              <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                                {p.tech_stack.slice(0, 3).map(tag => (
                                  <span key={tag} style={{ fontSize: '0.7rem', padding: '2px 6px', borderRadius: '4px', backgroundColor: 'hsl(var(--border-color))' }}>
                                    {tag}
                                  </span>
                                ))}
                                {p.tech_stack.length > 3 && <span style={{ fontSize: '0.7rem', padding: '2px' }}>+{p.tech_stack.length - 3}</span>}
                              </div>
                            </td>
                            <td style={{ padding: '16px 8px', textAlign: 'right' }}>
                              <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                                <button
                                  onClick={() => handleEditClick(p)}
                                  style={{ background: 'transparent', border: 'none', color: 'hsl(var(--accent))', padding: '6px', cursor: 'pointer' }}
                                  title="Edit Project"
                                >
                                  <Edit size={16} />
                                </button>
                                <button
                                  onClick={() => handleDeleteClick(p.id)}
                                  style={{ background: 'transparent', border: 'none', color: 'red', padding: '6px', cursor: 'pointer' }}
                                  title="Delete Project"
                                >
                                  <Trash2 size={16} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  ) : (
                    <p style={{ textAlign: 'center', color: 'hsl(var(--text-secondary))', padding: '30px' }}>
                      No projects currently registered. Let's create some!
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Tab 2: Received Messages */}
            {activeTab === 'messages' && (
              <div className="glass" style={{
                padding: '30px',
                borderRadius: 'var(--border-radius-md)',
                boxShadow: 'var(--card-shadow)',
                display: 'flex',
                flexDirection: 'column',
                gap: '24px'
              }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, borderBottom: '1px solid hsl(var(--border-color))', paddingBottom: '12px' }}>
                  Received Inquiries ({messages.length})
                </h3>

                {messages.length > 0 ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    {messages.map((m) => (
                      <div key={m.id} className="glass" style={{
                        padding: '20px',
                        borderRadius: 'var(--border-radius-sm)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '10px',
                        backgroundColor: 'hsl(var(--bg-primary) / 0.5)',
                        borderLeft: '4px solid hsl(var(--accent))'
                      }}>
                        <div style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          flexWrap: 'wrap',
                          gap: '10px'
                        }}>
                          <div>
                            <strong style={{ fontSize: '1.05rem' }}>{m.name}</strong>
                            <span style={{ margin: '0 8px', color: 'hsl(var(--text-secondary))' }}>•</span>
                            <a href={`mailto:${m.email}`} style={{ color: 'hsl(var(--accent))', fontSize: '0.9rem' }}>
                              {m.email}
                            </a>
                          </div>
                          <span style={{ fontSize: '0.8rem', color: 'hsl(var(--text-secondary))' }}>
                            {new Date(m.created_at).toLocaleDateString()} {new Date(m.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                        <p style={{
                          fontSize: '0.95rem',
                          color: 'hsl(var(--text-secondary))',
                          lineHeight: 1.6,
                          whiteSpace: 'pre-wrap',
                          padding: '10px',
                          borderRadius: '4px',
                          backgroundColor: 'hsl(var(--border-color) / 0.3)'
                        }}>
                          "{m.message}"
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p style={{ textAlign: 'center', color: 'hsl(var(--text-secondary))', padding: '40px 0' }}>
                    No contact form messages received yet.
                  </p>
                )}
              </div>
            )}

            {/* Tab 3: Publish Article */}
            {activeTab === 'blog' && (
              <div className="glass" style={{
                padding: '30px',
                borderRadius: 'var(--border-radius-md)',
                boxShadow: 'var(--card-shadow)'
              }}>
                <h3 style={{
                  fontSize: '1.3rem',
                  fontWeight: 700,
                  marginBottom: '20px',
                  color: 'hsl(var(--accent-secondary))'
                }}>
                  Publish A Markdown Blog Article
                </h3>

                <form onSubmit={handleBlogSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                    gap: '20px'
                  }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      <label htmlFor="blogTitle" style={{ fontSize: '0.85rem', fontWeight: 600 }}>Article Title *</label>
                      <input
                        id="blogTitle"
                        type="text"
                        placeholder="Mastering React 19 State Hook"
                        value={blogForm.title}
                        onChange={(e) => setBlogForm({ ...blogForm, title: e.target.value })}
                        style={{ padding: '10px 14px', borderRadius: '4px', border: '1px solid hsl(var(--border-color))', backgroundColor: 'transparent', color: 'hsl(var(--text-primary))' }}
                        required
                      />
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      <label htmlFor="blogSlug" style={{ fontSize: '0.85rem', fontWeight: 600 }}>Article URL Slug *</label>
                      <input
                        id="blogSlug"
                        type="text"
                        placeholder="mastering-react-19-state-hook"
                        value={blogForm.slug}
                        onChange={(e) => setBlogForm({ ...blogForm, slug: e.target.value })}
                        style={{ padding: '10px 14px', borderRadius: '4px', border: '1px solid hsl(var(--border-color))', backgroundColor: 'transparent', color: 'hsl(var(--text-primary))' }}
                        required
                      />
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <label htmlFor="blogSummary" style={{ fontSize: '0.85rem', fontWeight: 600 }}>Article Short Summary *</label>
                    <textarea
                      id="blogSummary"
                      rows="2"
                      placeholder="An in-depth analysis of newly added React 19 state handlers..."
                      value={blogForm.summary}
                      onChange={(e) => setBlogForm({ ...blogForm, summary: e.target.value })}
                      style={{ padding: '10px 14px', borderRadius: '4px', border: '1px solid hsl(var(--border-color))', backgroundColor: 'transparent', color: 'hsl(var(--text-primary))', fontFamily: 'inherit', resize: 'none' }}
                      required
                    />
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <label htmlFor="blogContent" style={{
                      fontSize: '0.85rem',
                      fontWeight: 600,
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center'
                    }}>
                      <span>Article Content (Markdown Format) *</span>
                      <span style={{ fontSize: '0.75rem', fontWeight: 400, color: 'hsl(var(--text-secondary))' }}>
                        Supports # headers, **bold**, *lists, code-blocks and links.
                      </span>
                    </label>
                    <textarea
                      id="blogContent"
                      rows="12"
                      placeholder="# Mastering React 19..."
                      value={blogForm.content}
                      onChange={(e) => setBlogForm({ ...blogForm, content: e.target.value })}
                      style={{ padding: '14px', borderRadius: '4px', border: '1px solid hsl(var(--border-color))', backgroundColor: 'transparent', color: 'hsl(var(--text-primary))', fontFamily: 'monospace', resize: 'vertical', fontSize: '0.9rem' }}
                      required
                    />
                  </div>

                  <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>
                    Publish Article
                  </button>
                </form>
              </div>
            )}
          </>
        )}
      </div>

      <style>{`
        .table-row {
          transition: background-color 0.2s ease;
        }
        .table-row:hover {
          background-color: hsl(var(--border-color) / 0.2);
        }
      `}</style>
    </section>
  );
};

export default AdminDashboard;
