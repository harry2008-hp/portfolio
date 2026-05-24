const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const getHeaders = (token) => {
  const headers = { 'Content-Type': 'application/json' };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
};

// Projects REST operations
export const fetchProjects = async () => {
  const res = await fetch(`${API_URL}/projects`);
  if (!res.ok) throw new Error('Failed to fetch projects');
  return res.json();
};

export const createProject = async (projectData, token) => {
  const res = await fetch(`${API_URL}/projects`, {
    method: 'POST',
    headers: getHeaders(token),
    body: JSON.stringify(projectData)
  });
  if (!res.ok) {
    const errorData = await res.json();
    throw new Error(errorData.message || 'Failed to create project');
  }
  return res.json();
};

export const updateProject = async (id, projectData, token) => {
  const res = await fetch(`${API_URL}/projects/${id}`, {
    method: 'PUT',
    headers: getHeaders(token),
    body: JSON.stringify(projectData)
  });
  if (!res.ok) {
    const errorData = await res.json();
    throw new Error(errorData.message || 'Failed to update project');
  }
  return res.json();
};

export const deleteProject = async (id, token) => {
  const res = await fetch(`${API_URL}/projects/${id}`, {
    method: 'DELETE',
    headers: getHeaders(token)
  });
  if (!res.ok) {
    const errorData = await res.json();
    throw new Error(errorData.message || 'Failed to delete project');
  }
  return res.json();
};

// Skills REST operations
export const fetchSkills = async () => {
  const res = await fetch(`${API_URL}/skills`);
  if (!res.ok) throw new Error('Failed to fetch skills');
  return res.json();
};

// Contact Form REST operations
export const submitContactForm = async (contactData) => {
  const res = await fetch(`${API_URL}/contact`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify(contactData)
  });
  if (!res.ok) {
    const errorData = await res.json();
    throw new Error(errorData.message || 'Failed to submit contact form');
  }
  return res.json();
};

export const fetchMessages = async (token) => {
  const res = await fetch(`${API_URL}/contact`, {
    method: 'GET',
    headers: getHeaders(token)
  });
  if (!res.ok) throw new Error('Failed to fetch contact messages');
  return res.json();
};

// Blog REST operations
export const fetchPosts = async () => {
  const res = await fetch(`${API_URL}/posts`);
  if (!res.ok) throw new Error('Failed to fetch posts');
  return res.json();
};

export const fetchPostBySlug = async (slug) => {
  const res = await fetch(`${API_URL}/posts/${slug}`);
  if (!res.ok) throw new Error('Failed to fetch blog post');
  return res.json();
};

export const createPost = async (postData, token) => {
  const res = await fetch(`${API_URL}/posts`, {
    method: 'POST',
    headers: getHeaders(token),
    body: JSON.stringify(postData)
  });
  if (!res.ok) {
    const errorData = await res.json();
    throw new Error(errorData.message || 'Failed to create blog post');
  }
  return res.json();
};
