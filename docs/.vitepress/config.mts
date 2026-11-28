import { defineConfig } from 'vitepress'

// Deployed as a GitHub Pages project site, so everything is served under a
// sub-path: https://creator-solutions.github.io/InertiaCore/
const BASE = '/InertiaCore/'
// Sitemap hostname. VitePress resolves each relative sitemap url against this
// (new URL(url, HOSTNAME)), so it must end with a slash to keep the sub-path.
const HOSTNAME = 'https://creator-solutions.github.io/InertiaCore/'

export default defineConfig({
  title: 'InertiaCore',
  description: 'A production-ready Inertia.js adapter for ASP.NET Core.',

  base: BASE,
  cleanUrls: true,

  lastUpdated: true,

  head: [
    ['link', { rel: 'icon', href: `${BASE}favicon.svg` }],
    ['meta', { name: 'theme-color', content: '#9553e9' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:title', content: 'InertiaCore' }],
    [
      'meta',
      {
        property: 'og:description',
        content: 'A production-ready Inertia.js adapter for ASP.NET Core.'
      }
    ]
  ],

  sitemap: {
    hostname: HOSTNAME
  },

  themeConfig: {
    logo: '/logo.svg',

    nav: [
      { text: 'Guide', link: '/introduction', activeMatch: '^/(introduction|getting-started|guide)' },
      { text: 'TypeScript', link: '/typescript/', activeMatch: '^/typescript' },
      { text: 'Security', link: '/security', activeMatch: '^/security' },
      { text: 'Reference', link: '/reference/configuration', activeMatch: '^/reference' },
      { text: 'Changelog', link: '/project/changelog', activeMatch: '^/project' }
    ],

    sidebar: [
      {
        text: 'Getting started',
        items: [
          { text: 'Introduction', link: '/introduction' },
          { text: 'Installation', link: '/getting-started' }
        ]
      },
      {
        text: 'Guide',
        items: [
          { text: 'Pages & responses', link: '/guide/responses' },
          { text: 'Props', link: '/guide/props' },
          { text: 'Shared data', link: '/guide/shared-data' },
          { text: 'Asset versioning', link: '/guide/versioning' },
          { text: 'Validation', link: '/guide/validation' },
          { text: 'Flash messages', link: '/guide/flash' },
          { text: 'Error pages', link: '/guide/error-pages' },
          { text: 'Precognition', link: '/guide/precognition' },
          { text: 'Server-side rendering', link: '/guide/ssr' },
          { text: 'Vite integration', link: '/guide/vite' },
          { text: 'Pagination', link: '/guide/pagination' },
          { text: '.NET Aspire', link: '/guide/aspire' },
          { text: 'Advanced', link: '/guide/advanced' },
          { text: 'Logging', link: '/guide/logging' },
          { text: 'Serialization', link: '/guide/serialization' },
          { text: 'Native AOT', link: '/guide/aot' },
          { text: 'Tag helpers', link: '/guide/tag-helpers' }
        ]
      },
      {
        text: 'TypeScript',
        items: [
          { text: 'Overview', link: '/typescript/' },
          { text: 'Declarations', link: '/typescript/declarations' },
          { text: 'Typed routes', link: '/typescript/routes' }
        ]
      },
      {
        text: 'Security',
        items: [{ text: 'CSRF & hardening', link: '/security' }]
      },
      {
        text: 'Reference',
        items: [{ text: 'Configuration', link: '/reference/configuration' }]
      },
      {
        text: 'Project',
        items: [
          { text: 'Changelog', link: '/project/changelog' },
          { text: 'Roadmap', link: '/project/roadmap' },
          { text: 'Contributing', link: '/project/contributing' }
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/Creator-Solutions/InertiaCore' }
    ],

    editLink: {
      pattern: 'https://github.com/Creator-Solutions/InertiaCore/edit/main/docs/:path',
      text: 'Edit this page on GitHub'
    },

    search: {
      provider: 'local'
    },

    outline: {
      level: [2, 3],
      label: 'On this page'
    },

    docFooter: {
      prev: 'Previous',
      next: 'Next'
    },

    footer: {
      message: 'Released under the MIT License.',
      copyright: 'InertiaCore contributors'
    }
  }
})
