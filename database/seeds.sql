-- Seed data for Personal Portfolio

-- Seed Skills
INSERT INTO skills (name, category, proficiency, icon) VALUES
('React.js', 'Frontend', 5, 'React'),
('JavaScript (ES6+)', 'Frontend', 5, 'Code'),
('HTML5 & CSS3', 'Frontend', 5, 'Layout'),
('Node.js', 'Backend', 4, 'Server'),
('Express.js', 'Backend', 4, 'Terminal'),
('PostgreSQL', 'Backend', 4, 'Database'),
('Git & GitHub', 'Tools', 4, 'GitBranch'),
('REST APIs', 'Backend', 5, 'Cpu'),
('Docker', 'Tools', 3, 'Container'),
('TypeScript', 'Frontend', 4, 'Shield');

-- Seed Projects
INSERT INTO projects (title, description, tech_stack, live_url, github_url, image_url, featured) VALUES
(
    'CloudSphere SaaS Dashboard',
    'A real-time analytics dashboard for monitoring cloud infrastructures. Features detailed chart visualisations, server health metrics, rate limits alert triggers, and dark mode configuration.',
    ARRAY['React.js', 'Node.js', 'Express.js', 'PostgreSQL', 'Chart.js'],
    'https://cloudsphere-demo.netlify.app',
    'https://github.com/developer/cloudsphere',
    'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    true
),
(
    'DevLink Social Platform',
    'An interactive developer-centric microblogging and collaboration network. Users can share short code snippets, connect over repositories, and join discussions based on technology tags.',
    ARRAY['React.js', 'TypeScript', 'Node.js', 'PostgreSQL'],
    'https://devlink-demo.netlify.app',
    'https://github.com/developer/devlink',
    'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80',
    true
),
(
    'AI Content Generator',
    'A lightweight SaaS web app leveraging large language model APIs to automatically draft blog summaries, draft email templates, and format structural Markdown content.',
    ARRAY['React.js', 'Express.js', 'OpenAI API', 'CSS3'],
    'https://ai-scribe.netlify.app',
    'https://github.com/developer/ai-scribe',
    'https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&w=800&q=80',
    false
);

-- Seed Blog Posts
INSERT INTO posts (title, slug, summary, content) VALUES
(
    'Mastering State Management in React 19',
    'mastering-state-management-react-19',
    'An in-depth analysis of the new React 19 features, including the use() hook, Server Actions, and simplified state patterns.',
    '# Mastering State Management in React 19

React 19 introduces several revolutionary paradigms that fundamentally shift how we handle application state, async operations, and database interactions.

## The New `use` Hook

One of the most exciting additions is the dynamic `use` hook. Unlike traditional React hooks, `use` can be called conditionally or inside loops!

```javascript
import { use } from ''react'';

function WeatherWidget({ weatherPromise }) {
  const data = use(weatherPromise);
  return <p>Current temperature is {data.temp}°C</p>;
}
```

## Form Actions

Managing loading states, errors, and submissions manually is now a thing of the past. With native Form Actions, form handling becomes declarative:

*   **Automatic pending state tracking** via standard form submission transition.
*   **Simple error boundaries** to catch and recover from server action failures.
*   **Optimistic updates** to make UI react instantaneously before network response.

Let us embrace these features to construct snappy, reliable, and exceptionally responsive portfolios!'
),
(
    'Building Scalable RESTful Backends with Node & PG Pool',
    'building-scalable-backends-node-pg',
    'Best practices for configuring robust connection pooling, transaction safety, and security headers in Express.js backends.',
    '# Building Scalable RESTful Backends with Node & PG Pool

When building full-stack Node.js platforms, database connectivity is often the most critical performance bottleneck. Let us talk about pool performance and architecture.

## Why Use Connection Pools?

Opening a new database connection for every single HTTP request is incredibly slow. Instead, we use `pg.Pool` which maintains a set of hot, open database connections ready for immediate query execution.

```javascript
const { Pool } = require(''pg'');
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  max: 20, // Max concurrent database connections
  idleTimeoutMillis: 30000
});
```

## Key Security Checklist

1.  **Always Parameterise Queries**: Never concatenate strings to build SQL (`SELECT * FROM users WHERE id = $1` instead of `${id}`).
2.  **CORS & Helmet**: Protect HTTP responses using security middleware.
3.  **Validate Input Data**: Prevent bad payloads from consuming DB cycles.
'
);
