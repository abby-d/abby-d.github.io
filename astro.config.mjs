// @ts-check
import { defineConfig } from 'astro/config'
import sitemap from '@astrojs/sitemap'
import { unified } from '@astrojs/markdown-remark'
import tailwindcss from '@tailwindcss/vite'
import { rehypeLinksNewTab, rehypeMermaidPre } from './packages/blog/rehype.ts'
import { rehypeInactiveLinks } from './src/plugins/rehype-inactive-links.ts'
import { remarkCallouts } from './src/plugins/remark-callouts.ts'
import { remarkMdLinks } from './src/plugins/remark-md-links.ts'

// https://astro.build/config
export default defineConfig({
  site: 'https://abby-d.github.io',
  integrations: [sitemap()],
  compressHTML: true,
  markdown: {
    syntaxHighlight: { type: 'shiki', excludeLangs: ['mermaid'] },
    processor: unified({
      remarkPlugins: [remarkMdLinks, remarkCallouts],
      // rehypeInactiveLinks turns `[text](#)`, a link to a page that can't be shared,
      // into a link that looks the same but does nothing when clicked.
      rehypePlugins: [rehypeMermaidPre, rehypeLinksNewTab, rehypeInactiveLinks],
    }),
  },
  vite: {
    plugins: [tailwindcss()],
    optimizeDeps: { include: ['mermaid'] },
    // Always copy PDFs as files; Vite would otherwise inline small ones as data: URLs.
    build: {
      assetsInlineLimit: (file) => (file.endsWith('.pdf') ? false : undefined),
    },
  },
})
