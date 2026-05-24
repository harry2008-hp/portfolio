const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '..', 'data');
const DATA_FILE = path.join(DATA_DIR, 'db_fallback.json');

// Helper to seed initial data in JSON fallback
const getInitialData = () => ({
  skills: [
    { id: 1, name: 'React.js', category: 'Frontend', proficiency: 5, icon: 'React' },
    { id: 2, name: 'JavaScript (ES6+)', category: 'Frontend', proficiency: 5, icon: 'Code' },
    { id: 3, name: 'HTML5 & CSS3', category: 'Frontend', proficiency: 5, icon: 'Layout' },
    { id: 4, name: 'Node.js', category: 'Backend', proficiency: 4, icon: 'Server' },
    { id: 5, name: 'Express.js', category: 'Backend', proficiency: 4, icon: 'Terminal' },
    { id: 6, name: 'PostgreSQL', category: 'Backend', proficiency: 4, icon: 'Database' },
    { id: 7, name: 'Git & GitHub', category: 'Tools', proficiency: 4, icon: 'GitBranch' },
    { id: 8, name: 'REST APIs', category: 'Backend', proficiency: 5, icon: 'Cpu' },
    { id: 9, name: 'Docker', category: 'Tools', proficiency: 3, icon: 'Container' },
    { id: 10, name: 'TypeScript', category: 'Frontend', proficiency: 4, icon: 'Shield' }
  ],
  projects: [
    {
      id: 1,
      title: 'CloudSphere SaaS Dashboard',
      description: 'A real-time analytics dashboard for monitoring cloud infrastructures. Features detailed chart visualisations, server health metrics, rate limits alert triggers, and dark mode configuration.',
      tech_stack: ['React.js', 'Node.js', 'Express.js', 'PostgreSQL', 'Chart.js'],
      live_url: 'https://cloudsphere-demo.netlify.app',
      github_url: 'https://github.com/developer/cloudsphere',
      image_url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
      featured: true,
      created_at: new Date().toISOString()
    },
    {
      id: 2,
      title: 'DevLink Social Platform',
      description: 'An interactive developer-centric microblogging and collaboration network. Users can share short code snippets, connect over repositories, and join discussions based on technology tags.',
      tech_stack: ['React.js', 'TypeScript', 'Node.js', 'PostgreSQL'],
      live_url: 'https://devlink-demo.netlify.app',
      github_url: 'https://github.com/developer/devlink',
      image_url: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80',
      featured: true,
      created_at: new Date().toISOString()
    },
    {
      id: 3,
      title: 'AI Content Generator',
      description: 'A lightweight SaaS web app leveraging large language model APIs to automatically draft blog summaries, draft email templates, and format structural Markdown content.',
      tech_stack: ['React.js', 'Express.js', 'OpenAI API', 'CSS3'],
      live_url: 'https://ai-scribe.netlify.app',
      github_url: 'https://github.com/developer/ai-scribe',
      image_url: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=800&q=80',
      featured: false,
      created_at: new Date().toISOString()
    }
  ],
  posts: [
    {
      id: 1,
      title: 'Mastering State Management in React 19',
      slug: 'mastering-state-management-react-19',
      summary: 'An in-depth analysis of the new React 19 features, including the use() hook, Server Actions, and simplified state patterns.',
      content: `# Mastering State Management in React 19\n\nReact 19 introduces several revolutionary paradigms that fundamentally shift how we handle application state, async operations, and database interactions.\n\n## The New \`use\` Hook\n\nOne of the most exciting additions is the dynamic \`use\` hook. Unlike traditional React hooks, \`use\` can be called conditionally or inside loops!\n\n\`\`\`javascript\nimport { use } from 'react';\n\nfunction WeatherWidget({ weatherPromise }) {\n  const data = use(weatherPromise);\n  return <p>Current temperature is {data.temp}°C</p>;\n}\n\`\`\`\n\n## Form Actions\n\nManaging loading states, errors, and submissions manually is now a thing of the past. With native Form Actions, form handling becomes declarative:\n\n*   **Automatic pending state tracking** via standard form submission transition.\n*   **Simple error boundaries** to catch and recover from server action failures.\n*   **Optimistic updates** to make UI react instantaneously before network response.\n\nLet us embrace these features to construct snappy, reliable, and exceptionally responsive portfolios!`,
      published_at: new Date().toISOString()
    },
    {
      id: 2,
      title: 'Building Scalable RESTful Backends with Node & PG Pool',
      slug: 'building-scalable-backends-node-pg',
      summary: 'Best practices for configuring robust connection pooling, transaction safety, and security headers in Express.js backends.',
      content: `# Building Scalable RESTful Backends with Node & PG Pool\n\nWhen building full-stack Node.js platforms, database connectivity is often the most critical performance bottleneck. Let us talk about pool performance and architecture.\n\n## Why Use Connection Pools?\n\nOpening a new database connection for every single HTTP request is incredibly slow. Instead, we use \`pg.Pool\` which maintains a set of hot, open database connections ready for immediate query execution.\n\n\`\`\`javascript\nconst { Pool } = require('pg');\nconst pool = new Pool({\n  connectionString: process.env.DATABASE_URL,\n  max: 20, // Max concurrent database connections\n  idleTimeoutMillis: 30000\n});\n\`\`\`\n\n## Key Security Checklist\n\n1.  **Always Parameterise Queries**: Never concatenate strings to build SQL (\`SELECT * FROM users WHERE id = $1\` instead of \`\${id}\`).\n2.  **CORS & Helmet**: Protect HTTP responses using security middleware.\n3.  **Validate Input Data**: Prevent bad payloads from consuming DB cycles.`,
      published_at: new Date().toISOString()
    }
  ],
  messages: []
});

class MockDatabase {
  constructor() {
    this.init();
  }

  init() {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(DATA_FILE)) {
      fs.writeFileSync(DATA_FILE, JSON.stringify(getInitialData(), null, 2), 'utf-8');
      console.log('Mock database seeded and saved at:', DATA_FILE);
    }
  }

  read() {
    try {
      const content = fs.readFileSync(DATA_FILE, 'utf-8');
      return JSON.parse(content);
    } catch (err) {
      console.error('Error reading mock database:', err);
      return getInitialData();
    }
  }

  write(data) {
    try {
      fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf-8');
    } catch (err) {
      console.error('Error writing mock database:', err);
    }
  }

  async query(sql, params = []) {
    const data = this.read();
    const sqlClean = sql.replace(/\s+/g, ' ').trim();

    // 1. SELECT projects
    if (sqlClean.match(/SELECT \* FROM projects/i)) {
      let rows = [...data.projects];
      // Sort featured first, then created_at desc
      rows.sort((a, b) => {
        if (a.featured !== b.featured) {
          return a.featured ? -1 : 1;
        }
        return new Date(b.created_at) - new Date(a.created_at);
      });
      return { rows };
    }

    // 2. INSERT projects
    if (sqlClean.match(/INSERT INTO projects/i)) {
      const [title, description, tech_stack, live_url, github_url, image_url, featured] = params;
      const newProject = {
        id: data.projects.length > 0 ? Math.max(...data.projects.map(p => p.id)) + 1 : 1,
        title,
        description,
        tech_stack: Array.isArray(tech_stack) ? tech_stack : [],
        live_url: live_url || '',
        github_url: github_url || '',
        image_url: image_url || '',
        featured: featured === true || featured === 'true',
        created_at: new Date().toISOString()
      };
      data.projects.push(newProject);
      this.write(data);
      return { rows: [newProject] };
    }

    // 3. UPDATE projects
    if (sqlClean.match(/UPDATE projects SET/i)) {
      const [title, description, tech_stack, live_url, github_url, image_url, featured, id] = params;
      const index = data.projects.findIndex(p => p.id === parseInt(id));
      if (index === -1) {
        return { rows: [] };
      }
      const updatedProject = {
        ...data.projects[index],
        title,
        description,
        tech_stack: Array.isArray(tech_stack) ? tech_stack : [],
        live_url: live_url || '',
        github_url: github_url || '',
        image_url: image_url || '',
        featured: featured === true || featured === 'true'
      };
      data.projects[index] = updatedProject;
      this.write(data);
      return { rows: [updatedProject] };
    }

    // 4. DELETE projects
    if (sqlClean.match(/DELETE FROM projects WHERE id =/i)) {
      const id = params[0];
      const index = data.projects.findIndex(p => p.id === parseInt(id));
      if (index === -1) {
        return { rows: [] };
      }
      const deleted = data.projects.splice(index, 1);
      this.write(data);
      return { rows: deleted };
    }

    // 5. SELECT skills
    if (sqlClean.match(/SELECT \* FROM skills/i)) {
      return { rows: data.skills };
    }

    // 6. INSERT contact message
    if (sqlClean.match(/INSERT INTO messages/i)) {
      const [name, email, message] = params;
      const newMessage = {
        id: data.messages.length > 0 ? Math.max(...data.messages.map(m => m.id)) + 1 : 1,
        name,
        email,
        message,
        created_at: new Date().toISOString()
      };
      data.messages.push(newMessage);
      this.write(data);
      return { rows: [newMessage] };
    }

    // 7. SELECT messages (for admin monitoring)
    if (sqlClean.match(/SELECT \* FROM messages/i)) {
      const rows = [...data.messages].sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
      return { rows };
    }

    // 8. SELECT blog posts
    if (sqlClean.match(/SELECT \* FROM posts/i)) {
      // Check if querying single post by slug
      if (sqlClean.includes('slug =')) {
        const slug = params[0];
        const post = data.posts.find(p => p.slug === slug);
        return { rows: post ? [post] : [] };
      }
      // Return list ordered by published_at desc
      const rows = [...data.posts].sort((a, b) => new Date(b.published_at) - new Date(a.published_at));
      return { rows };
    }

    // 9. INSERT blog posts
    if (sqlClean.match(/INSERT INTO posts/i)) {
      const [title, slug, summary, content] = params;
      const newPost = {
        id: data.posts.length > 0 ? Math.max(...data.posts.map(p => p.id)) + 1 : 1,
        title,
        slug,
        summary,
        content,
        published_at: new Date().toISOString()
      };
      data.posts.push(newPost);
      this.write(data);
      return { rows: [newPost] };
    }

    // Default empty return
    return { rows: [] };
  }
}

module.exports = new MockDatabase();
