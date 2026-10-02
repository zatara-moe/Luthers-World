// Learn the Faith lessons, read straight from the app's own files at build
// time. The app (public/confirmation.html) stays the one place lessons are
// written; these pages are built from the same words, so they never drift.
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
  const content = sc.find((s) => s.includes("var STOPS"))!;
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

// Spanish: The Creed Path is fully translated. Other books have only a
// few Spanish stops so far, so they get Spanish pages once they're complete.
export const ES_SLUGS: Record<string, string> = {
  nicaea: "nicea", creation: "la-creacion", "caesarea-philippi": "cesarea-de-filipo",
  pentecost: "pentecostes", "your-table": "tu-mesa",
};
export function spanishCreedBook(): Book {
  const ctx = load("es");
  const b = ctx.BOOKS.creed;
  return {
    id: "creed", home: "el-camino-del-credo", title: "El Camino del Credo", unit: "Parada",
    line: "El Credo Apostólico y el Credo Niceno, parte por parte, y al final una declaración de fe con tus propias palabras.",
    stops: b.list.map((x: any) => {
      const s = toStop(x, b.route, "?lang=es");
      return { ...s, slug: ES_SLUGS[x.slug] || x.slug, enSlug: x.slug } as Stop;
    }),
    appHref: "confirmation.html?lang=es#/creed-path",
  };
}

// The share image for a lesson or book page (1200x630): its own card in
// public/og/, or the stamp picture if a new lesson doesn't have one yet.
export function shareImage(site: string, ogPath: string, fallback: string) {
  return existsSync(join(process.cwd(), "public/og", ogPath + ".jpg"))
    ? `${site}/og/${ogPath}.jpg` : `${site}/stamp/img/${fallback}.jpg`;
}

// The finished-book share image for each book (1200x630).
export function bookImage(home: string) {
  return home === "church-book" ? "finished-how-the-church-got-here" : `finished-${home === "el-camino-del-credo" ? "creed-path" : home}`;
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
