// Church Words / Palabras de la iglesia: build the word list into the page itself.
//
// The page still draws its list with its own script, exactly as before.
// This runs that SAME script once at build time and saves the result into the
// HTML, so search engines and AI answer engines (which mostly don't run
// JavaScript) can read every word and meaning. Visitors see no difference.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { JSDOM } from "jsdom";
import { SITE } from "./site";

// Paths are from the project folder (where the build runs).
const read = (p: string) => readFileSync(join(process.cwd(), p), "utf8");

type Opts = {
  template: string;        // src/templates/<file>.html
  dataFiles: string[];     // public/ scripts that define the glossary
  pageUrl: string;         // clean public address of this page
  lang: "en" | "es";
  setName: string;
};

export function buildGlossaryPage(o: Opts): string {
  const html = read(o.template);
  const inline = [...html.matchAll(/<script>\n?([\s\S]*?)<\/script>/g)]
    .map((m) => m[1])
    .find((s) => s.includes('getElementById("gwout")'));
  if (!inline) throw new Error("glossary script not found in " + o.template);

  const dom = new JSDOM(html.replace(/<script[\s\S]*?<\/script>/g, ""), {
    runScripts: "outside-only",
    url: o.pageUrl,
  });
  const w = dom.window as any;
  w.speechSynthesis = {}; // show the Listen buttons, as most browsers do
  // lwSlug from lang.js (the rest of lang.js runs in the visitor's browser only)
  const slugFn = read("public/lang.js").match(/function lwSlug\([\s\S]*?\n\}/);
  if (slugFn) w.eval(slugFn[0]);
  for (const f of o.dataFiles) w.eval(read(f));
  w.eval(inline);
  const d = w.document;
  const chips = d.getElementById("gwchips").innerHTML;
  const count = d.getElementById("gwcount").textContent;
  const out = d.getElementById("gwout").innerHTML;
  const terms: any[] = w.LW_GLOSSARY;
  // same #link names the page itself uses
  const slug = (t: string): string =>
    o.lang === "es" ? w.lwSlug(t) : String(t).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

  // Structured data: a DefinedTermSet so search and AI engines can quote
  // each meaning and link straight to it.
  const ld = {
    "@context": "https://schema.org",
    "@type": "DefinedTermSet",
    "@id": o.pageUrl + "#terms",
    name: o.setName,
    url: o.pageUrl,
    inLanguage: o.lang,
    isAccessibleForFree: true,
    isPartOf: { "@type": "WebSite", name: "Luther's World", url: SITE + "/" },
    hasDefinedTerm: terms.map((e) => ({
      "@type": "DefinedTerm",
      name: e.t,
      description: e.n ? `${e.m} ${e.n}` : e.m,
      url: `${o.pageUrl}#${slug(e.t)}`,
    })),
  };
  const ldTag = `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>\n`;

  dom.window.close();

  let page = html
    .replace(/(<div class="gw-chips" id="gwchips"[^>]*>)(<\/div>)/, (_, a, b) => a + chips + b)
    .replace(/(<p class="gw-count" id="gwcount"[^>]*>)(<\/p>)/, (_, a, b) => a + count + b)
    .replace('<div id="gwout"></div>', `<div id="gwout">${out}</div>`)
    .replace("</head>", ldTag + "</head>");
  if (!page.includes("gw-item")) throw new Error("prerender produced no words for " + o.template);
  return page;
}
