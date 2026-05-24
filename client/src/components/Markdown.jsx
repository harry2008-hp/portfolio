import React from 'react';

export const parseMarkdown = (markdown) => {
  if (!markdown) return '';
  let html = markdown;

  // Escape HTML entities to prevent basic XSS
  html = html
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  // Code Blocks: ```code```
  html = html.replace(/```(?:[a-zA-Z0-9]+)?([\s\S]*?)```/g, (match, code) => {
    return `<pre style="background: hsl(var(--border-color) / 0.4); padding: 16px; border-radius: 8px; font-family: monospace; overflow-x: auto; margin: 20px 0; border: 1px solid hsl(var(--border-color)); font-size: 0.9rem; line-height: 1.5; color: hsl(var(--text-primary));"><code>${code.trim()}</code></pre>`;
  });

  // Inline code: `code`
  html = html.replace(/`([^`\n]+)`/g, '<code style="background: hsl(var(--border-color) / 0.5); padding: 2px 6px; border-radius: 4px; font-family: monospace; font-size: 0.9em; color: hsl(var(--accent-secondary));">$1</code>');

  // Headings
  html = html.replace(/^### (.*$)/gim, '<h3 style="font-size: 1.3rem; margin: 24px 0 12px 0; font-weight: 700; font-family: var(--font-heading);">$1</h3>');
  html = html.replace(/^## (.*$)/gim, '<h2 style="font-size: 1.6rem; margin: 28px 0 16px 0; font-weight: 700; font-family: var(--font-heading); border-bottom: 1px solid hsl(var(--border-color)); padding-bottom: 8px;">$1</h2>');
  html = html.replace(/^# (.*$)/gim, '<h1 style="font-size: 2.2rem; margin: 32px 0 20px 0; font-weight: 800; font-family: var(--font-heading);">$1</h1>');

  // Bold: **text**
  html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');

  // Lists: * item
  html = html.replace(/^\* (.*$)/gim, '<li style="margin-left: 24px; margin-bottom: 8px; color: hsl(var(--text-primary));">$1</li>');

  // Links: [text](url)
  html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer" style="color: hsl(var(--accent)); text-decoration: underline;">$1</a>');

  // Format paragraphs
  const blocks = html.split(/\n{2,}/);
  html = blocks.map(block => {
    const trimmed = block.trim();
    if (!trimmed) return '';
    // Skip wrapping if it is already a block tag
    if (trimmed.startsWith('<pre') || trimmed.startsWith('<h') || trimmed.startsWith('<li')) {
      return trimmed;
    }
    return `<p style="margin-bottom: 18px; line-height: 1.7; font-size: 1.05rem; color: hsl(var(--text-secondary));">${trimmed.replace(/\n/g, '<br />')}</p>`;
  }).join('\n');

  return html;
};

const Markdown = ({ content }) => {
  const renderedHtml = parseMarkdown(content);
  return (
    <div 
      className="markdown-body"
      dangerouslySetInnerHTML={{ __html: renderedHtml }} 
    />
  );
};

export default Markdown;
