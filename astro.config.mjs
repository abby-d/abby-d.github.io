// @ts-check
import { defineConfig } from 'astro/config'
import sitemap from '@astrojs/sitemap'
import { unified } from '@astrojs/markdown-remark'
import tailwindcss from '@tailwindcss/vite'
import { rehypeLinksNewTab, rehypeMermaidPre } from './packages/blog/rehype.ts'

// https://astro.build/config
export default defineConfig({
  site: 'https://abby-d.github.io',
  integrations: [sitemap()],
  compressHTML: true,
  markdown: {
    syntaxHighlight: { type: 'shiki', excludeLangs: ['mermaid'] },
    processor: unified({
      rehypePlugins: [rehypeMermaidPre, rehypeLinksNewTab],
    }),
  },
  vite: {
    plugins: [tailwindcss()],
    optimizeDeps: { include: ['mermaid'] },
  },
})
