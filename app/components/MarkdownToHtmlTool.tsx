'use client';
import { useState } from 'react';

export default function MarkdownToHtmlTool() {
  const [markdown, setMarkdown] = useState('');
  const [html, setHtml] = useState('');

  const convertToHtml = () => {
    let result = markdown;
    
    // Headers
    result = result.replace(/^### (.*$)/gim, '<h3>$1</h3>');
    result = result.replace(/^## (.*$)/gim, '<h2>$1</h2>');
    result = result.replace(/^# (.*$)/gim, '<h1>$1</h1>');
    
    // Bold
    result = result.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    result = result.replace(/__(.+?)__/g, '<strong>$1</strong>');
    
    // Italic
    result = result.replace(/\*(.+?)\*/g, '<em>$1</em>');
    result = result.replace(/_(.+?)_/g, '<em>$1</em>');
    
    // Links
    result = result.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
    
    // Images
    result = result.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img src="$2" alt="$1" />');
    
    // Code blocks
    result = result.replace(/```([^`]+)```/g, '<pre><code>$1</code></pre>');
    
    // Inline code
    result = result.replace(/`([^`]+)`/g, '<code>$1</code>');
    
    // Lists
    result = result.replace(/^\* (.+)$/gim, '<li>$1</li>');
    result = result.replace(/^- (.+)$/gim, '<li>$1</li>');
    result = result.replace(/(<li>[\s\S]*<\/li>)/g, '<ul>$1</ul>');
    
    // Blockquotes
    result = result.replace(/^> (.+)$/gim, '<blockquote>$1</blockquote>');
    
    // Line breaks
    result = result.replace(/\n\n/g, '</p><p>');
    result = '<p>' + result + '</p>';
    
    // Clean up
    result = result.replace(/<p><h/g, '<h');
    result = result.replace(/<\/h([1-6])><\/p>/g, '</h$1>');
    result = result.replace(/<p><ul>/g, '<ul>');
    result = result.replace(/<\/ul><\/p>/g, '</ul>');
    result = result.replace(/<p><blockquote>/g, '<blockquote>');
    result = result.replace(/<\/blockquote><\/p>/g, '</blockquote>');
    result = result.replace(/<p><pre>/g, '<pre>');
    result = result.replace(/<\/pre><\/p>/g, '</pre>');
    
    setHtml(result);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(html);
  };

  const loadSample = () => {
    const sample = `# Markdown to HTML

## Features

This is a **simple** markdown converter that supports:

- Headers
- **Bold** and *italic* text
- [Links](https://example.com)
- \`Inline code\`
- Lists

### Code Example

\`\`\`
function hello() {
  console.log("Hello World");
}
\`\`\`

> This is a blockquote`;
    setMarkdown(sample);
  };

  return (
    <section className="glass-panel p-6 sm:p-10">
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-3">
          <p className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-slate-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400"></span>Browser based
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">Markdown to HTML Converter</h1>
          <p className="max-w-2xl text-lg leading-relaxed text-slate-300">Convert Markdown syntax to HTML markup instantly. Support for headers, lists, links, code blocks, and more.</p>
        </div>
        
        <button onClick={loadSample} className="w-fit rounded-lg border border-white/10 bg-slate-900/40 px-4 py-2 text-sm text-slate-300 transition hover:bg-slate-900/60">
          Load Sample
        </button>

        <div className="grid gap-4 lg:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">Markdown Input</label>
            <textarea value={markdown} onChange={(e) => setMarkdown(e.target.value)} placeholder="# Enter your markdown here..." className="w-full rounded-xl border border-white/10 bg-slate-900/40 px-4 py-3 font-mono text-sm text-white placeholder-slate-500 focus:border-cyan-400/60 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 min-h-[400px]"/>
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">HTML Output</label>
            <div className="relative">
              <textarea value={html} readOnly placeholder="HTML will appear here..." className="w-full rounded-xl border border-white/10 bg-slate-900/40 px-4 py-3 font-mono text-sm text-white placeholder-slate-500 min-h-[400px]"/>
              {html && (
                <button onClick={copyToClipboard} className="absolute right-2 top-2 rounded-lg border border-white/10 bg-slate-900/60 px-3 py-1 text-xs text-slate-300 transition hover:bg-slate-900/80">
                  Copy
                </button>
              )}
            </div>
          </div>
        </div>

        <button onClick={convertToHtml} disabled={!markdown} className="w-full rounded-full bg-gradient-to-r from-cyan-500 to-fuchsia-500 px-8 py-3 font-semibold uppercase tracking-wide text-white transition hover:opacity-90 disabled:opacity-50">
          Convert to HTML
        </button>
        
        {html && (
          <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-6">
            <h3 className="mb-4 text-sm font-medium text-slate-300">Preview</h3>
            <div className="prose prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: html }} />
          </div>
        )}
      </div>
    </section>
  );
}
