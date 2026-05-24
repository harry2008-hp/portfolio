import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Projects from './pages/Projects';
import Skills from './pages/Skills';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import Contact from './pages/Contact';

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [selectedPostSlug, setSelectedPostSlug] = useState(null);

  // Scroll spy to highlight active section in Navbar
  useEffect(() => {
    const handleScroll = () => {
      // Don't trace sections if inside isolated admin/blog views
      if (['admin', 'admin-login', 'blog-post'].includes(activeSection)) return;

      const sections = ['home', 'projects', 'skills', 'blog', 'contact'];
      const scrollPosition = window.scrollY + 120;

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;

          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeSection]);

  const renderContent = () => {
    switch (activeSection) {
      case 'admin':
        return <AdminDashboard setActiveSection={setActiveSection} />;
      case 'admin-login':
        return <AdminLogin setActiveSection={setActiveSection} />;
      case 'blog-post':
        return <BlogPost slug={selectedPostSlug} setActiveSection={setActiveSection} />;
      default:
        return (
          <>
            <Home setActiveSection={setActiveSection} />
            <Projects />
            <Skills />
            <Blog setActiveSection={setActiveSection} setSelectedPostSlug={setSelectedPostSlug} />
            <Contact />
          </>
        );
    }
  };

  const isMainLayout = !['admin', 'admin-login', 'blog-post'].includes(activeSection);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {/* Header Sticky Navigation */}
      <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />

      {/* Main Section Views */}
      <main style={{ flexGrow: 1 }}>
        {renderContent()}
      </main>

      {/* Footer Navigation */}
      <Footer setActiveSection={setActiveSection} />
    </div>
  );
}

export default App;
