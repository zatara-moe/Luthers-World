import { buildGlossaryPage } from "../../lib/prerender-glossary";
import { SITE } from "../../lib/site";
export const GET = () =>
  new Response(buildGlossaryPage({
    template: "src/templates/palabras.html",
    dataFiles: ["public/glossary-data.js", "public/es/glossary-es.js"],
    pageUrl: `${SITE}/es/palabras`,
    lang: "es",
    setName: "Palabras para conocer: la iglesia, la Biblia y Lutero, en palabras sencillas",
  }), { headers: { "Content-Type": "text/html; charset=utf-8" } });
