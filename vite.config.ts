import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv, type Plugin } from 'vite';
import { enquiryRoute } from './server/http.ts';

/** Serves /api/enquiry in development with the same code as production. */
function enquiryApi(env: Record<string, string>): Plugin {
  return {
    name: 'orvia-enquiry-api',
    configureServer(server) {
      server.middlewares.use('/api/enquiry', (req, res) => {
        void enquiryRoute(req, res, { ENQUIRY_FILE: 'data/enquiries.jsonl', ...env });
      });
    },
  };
}

/** Canonical, og:url and sitemap need the real domain, so they are only added once VITE_SITE_URL is set. */
function siteUrl(url: string | undefined): Plugin {
  const base = url?.replace(/\/+$/, '');
  return {
    name: 'orvia-site-url',
    transformIndexHtml(html) {
      if (!base) return html.replace(/^.*__SITE_URL__.*\n/gm, '');
      return {
        html: html.replaceAll('__SITE_URL__', `${base}/`),
        tags: [
          { tag: 'link', attrs: { rel: 'canonical', href: `${base}/` }, injectTo: 'head' },
          { tag: 'meta', attrs: { property: 'og:url', content: `${base}/` }, injectTo: 'head' },
        ],
      };
    },
    generateBundle() {
      if (this.environment.name !== 'client') return;
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n${base ? `\nSitemap: ${base}/sitemap.xml\n` : ''}`,
      });
      if (base) {
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${base}/</loc></url></urlset>\n`,
        });
      }
    },
  };
}

/** Client previews must not appear in search results in place of the real domain. */
function noindex(): Plugin {
  return {
    name: 'orvia-noindex',
    transformIndexHtml: () => [{ tag: 'meta', attrs: { name: 'robots', content: 'noindex' }, injectTo: 'head' }],
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    base: env.BASE_PATH || '/',
    plugins: [react(), tailwindcss(), enquiryApi(env), siteUrl(env.VITE_SITE_URL), env.VITE_PREVIEW === 'true' && noindex()],
  };
});
