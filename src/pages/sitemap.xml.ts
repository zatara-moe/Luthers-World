// sitemap.xml: the hand-kept list in src/templates/sitemap.xml, plus every
// Learn the Faith book and lesson page (added automatically).
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { englishBooks, spanishBooks, ES_SLUGS } from "../lib/lessons";
import { SITE } from "../lib/site";

const DATE = "2026-09-25";
function entry(loc: string, pri: string, alt?: { en: string; es: string }) {
  const links = alt
    ? `\n    <xhtml:link rel="alternate" hreflang="en" href="${alt.en}"/>\n    <xhtml:link rel="alternate" hreflang="es" href="${alt.es}"/>\n    <xhtml:link rel="alternate" hreflang="x-default" href="${alt.en}"/>`
    : "";
  return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${DATE}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>${pri}</priority>${links}\n  </url>\n`;
}

export function GET() {
  const base = readFileSync(join(process.cwd(), "src/templates/sitemap.xml"), "utf8");
  const esBooks = spanishBooks();
  let add = "";
  for (const b of englishBooks()) {
    const es = esBooks.find((x) => x.id === b.id);
    add += entry(`${SITE}/learn/${b.home}`, "0.8", es ? { en: `${SITE}/learn/${b.home}`, es: `${SITE}/es/aprende/${es.home}` } : undefined);
    for (const s of b.stops) {
      const en = `${SITE}/learn/${s.slug}`;
      add += entry(en, "0.7", es ? { en, es: `${SITE}/es/aprende/${ES_SLUGS[s.slug]}` } : undefined);
    }
  }
  for (const es of esBooks) {
    add += entry(`${SITE}/es/aprende/${es.home}`, "0.7", { en: `${SITE}/learn/${es.enHome}`, es: `${SITE}/es/aprende/${es.home}` });
    for (const s of es.stops as any[]) add += entry(`${SITE}/es/aprende/${s.slug}`, "0.6", { en: `${SITE}/learn/${s.enSlug}`, es: `${SITE}/es/aprende/${s.slug}` });
  }
  return new Response(base.replace("</urlset>", add + "</urlset>"), { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
