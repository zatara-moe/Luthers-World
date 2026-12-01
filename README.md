# Luther's World

**What it is:** Short lessons, puzzles, stamps and an escape game that follow Martin Luther's life, in English and Spanish.

**Who it's for:** Families, students and new believers who want an easy, engaging way into the Lutheran faith without a thick book or a classroom.

**Live:** [luthersworld.com](https://luthersworld.com)

Built by [David Zatara](https://davidzatara.com).

---

*The notes below are for maintaining the project.*

Free, short lessons on the Lutheran faith, plus puzzles and stamps that follow Martin Luther's life.
Live at **https://luthersworld.com**

## How updates work

1. Claude sends each update to its own branch and opens a pull request.
2. Cloudflare posts a **Preview** link on the pull request. Check it on your phone.
3. If it looks right, click **Merge pull request**. The live site updates in about two minutes.

Nothing reaches the live site until you click Merge. To undo a release, open Cloudflare,
go to Workers & Pages → luthers-world → Deployments, and roll back to the previous one.

## What's where

| Folder or file | What it holds |
|---|---|
| `public/` | The site's pages, pictures, and scripts, served as they are |
| `src/data/stamps.json` | Every stamp share page (one line per stamp) |
| `src/pages/`, `src/components/`, `src/layouts/` | Templates for stamp, lesson, book, and Church Words pages |
| `src/lib/` | Build helpers that read lessons and words straight from the app's own files |
| `public/sw.js` | Lets the site work offline. Its `VERSION` line must match the release's `?v=` number |
| `CHANGELOG.md` | Release notes, newest first |
| `package.json`, `astro.config.mjs`, `wrangler.jsonc` | Build settings for Cloudflare (leave as they are; without `wrangler.jsonc` the deploy breaks) |
| `public/_headers` | Security and caching headers Cloudflare sends with each file |

Lessons are written in `public/confirmation.html`; their public pages at `/learn/...` rebuild from it automatically.
