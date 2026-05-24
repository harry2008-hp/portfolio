import React, { useEffect, useState } from 'react';
import GithubActivity from '../components/GithubActivity';
import { ArrowRight, Download, Terminal, Code, Sparkles } from 'lucide-react';

const Home = ({ setActiveSection }) => {
  const [typedText, setTypedText] = useState('');
  const fullText = 'Full-Stack Software Engineer';

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setTypedText((prev) => prev + fullText.charAt(index));
      index++;
      if (index >= fullText.length) {
        clearInterval(interval);
      }
    }, 80);

    return () => clearInterval(interval);
  }, []);

  const handleScrollTo = (id) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="section" style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      paddingTop: '120px',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Background Ambient Glows */}
      <div style={{
        position: 'absolute',
        top: '20%',
        right: '10%',
        width: '350px',
        height: '350px',
        background: 'radial-gradient(circle, hsl(var(--accent) / 0.15) 0%, transparent 70%)',
        borderRadius: '50%',
        zIndex: -1,
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute',
        bottom: '15%',
        left: '5%',
        width: '300px',
        height: '300px',
        background: 'radial-gradient(circle, hsl(var(--accent-secondary) / 0.1) 0%, transparent 70%)',
        borderRadius: '50%',
        zIndex: -1,
        pointerEvents: 'none',
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          {/* Greetings Pill */}
          <div className="glass animate-fade-in" style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '6px 16px',
            borderRadius: '100px',
            fontSize: '0.85rem',
            fontWeight: 500,
            color: 'hsl(var(--accent))',
            marginBottom: '24px',
            border: '1px solid hsl(var(--accent) / 0.2)'
          }}>
            <Sparkles size={14} />
            <span>Available for new opportunities</span>
          </div>

          {/* Headline */}
          <h1 className="animate-fade-in-up" style={{
            fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
            lineHeight: 1.1,
            fontWeight: 800,
            marginBottom: '16px',
            letterSpacing: '-0.03em'
          }}>
            Hi, I'm <span style={{
              background: 'linear-gradient(135deg, hsl(var(--accent)), hsl(var(--accent-secondary)))',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>Alex Mercer</span>
          </h1>

          {/* Subheading / Typed Text */}
          <h2 className="animate-fade-in" style={{
            fontSize: 'clamp(1.25rem, 3vw, 1.8rem)',
            fontWeight: 500,
            color: 'hsl(var(--text-secondary))',
            marginBottom: '24px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontFamily: 'var(--font-heading)'
          }}>
            <Code size={22} style={{ color: 'hsl(var(--accent))' }} />
            <span>{typedText}</span>
            <span style={{
              display: 'inline-block',
              width: '2px',
              height: '1.2em',
              backgroundColor: 'hsl(var(--accent))',
              marginLeft: '2px',
              animation: 'fadeIn 0.6s infinite alternate'
            }} />
          </h2>

          {/* Body Paragraph */}
          <p className="animate-fade-in" style={{
            fontSize: '1.1rem',
            color: 'hsl(var(--text-secondary))',
            marginBottom: '40px',
            maxWidth: '650px',
            lineHeight: 1.7
          }}>
            I specialize in crafting exceptionally designed, premium full-stack web applications.
            Blending robust Node.js backend logic with rich, beautifully animated React user interfaces to solve complex problems.
          </p>

          {/* Buttons CTA Grid */}
          <div className="animate-fade-in" style={{
            display: 'flex',
            gap: '16px',
            flexWrap: 'wrap',
            marginBottom: '64px'
          }}>
            <button
              onClick={() => handleScrollTo('projects')}
              className="btn btn-primary"
              style={{ gap: '8px' }}
            >
              <span>View Projects</span>
              <ArrowRight size={16} />
            </button>

            <button
              onClick={() => handleScrollTo('contact')}
              className="btn btn-secondary"
            >
              Let's Connect
            </button>

            {/* Resume Download Button */}
            <a
              href="/resume.pdf"
              download="Alex_Mercer_Resume.pdf"
              className="btn"
              style={{
                backgroundColor: 'hsl(var(--border-color) / 0.4)',
                color: 'hsl(var(--text-primary))',
                border: '1px solid hsl(var(--border-color))',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px'
              }}
              title="Download Software Engineer Resume PDF"
            >
              <Download size={16} />
              <span>Download CV</span>
            </a>
          </div>
        </div>

        {/* GitHub activity section */}
        <GithubActivity />
      </div>
    </section>
  );
};

export default Home;
