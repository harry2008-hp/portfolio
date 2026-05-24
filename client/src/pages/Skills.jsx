import React, { useEffect, useState } from 'react';
import { fetchSkills } from '../api';
import * as Icons from 'lucide-react';

// Dynamic Icon Resolver component to safely match string names to Lucide icons
const SkillIcon = ({ name }) => {
  // Safe Fallback maps
  const iconMap = {
    'React': Icons.Code2 || Icons.Code,
    'Code': Icons.Code,
    'Layout': Icons.Layout,
    'Server': Icons.Server,
    'Terminal': Icons.Terminal,
    'Database': Icons.Database,
    'GitBranch': Icons.GitBranch,
    'Cpu': Icons.Cpu,
    'Container': Icons.Box || Icons.Settings,
    'Shield': Icons.Shield
  };

  const ResolvedIcon = iconMap[name] || Icons.Settings;
  return <ResolvedIcon size={24} style={{ color: 'hsl(var(--accent))' }} />;
};

const Skills = () => {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadSkills = async () => {
      try {
        const data = await fetchSkills();
        setSkills(data);
      } catch (err) {
        console.error('Skills list error:', err);
        setError('Failed to retrieve developer skills.');
      } finally {
        setLoading(false);
      }
    };

    loadSkills();
  }, []);

  // Group skills by category
  const categories = ['Frontend', 'Backend', 'Tools'];
  const groupedSkills = categories.reduce((acc, cat) => {
    acc[cat] = skills.filter(s => s.category.toLowerCase() === cat.toLowerCase());
    return acc;
  }, {});

  // Build progress indicator meter
  const renderProficiencyMeter = (score) => {
    return (
      <div style={{ display: 'flex', gap: '3px', marginTop: '6px' }}>
        {[1, 2, 3, 4, 5].map((lvl) => (
          <div
            key={lvl}
            style={{
              height: '6px',
              flexGrow: 1,
              borderRadius: '3px',
              backgroundColor: lvl <= score
                ? 'hsl(var(--accent))'
                : 'hsl(var(--border-color))',
              transition: 'background-color 0.4s ease'
            }}
          />
        ))}
      </div>
    );
  };

  return (
    <section id="skills" className="section" style={{
      position: 'relative',
      overflow: 'hidden'
    }}>
      <div className="container">
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '16px' }}>Skills & Expertise</h2>
          <p style={{ color: 'hsl(var(--text-secondary))', maxWidth: '600px', margin: '0 auto' }}>
            A comprehensive breakdown of my technology stack, tools, and competencies, rated by professional proficiency levels.
          </p>
        </div>

        {/* Loading and Error check */}
        {loading && (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '60px 0', gap: '8px' }}>
            <span>Retrieving technical competencies...</span>
          </div>
        )}

        {!loading && error && (
          <div className="glass" style={{
            padding: '20px',
            borderRadius: 'var(--border-radius-sm)',
            textAlign: 'center',
            maxWidth: '400px',
            margin: '0 auto',
            borderLeft: '4px solid hsl(0, 100%, 50%)'
          }}>
            <p style={{ color: 'red' }}>⚠️ {error}</p>
          </div>
        )}

        {/* Group lists */}
        {!loading && !error && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '40px'
          }}>
            {categories.map((category) => (
              <div key={category} className="glass" style={{
                padding: '30px',
                borderRadius: 'var(--border-radius-md)',
                boxShadow: 'var(--card-shadow)',
                display: 'flex',
                flexDirection: 'column',
                gap: '24px'
              }}>
                {/* Category Header */}
                <h3 style={{
                  fontSize: '1.4rem',
                  fontWeight: 700,
                  borderBottom: '1px solid hsl(var(--border-color))',
                  paddingBottom: '12px',
                  color: 'hsl(var(--accent-secondary))'
                }}>
                  {category} Stack
                </h3>

                {/* Skills list inside category */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  {groupedSkills[category]?.length > 0 ? (
                    groupedSkills[category].map((skill) => (
                      <div key={skill.id} style={{ display: 'flex', flexDirection: 'column' }} className="skill-item">
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <SkillIcon name={skill.icon} />
                            <span style={{ fontWeight: 600, fontSize: '1rem' }}>{skill.name}</span>
                          </div>
                          <span style={{
                            fontSize: '0.8rem',
                            color: 'hsl(var(--text-secondary))',
                            fontWeight: 500
                          }}>
                            {['Beginner', 'Familiar', 'Intermediate', 'Advanced', 'Expert'][skill.proficiency - 1]}
                          </span>
                        </div>
                        {renderProficiencyMeter(skill.proficiency)}
                      </div>
                    ))
                  ) : (
                    <p style={{ fontSize: '0.9rem', color: 'hsl(var(--text-secondary))', fontStyle: 'italic' }}>
                      No skills added in this category.
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <style>{`
        .skill-item {
          transition: transform 0.2s ease;
        }
        .skill-item:hover {
          transform: translateX(4px);
        }
      `}</style>
    </section>
  );
};

export default Skills;
