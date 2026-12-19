// Cloudflare Pages deployment: public content is served statically from /data/*.json,
// while /api/contact is handled by the Cloudflare Pages Function in functions/api/contact.ts.
export const environment = {
  production: true,
  apiUrl: '/api',
  staticContent: true,
  adminEnabled: false
};
