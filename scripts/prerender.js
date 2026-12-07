// Writes static HTML for public routes so crawlers that don't run JavaScript see the content,
// and generates sitemap.xml from the same route list.
import fs from "node:fs";
import { render, posts } from "../dist-ssr/entry-server.js";

const SITE_URL = "https://www.microjam.xyz";
const postRoutes = posts.map((p) => `/blog/${p.slug}`);
const routes = ["/", "/team", "/blog", ...postRoutes];

const shell = fs.readFileSync("dist/index.html", "utf8");
// Unknown routes fall back to this empty shell (vercel.json), not to the prerendered home page.
fs.writeFileSync("dist/spa.html", shell);

for (const route of routes) {
  // React 19 emits <title>/<meta>/<link> first; they belong in <head>, replacing the template's generic ones.
  const [, head, body] = render(route).match(/^((?:<(?:title|meta|link)\b[^>]*>(?:[^<]*<\/title>)?)*)([\s\S]*)$/);
  let html = shell;
  for (const tag of head.match(/<(?:title|meta|link)\b[^>]*>/g) ?? []) {
    const key = tag.match(/^<(title)|(?:name|property|rel)="([^"]+)"/);
    const pattern = key[1] ? /<title>[^<]*<\/title>\s*/ : new RegExp(`<(?:meta|link) (?:name|property|rel)="${key[2]}"[^>]*>\\s*`);
    html = html.replace(pattern, "");
  }
  if (!html.includes('<div id="root"></div>')) throw new Error(`index.html has no empty #root to fill (${route})`);
  const marked = head.replace(/<(title|meta|link)\b/g, "<$1 data-prerender");
  html = html.replace("</head>", `${marked}\n  </head>`).replace('<div id="root"></div>', `<div id="root">${body}</div>`);
  const file = route === "/" ? "dist/index.html" : `dist${route}/index.html`;
  fs.mkdirSync(file.slice(0, file.lastIndexOf("/")), { recursive: true });
  fs.writeFileSync(file, html);
  console.log(`prerendered ${route} -> ${file}`);
}

const lastmod = Object.fromEntries(posts.map((p) => [`/blog/${p.slug}`, p.date]));
const urls = [...routes, "/jams", "/hof", "/voting"].map(
  (r) => `  <url><loc>${SITE_URL}${r}</loc>${lastmod[r] ? `<lastmod>${lastmod[r]}</lastmod>` : ""}</url>`,
);
fs.writeFileSync(
  "dist/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`,
);
console.log(`sitemap.xml: ${urls.length} urls`);
