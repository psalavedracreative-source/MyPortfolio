import type { APIRoute } from 'astro';

// robots.txt: everything is crawlable except the content editor; points crawlers at the sitemap.
export const GET: APIRoute = ({ site }) => {
  const base = (site?.href ?? '/').replace(/\/$/, '');
  return new Response(`User-agent: *\nAllow: /\nDisallow: /admin/\n\nSitemap: ${base}/sitemap-index.xml\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
