import { buildGlossaryPage } from "../lib/prerender-glossary";
import { SITE } from "../lib/site";
export const GET = () =>
  new Response(buildGlossaryPage({
    template: "src/templates/words.html",
    dataFiles: ["public/glossary-data.js"],
    pageUrl: `${SITE}/words`,
    lang: "en",
    setName: "Words to Know: church, Bible, and Luther, in plain language",
  }), { headers: { "Content-Type": "text/html; charset=utf-8" } });
