import type { Metadata } from 'next';
import MarkdownToHtmlTool from './components/MarkdownToHtmlTool';

export const metadata: Metadata = {
  title: 'Markdown to HTML Converter — Convert Markdown to HTML Online',
  description: 'Convert Markdown syntax to HTML markup instantly. Support for headers, lists, links, code blocks, bold, italic, and more.',
  keywords: 'markdown to html, markdown converter, html converter, markdown parser, md to html',
};

const featurePillars = [
  { title: 'Full syntax support', description: 'Convert headers, lists, links, code blocks, bold, italic, and blockquotes.' },
  { title: 'Live preview', description: 'See how your HTML renders in real-time with the built-in preview.' },
  { title: 'Privacy-first', description: 'All conversion happens in your browser. Your content never leaves your device.' },
];

const seoContent = [
  {
    title: 'Why convert Markdown to HTML',
    body: [
      'Markdown is a lightweight markup language designed for easy writing and reading. HTML is the standard markup language for web pages. Converting Markdown to HTML enables content written in simple Markdown syntax to display on websites and web applications.',
      'Content creators write in Markdown for its simplicity. Markdown uses plain text formatting that is intuitive and fast to type. Headers use hash symbols, bold uses asterisks, and links use brackets. This simplicity makes writing documentation, blog posts, and README files efficient.',
      'Static site generators and content management systems often accept Markdown input. Jekyll, Hugo, and Gatsby convert Markdown to HTML during build processes. Understanding this conversion helps developers customize output and troubleshoot rendering issues.',
      'GitHub, Reddit, and Stack Overflow use Markdown for user content. These platforms convert Markdown to HTML for display. Learning Markdown-to-HTML conversion helps users format posts correctly and understand how their content will appear.',
      'Documentation tools rely on Markdown-to-HTML conversion. Technical writers create documentation in Markdown for version control and collaboration. The documentation system converts Markdown to HTML for web publication. This workflow separates content creation from presentation.',
    ],
  },
  {
    title: 'Understanding Markdown syntax',
    body: [
      'Headers in Markdown use hash symbols. One hash creates an H1, two hashes create an H2, and so on up to H6. This simple syntax converts to HTML header tags. Markdown headers are more readable than HTML tags in source files.',
      'Emphasis uses asterisks or underscores. Single asterisks create italic text, double asterisks create bold text. Markdown emphasis is easier to type and read than HTML strong and em tags. This readability makes Markdown popular for writing.',
      'Links use bracket and parenthesis syntax. Link text goes in square brackets, the URL goes in parentheses. This format is more compact than HTML anchor tags. Markdown links are easier to edit and maintain in source files.',
      'Lists use asterisks, hyphens, or numbers. Unordered lists start lines with asterisks or hyphens. Ordered lists use numbers followed by periods. Markdown lists convert to HTML ul and ol tags with proper nesting.',
      'Code blocks use backticks or indentation. Inline code uses single backticks. Code blocks use triple backticks or four-space indentation. Markdown code formatting converts to HTML code and pre tags for proper display.',
    ],
  },
  {
    title: 'Common Markdown to HTML use cases',
    body: [
      'Blog post creation uses Markdown-to-HTML conversion. Writers draft posts in Markdown for clean, distraction-free writing. The blogging platform converts Markdown to HTML for publication. Using a [Markdown to HTML] converter helps preview how posts will appear.',
      'README file generation requires HTML output. GitHub displays README files as HTML. Developers write README files in Markdown for simplicity. Converting to HTML shows exactly how GitHub will render the documentation.',
      'Email newsletter creation benefits from Markdown. Writers compose newsletters in Markdown for speed. Email platforms require HTML for formatting. Converting Markdown to HTML prepares content for email distribution.',
      'Content migration projects need format conversion. Moving content from Markdown-based systems to HTML-based systems requires conversion. Batch converting Markdown files to HTML enables platform migrations.',
      'Documentation publishing uses Markdown source files. Technical documentation starts as Markdown for easy editing. Publishing systems convert Markdown to HTML for web display. Testing conversion locally ensures proper formatting before publication.',
    ],
  },
  {
    title: 'Best practices for Markdown to HTML conversion',
    body: [
      'Use consistent Markdown syntax. Different Markdown flavors have slight variations. Stick to common syntax supported by most converters. This ensures consistent HTML output across different tools.',
      'Test converted HTML before publishing. Markdown converters may handle edge cases differently. Preview HTML output to verify formatting matches expectations. Check that links work and code blocks display correctly.',
      'Escape special characters when needed. Some characters have special meaning in Markdown. Use backslashes to escape characters that should display literally. This prevents unintended formatting in HTML output.',
      'Validate HTML output for accessibility. Ensure converted HTML uses semantic tags correctly. Check that images have alt text and links have descriptive text. Accessible HTML improves usability for all users.',
      'Keep Markdown source files organized. Use clear file naming and folder structure. Maintain Markdown sources even after conversion to HTML. This enables easy updates and reconversion when needed.',
    ],
  },
];

const faqs = [
  { question: 'What Markdown syntax is supported?', answer: 'This converter supports headers, bold, italic, links, images, code blocks, inline code, lists, and blockquotes. Most common Markdown syntax converts correctly.' },
  { question: 'Can I convert HTML back to Markdown?', answer: 'This tool only converts Markdown to HTML. For HTML to Markdown conversion, you need a different tool designed for reverse conversion.' },
  { question: 'Is the HTML output valid?', answer: 'The converter generates standard HTML tags. For production use, validate output with HTML validators and test in target environments.' },
  { question: 'Does this support GitHub Flavored Markdown?', answer: 'This converter supports basic Markdown syntax. Some GitHub-specific features like task lists and tables may not convert correctly.' },
];

export default function Home() {
  return (
    <div className="bg-grid-slate min-h-screen">
      <header className="border-b border-white/10 bg-slate-950/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex flex-col gap-1">
            <a className="text-2xl font-semibold tracking-tight text-white" href="/">Markdown to HTML Converter</a>
            <p className="text-sm text-slate-400">Convert Markdown to HTML</p>
          </div>
          <nav className="flex items-center gap-4 text-sm text-slate-300">
            <a className="transition hover:text-white" href="/">Home</a>
            <a className="transition hover:text-white" href="mailto:support@lightning.studio">Support</a>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-6 py-12 sm:py-16">
        <MarkdownToHtmlTool />
        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {featurePillars.map((pillar) => (
            <div key={pillar.title} className="rounded-2xl border border-white/10 bg-slate-900/40 p-6">
              <h3 className="mb-2 text-lg font-semibold text-white">{pillar.title}</h3>
              <p className="text-sm leading-relaxed text-slate-300">{pillar.description}</p>
            </div>
          ))}
        </div>
        <div className="mt-16 space-y-12">
          <h2 className="text-3xl font-semibold text-white">In-depth guide</h2>
          {seoContent.map((section) => (
            <div key={section.title}>
              <h3 className="mb-4 text-xl font-semibold text-white">{section.title}</h3>
              <div className="space-y-4">
                {section.body.map((paragraph, idx) => {
                  const linkMatch = paragraph.match(/\[Markdown to HTML\]/);
                  if (linkMatch) {
                    const parts = paragraph.split('[Markdown to HTML]');
                    return (
                      <p key={idx} className="leading-relaxed text-slate-300">
                        {parts[0]}
                        <a href="https://toolsvana.com/tool/markdown-html" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300 transition-colors underline decoration-cyan-400/30 hover:decoration-cyan-300">Markdown to HTML</a>
                        {parts[1]}
                      </p>
                    );
                  }
                  return <p key={idx} className="leading-relaxed text-slate-300">{paragraph}</p>;
                })}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-16">
          <h2 className="mb-8 text-3xl font-semibold text-white">Frequently asked questions</h2>
          <div className="space-y-6">
            {faqs.map((faq) => (
              <div key={faq.question} className="rounded-2xl border border-white/10 bg-slate-900/40 p-6">
                <h3 className="mb-2 text-lg font-semibold text-white">{faq.question}</h3>
                <p className="text-sm leading-relaxed text-slate-300">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
      <footer className="mt-16 border-t border-white/10 bg-slate-950/80 py-8 text-center text-sm text-slate-400">
        <p>All processing happens locally in your browser. Powered by Lightning Studio.</p>
      </footer>
    </div>
  );
}
