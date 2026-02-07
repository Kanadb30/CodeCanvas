'use client';

import { FileText, Code, Image, Link2, List, Table, Heading, Quote, CheckSquare } from 'lucide-react';
import { useEffect, useRef } from 'react';

const examples = [
    {
        title: 'Headings',
        icon: Heading,
        markdown: `# Heading 1
## Heading 2
### Heading 3`,
        description: 'Use # symbols to create headings. More # means smaller heading.',
    },
    {
        title: 'Code Blocks',
        icon: Code,
        markdown: `\`\`\`javascript
function greet(name) {
  console.log(\`Hello, \${name}!\`);
}
\`\`\``,
        description: 'Wrap code in triple backticks. Add the language name for syntax highlighting.',
    },
    {
        title: 'Inline Code',
        icon: Code,
        markdown: 'Use `const x = 5` for inline code.',
        description: 'Wrap code in single backticks for inline formatting.',
    },
    {
        title: 'Images',
        icon: Image,
        markdown: '![Alt text](https://example.com/image.png)',
        description: 'Use ![alt](url) syntax. Host images externally and paste URLs.',
    },
    {
        title: 'Links',
        icon: Link2,
        markdown: '[Visit GitHub](https://github.com)',
        description: 'Use [text](url) syntax to create clickable links.',
    },
    {
        title: 'Lists',
        icon: List,
        markdown: `Unordered:
- Item 1
- Item 2
  - Nested item

Ordered:
1. First
2. Second
3. Third`,
        description: 'Use - or * for bullets, numbers for ordered lists. Indent for nesting.',
    },
    {
        title: 'Tables',
        icon: Table,
        markdown: `| Name | Role |
|------|------|
| John | Developer |
| Jane | Designer |`,
        description: 'Create tables with pipes and dashes. Headers go on top.',
    },
    {
        title: 'Blockquotes',
        icon: Quote,
        markdown: `> This is a quote.
> It can span multiple lines.`,
        description: 'Use > at the start of lines for blockquotes.',
    },
    {
        title: 'Task Lists',
        icon: CheckSquare,
        markdown: `- [x] Completed task
- [ ] Pending task
- [ ] Another task`,
        description: 'Use - [ ] for unchecked and - [x] for checked items.',
    },
];

const textFormatting = [
    { name: 'Bold', markdown: '**bold text**' },
    { name: 'Italic', markdown: '*italic text*' },
    { name: 'Strikethrough', markdown: '~~strikethrough~~' },
    { name: 'Bold + Italic', markdown: '***bold italic***' },
];

export default function DocsContent() {
    const sectionsRef = useRef<HTMLDivElement[]>([]);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('animate-slide-up');
                    }
                });
            },
            { threshold: 0.1 }
        );

        sectionsRef.current.forEach((section) => {
            if (section) observer.observe(section);
        });

        return () => observer.disconnect();
    }, []);

    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            {/* Header */}
            <div className="mb-12 animate-fade-in">
                <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center">
                        <FileText className="w-6 h-6 text-indigo-500" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Markdown Guide</h1>
                        <p className="text-gray-600">Learn how to format your blog posts</p>
                    </div>
                </div>
            </div>

            {/* Introduction */}
            <div className="card mb-8 animate-fade-in">
                <h2 className="text-xl font-semibold text-gray-900 mb-3">Writing Blog Posts</h2>
                <p className="text-gray-600 mb-4">
                    All blog content is written in Markdown, a simple formatting language.
                    This guide covers everything you need to know to create beautiful, formatted posts.
                </p>
                <div className="bg-indigo-50 border border-indigo-100 rounded-lg p-4">
                    <p className="text-indigo-700 text-sm">
                        <strong>Tip:</strong> When adding images, host them externally (e.g., GitHub, Imgur) and paste the URL.
                    </p>
                </div>
            </div>

            {/* Text Formatting */}
            <div
                ref={(el) => { if (el) sectionsRef.current[0] = el; }}
                className="card mb-8 opacity-0"
            >
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Text Formatting</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {textFormatting.map((item) => (
                        <div key={item.name} className="bg-gray-50 rounded-lg p-3">
                            <p className="text-sm font-medium text-gray-900 mb-1">{item.name}</p>
                            <code className="text-xs text-indigo-600 font-mono bg-white px-2 py-1 rounded">
                                {item.markdown}
                            </code>
                        </div>
                    ))}
                </div>
            </div>

            {/* Examples */}
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Formatting Examples</h2>
            <div className="space-y-6">
                {examples.map((example, index) => {
                    const Icon = example.icon;
                    return (
                        <div
                            key={example.title}
                            ref={(el) => { if (el) sectionsRef.current[index + 1] = el; }}
                            className="card opacity-0"
                        >
                            <div className="flex items-center gap-2 mb-3">
                                <Icon className="w-5 h-5 text-indigo-500" />
                                <h3 className="text-lg font-semibold text-gray-900">{example.title}</h3>
                            </div>
                            <p className="text-gray-600 text-sm mb-4">{example.description}</p>
                            <div className="bg-gray-900 rounded-lg p-4 overflow-x-auto">
                                <pre className="text-gray-100 text-sm font-mono whitespace-pre-wrap">
                                    {example.markdown}
                                </pre>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Tips */}
            <div
                ref={(el) => { if (el) sectionsRef.current[examples.length + 1] = el; }}
                className="card mt-8 opacity-0"
            >
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Pro Tips</h2>
                <ul className="space-y-3 text-gray-600">
                    <li className="flex items-start gap-2">
                        <span className="text-indigo-500">•</span>
                        Use blank lines to separate paragraphs
                    </li>
                    <li className="flex items-start gap-2">
                        <span className="text-indigo-500">•</span>
                        Add language names after code blocks for syntax highlighting
                    </li>
                    <li className="flex items-start gap-2">
                        <span className="text-indigo-500">•</span>
                        Keep headings hierarchical (H1 → H2 → H3)
                    </li>
                    <li className="flex items-start gap-2">
                        <span className="text-indigo-500">•</span>
                        Use horizontal rules (---) to separate sections
                    </li>
                    <li className="flex items-start gap-2">
                        <span className="text-indigo-500">•</span>
                        Preview your content before publishing
                    </li>
                </ul>
            </div>
        </div>
    );
}
