/**
 * Holding mode: while true, the whole site serves the single holding page.
 *
 * - `/` renders src/pages/holding.astro (rewrite, URL stays `/`).
 * - Every other page route 302s to `/`. 302, not 301, so search engines keep
 *   the old URLs on file for when the full site comes back.
 * - `/sitemap.xml` lists only `/`.
 * - Static assets (/_astro, /logos, images, robots.txt …) are untouched.
 *
 * To restore the full site, set this to false and deploy.
 */
export const HOLDING_MODE = true
