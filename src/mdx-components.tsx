import type { MDXComponents } from "mdx/types";

/**
 * MDX Components for SaxStart
 * 
 * Maps HTML elements to custom React components for consistent styling.
 * Add custom components here as the design system grows.
 */
export function useMDXComponents(): MDXComponents {
  return {
    // Custom heading with anchor links
    h1: ({ children, ...props }) => (
      <h1 className="text-4xl font-bold tracking-tight mb-6" {...props}>
        {children}
      </h1>
    ),
    h2: ({ children, ...props }) => (
      <h2 className="text-3xl font-bold tracking-tight mt-12 mb-4" {...props}>
        {children}
      </h2>
    ),
    h3: ({ children, ...props }) => (
      <h3 className="text-2xl font-semibold mt-8 mb-3" {...props}>
        {children}
      </h3>
    ),
    
    // Paragraph with proper spacing
    p: ({ children, ...props }) => (
      <p className="text-lg leading-relaxed mb-4" {...props}>
        {children}
      </p>
    ),
    
    // Lists
    ul: ({ children, ...props }) => (
      <ul className="list-disc list-outside mb-4 space-y-2 pl-6" {...props}>
        {children}
      </ul>
    ),
    ol: ({ children, ...props }) => (
      <ol className="list-decimal list-outside mb-4 space-y-2 pl-6" {...props}>
        {children}
      </ol>
    ),
    li: ({ children, ...props }) => (
      <li className="text-lg leading-relaxed" {...props}>
        {children}
      </li>
    ),
    
    // Blockquote (used for Quick Answer)
    blockquote: ({ children, ...props }) => (
      <blockquote
        className="border-l-4 border-primary pl-4 py-2 my-6 bg-surface-container-low rounded-r"
        {...props}
      >
        {children}
      </blockquote>
    ),
    
    // Links (internal links will be handled by Next.js Link)
    a: ({ href, children, ...props }) => (
      <a
        href={href}
        className="text-primary hover:underline underline-offset-4"
        {...props}
      >
        {children}
      </a>
    ),
    
    // Code blocks
    code: ({ children, ...props }) => (
      <code
        className="bg-surface-container px-2 py-1 rounded text-sm font-mono"
        {...props}
      >
        {children}
      </code>
    ),
    pre: ({ children, ...props }) => (
      <pre
        className="bg-surface-container p-4 rounded-lg overflow-x-auto mb-6"
        {...props}
      >
        {children}
      </pre>
    ),
    
    // Tables (important for gear comparisons)
    table: ({ children, ...props }) => (
      <div className="overflow-x-auto my-6">
        <table className="w-full border-collapse" {...props}>
          {children}
        </table>
      </div>
    ),
    th: ({ children, ...props }) => (
      <th
        className="text-left px-4 py-3 bg-surface-container-high font-semibold border-b"
        {...props}
      >
        {children}
      </th>
    ),
    td: ({ children, ...props }) => (
      <td className="px-4 py-3 border-b" {...props}>
        {children}
      </td>
    ),
    
    // Horizontal rule
    hr: ({ ...props }) => (
      <hr className="my-12 border-surface-container-highest" {...props} />
    ),
    
    // Strong emphasis
    strong: ({ children, ...props }) => (
      <strong className="font-bold text-on-surface" {...props}>
        {children}
      </strong>
    ),
  };
}
