import { resolve } from 'path';
import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        pricing: resolve(__dirname, 'pricing.html'),
        caseStudies: resolve(__dirname, 'case-studies.html'),
        articles: resolve(__dirname, 'articles.html'),
        contact: resolve(__dirname, 'contact.html'),
        websitePortfolio: resolve(__dirname, 'website-portfolio.html'),
        admin: resolve(__dirname, 'admin.html'),
      },
    },
  },
  server: {
    port: 3000,
    open: true
  }
});
