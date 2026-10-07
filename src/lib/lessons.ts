// Learn the Faith lessons, read straight from the site's own files at build
// time. The lesson content lives in public/books.js (English) and
// public/es/books-es.js (Spanish); the app (public/confirmation.html) reads
// the same files, so these pages are built from the same words and never drift.
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import vm from "node:vm";

// Paths are from the project folder (where the build runs).
const read = (p: string) => readFileSync(join(process.cwd(), p), "utf8");

export type Reading = { ref: string; sum: string };
export type Term = { name: string; text: string };
export type Stop = {
  n: number; slug: string; question: string; hook: string; share: string;
  place: string; article: string[]; readings: Reading[];
  creed: { name: string; lines: string[] } | null; terms: Term[];
  mean: [string, string][]; literal: [string, string][];
  appHref: string;
};
export type Book = {
  id: string; home: string; title: string; unit: string; line: string;
  stops: Stop[]; appHref: string;
};

const ACRONYMS: Record<string, string> = { ELCA: "ELCA" };
function termName(k: string) {
  return ACRONYMS[k] || k.charAt(0) + k.slice(1).toLowerCase();
}
function period(s: string) { return /[.!?”"]$/.test(s.trim()) ? s.trim() : s.trim() + "."; }
function terms(t: Record<string, any>): Term[] {
  // Crossword-style clues ("God's true ___") read like a quiz, so they stay in the app.
  return Object.entries(t || {})
    .filter(([, v]) => v && v.clue && !v.clue.includes("___"))
    .map(([k, v]) => ({ name: termName(k), text: period(v.clue) + (v.why ? " " + period(v.why) : "") }));
}

function load(lang: "en" | "es") {
  const page = read("public/confirmation.html");
  const sc = [...page.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  const content = read("public/books.js");
  const app = sc.find((s) => s.includes("var BOOKS="))!;
  const ctx: any = { LW_LANG: lang };
  ctx.window = ctx;
  vm.createContext(ctx);
  vm.runInContext(content, ctx);
  if (lang === "es") {
    // books-es.js swaps Spanish lessons in, exactly as it does in the browser
    vm.runInContext(read("public/es/books-es.js"), ctx);
  }
  const a = app.indexOf("var BOOKS="), b = app.indexOf("/* what differs");
  vm.runInContext("var S={cong:{}};" + app.slice(a, b) + app.slice(b, app.indexOf("\n", b + 300)), ctx);
  return ctx;
}

// "What does this mean?" and "Taking it literally" boxes (English only for now)
const INSIGHTS: Record<string, { mean: [string, string][]; literal: [string, string][] }> = (() => {
  const ctx: any = {}; vm.createContext(ctx);
  vm.runInContext(read("public/lesson-insights.js"), ctx);
  return ctx.LESSON_INSIGHTS || {};
})();

const catalog = (() => {
  const ctx: any = {}; vm.createContext(ctx);
  vm.runInContext(read("public/catalog.js"), ctx);
  const lines: Record<string, string> = {};
  for (const shelf of ctx.LW_CATALOG.learn)
    for (const g of shelf.groups || []) for (const it of g.items) if (it.id) lines[it.id] = it.line;
  return lines;
})();

function toStop(x: any, route: string, query: string): Stop {
  const ins = query ? null : INSIGHTS[x.slug];
  return {
    n: x.n, slug: x.slug, question: x.question, hook: x.hook, share: x.share,
    place: x.short || x.place,
    article: x.article || [],
    readings: (x.readings || []).map((r: any) => ({ ref: r.ref, sum: r.sum })),
    creed: x.creed ? { name: x.creed.name, lines: [...x.creed.lines] } : null,
    terms: terms(x.terms),
    mean: ins ? ins.mean.map((m) => [m[0], m[1]] as [string, string]) : [],
    literal: ins ? ins.literal.map((m) => [m[0], m[1]] as [string, string]) : [],
    appHref: `confirmation.html${query}#/${route}/${x.n}/hook`,
  };
}

export function englishBooks(): Book[] {
  const ctx = load("en");
  return Object.values<any>(ctx.BOOKS).map((b) => ({
    id: b.id, home: b.home, title: b.title, unit: b.unit, line: catalog[b.id] || "",
    stops: b.list.map((x: any) => toStop(x, b.route, "")),
    appHref: `confirmation.html#/${b.home}`,
  }));
}

// Spanish: books that are fully translated get Spanish pages under /es/aprende/.
// Other books have only a few Spanish stops so far, so they wait until complete.
export const ES_SLUGS: Record<string, string> = {
  nicaea: "nicea", creation: "la-creacion", "caesarea-philippi": "cesarea-de-filipo",
  pentecost: "pentecostes", "your-table": "tu-mesa",
  "our-father": "padre-nuestro", "gods-name": "el-nombre-de-dios", "kingdom-and-will": "reino-y-voluntad",
  "daily-bread": "el-pan-de-cada-dia", "forgive-us": "perdonanos", "deliver-us": "libranos", amen: "amen",
  "water-and-word": "el-agua-y-la-palabra", "drowned-and-raised": "ahogados-y-levantados", "forgiven-out-loud": "perdonados-en-voz-alta",
  "the-lords-table": "la-mesa-del-senor", "given-for-you": "dado-por-ti", "fed-and-sent": "alimentados-y-enviados",
  "the-shape": "la-forma",
  "the-gathering": "la-reunion",
  "the-word": "la-palabra",
  "the-meal": "la-comida",
  "the-sending": "el-envio",
  "the-seasons": "los-tiempos",
  "hosanna": "hosanna",
  "love-one-another": "amense-unos-a-otros",
  "the-cross": "la-cruz",
  "waiting-in-the-dark": "esperar-en-la-oscuridad",
  "christ-is-risen": "cristo-ha-resucitado",
  "alive-in-us": "vivo-en-nosotros",
  "in-the-beginning": "en-el-principio",
  "a-promise": "una-promesa",
  "rescued-and-led": "rescatados-y-guiados",
  "kings-and-prophets": "reyes-y-profetas",
  "god-with-us": "dios-con-nosotros",
  "all-things-new": "todo-nuevo",
  "holy-calling": "un-llamado-santo",
  "the-neighbor": "el-projimo",
  "in-trust": "lo-que-dios-nos-confia",
  "the-earth": "la-tierra",
  "the-wider-table": "una-mesa-mas-grande",
  "the-promise-holds": "la-promesa-se-cumple",
  "no-other-gods": "ningun-otro-dios",
  "name-and-rest": "nombre-y-descanso",
  "home-and-life": "hogar-y-vida",
  "bodies-and-belongings": "cuerpos-y-bienes",
  "true-words": "palabras-verdaderas",
  "free-to-love": "libres-para-amar",
  "church-history": "dos-mil-anos",
  "seasons-and-colors": "el-ano-de-la-iglesia",
  "church-leaders": "quien-dirige-la-iglesia",
  "women-of-faith": "mujeres-de-fe",
  "the-messiah": "el-mesias",
  "the-bible": "la-biblia-para-todos",
  "why-we-confirm": "por-que-nos-confirmamos",
  "thanksgiving": "accion-de-gracias",
  "christmas": "navidad",
  "lutherans-in-america": "luteranos-en-estados-unidos",
  "a-church-around-the-world": "una-iglesia-en-todo-el-mundo",
  "saying-sorry": "pedir-perdon-y-trabajar-juntos",
};
export const ES_BOOKS: Record<string, { home: string; enHome: string; title: string; line: string }> = {
  creed: { home: "el-camino-del-credo", enHome: "creed-path", title: "El Camino del Credo",
    line: "El Credo Apostólico y el Credo Niceno, parte por parte, y al final una declaración de fe con tus propias palabras." },
  prayer: { home: "ensenanos-a-orar", enHome: "teach-us-to-pray", title: "Enséñanos a Orar",
    line: "El Padrenuestro, petición por petición, y al final una oración con tus propias palabras." },
  washed: { home: "lavados-y-alimentados", enHome: "washed-and-fed", title: "Lavados y Alimentados",
    line: "El Bautismo, la confesión y la Santa Cena, con lo que puedes esperar cuando te acercas a la mesa." },
  worship: { home: "cuando-nos-reunimos", enHome: "when-we-gather", title: "Cuando Nos Reunimos",
    line: "La forma del culto luterano, parte por parte, y los tiempos del año de la iglesia." },
  risen: { home: "ha-resucitado", enHome: "he-is-risen", title: "Ha Resucitado",
    line: "Del Domingo de Ramos a la tumba vacía, y lo que la Pascua significa para nosotros." },
  story: { home: "la-gran-historia", enHome: "the-big-story", title: "La Gran Historia",
    line: "Toda la Biblia como una sola historia, con Jesús en el centro." },
  sent: { home: "llamados-y-enviados", enHome: "called-and-sent", title: "Llamados y Enviados",
    line: "La fe en la vida diaria: tu vocación, tu prójimo, los dones de Dios y la esperanza." },
  ten: { home: "diez-palabras", enHome: "ten-words", title: "Diez Palabras",
    line: "Los Diez Mandamientos: el regalo de Dios para vivir libres y amar al prójimo." },
  church: { home: "como-llego-aqui-la-iglesia", enHome: "church-book", title: "Cómo llegó aquí la iglesia",
    line: "Dos mil años de historia y tradiciones de la iglesia, un capítulo a la vez." },
};
export function spanishBooks(): (Book & { enHome: string })[] {
  const ctx = load("es");
  return Object.entries(ES_BOOKS).map(([id, m]) => {
    const b = ctx.BOOKS[id];
    return {
      id, home: m.home, enHome: m.enHome, title: m.title, unit: id === "church" ? "Capítulo" : "Parada", line: m.line,
      stops: b.list.map((x: any) => {
        const s = toStop(x, b.route, "?lang=es");
        return { ...s, slug: ES_SLUGS[x.slug] || x.slug, enSlug: x.slug } as Stop;
      }),
      appHref: `confirmation.html?lang=es#/${m.enHome}`,
    };
  });
}
export function spanishCreedBook(): Book { return spanishBooks()[0]; }

// The share image for a lesson or book page (1200x630): its own card in
// public/og/, or the stamp picture if a new lesson doesn't have one yet.
export function shareImage(site: string, ogPath: string, fallback: string) {
  return existsSync(join(process.cwd(), "public/og", ogPath + ".jpg"))
    ? `${site}/og/${ogPath}.jpg` : `${site}/stamp/img/${fallback}.jpg`;
}

// The finished-book share image for each book (1200x630).
export function bookImage(home: string) {
  const en = Object.values(ES_BOOKS).find((m) => m.home === home);
  if (en) home = en.enHome;
  return home === "church-book" ? "finished-how-the-church-got-here" : `finished-${home}`;
}

// A search-length summary: whole sentences, under about 160 characters.
export function summary(text: string, max = 158) {
  const t = text.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  let out = "";
  for (const s of t.match(/[^.!?]+[.!?]+["”]?\s*/g) || []) {
    if ((out + s).trim().length > max) break;
    out += s;
  }
  if (out.trim()) return out.trim();
  return t.slice(0, t.lastIndexOf(" ", max - 1)).replace(/[,;:]$/, "") + "…";
}

// Answer Board: every lesson's key terms (answer, clue, why), grouped by book
// and stop. Read from the same lesson files, so the game never drifts from
// the lessons. Served to the game as /answer-board-data.js.
export type BoardItem = { a: string; t: string; c: string; w: string };
export type BoardCol = { name: string; slug: string; acc: string; deep: string; soft: string; items: BoardItem[] };
export function boardBank(): { id: string; title: string; cols: BoardCol[] }[] {
  const ctx = load("en");
  return Object.values<any>(ctx.BOOKS).map((b) => ({
    id: b.id, title: b.title,
    cols: b.list.map((x: any) => ({
      name: x.short || x.place, slug: x.slug, acc: x.acc, deep: x.deep, soft: x.soft,
      items: Object.entries<any>(x.terms || {})
        .filter(([, v]) => v && v.clue)
        .map(([k, v]) => ({ a: k, t: v.type || "", c: v.clue, w: v.why || "" })),
    })).filter((c: BoardCol) => c.items.length >= 3),
  }));
}

// Answer Board and Hidden Words in Spanish: only stops that have a checked
// Spanish version (window.LW_ES_READY in public/es/books-es.js), and only
// books with at least two such stops, so a board has real columns.
const ES_BOOK_TITLES: Record<string, string> = {
  creed: "El Camino del Credo", prayer: "Enséñanos a Orar", washed: "Lavados y Alimentados", story: "La Gran Historia",
  risen: "Ha Resucitado", worship: "Cuando Nos Reunimos", sent: "Llamados y Enviados", ten: "Diez Palabras", church: "Cómo llegó aquí la iglesia",
};
const ES_BOOK_LINES: Record<string, string> = {
  creed: "El Credo Apostólico y el Credo Niceno, parte por parte.",
  story: "Toda la Biblia como una sola historia, con Jesús en el centro.",
  risen: "Del Domingo de Ramos a la tumba vacía, y lo que la Pascua significa para nosotros.",
  prayer: "El Padrenuestro, petición por petición.",
  washed: "El Bautismo, la confesión y la Santa Cena.",
  worship: "La forma del culto luterano y los tiempos del año de la iglesia.",
  sent: "La fe en la vida diaria: tu vocación, tu prójimo, los dones de Dios y la esperanza.",
  ten: "Los Diez Mandamientos: el regalo de Dios para vivir libres y amar al prójimo.",
  church: "Dos mil años de historia y tradiciones de la iglesia, un capítulo a la vez.",
};
export function boardBankEs(): { id: string; title: string; line: string; cols: BoardCol[] }[] {
  const ctx = load("es");
  const ready: Record<string, number[]> = ctx.LW_ES_READY || {};
  return Object.values<any>(ctx.BOOKS).map((b) => ({
    id: b.id, title: ES_BOOK_TITLES[b.id] || b.title, line: ES_BOOK_LINES[b.id] || "",
    cols: b.list.filter((x: any) => (ready[b.id] || []).indexOf(x.n) > -1).map((x: any) => ({
      name: x.short || x.place, slug: x.slug, acc: x.acc, deep: x.deep, soft: x.soft,
      items: Object.entries<any>(x.terms || {})
        .filter(([, v]) => v && v.clue)
        .map(([k, v]) => ({ a: k, t: v.type || "", c: v.clue, w: v.why || "" })),
    })).filter((c: BoardCol) => c.items.length >= 3),
  })).filter((b) => b.cols.length >= 2);
}
