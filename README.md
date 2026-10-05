# Luther's World

Free, short lessons on the Lutheran faith, plus puzzles and stamps that follow Martin Luther's life.
Live at **https://luthersworld.com**

## How updates work

1. Claude sends each update to its own branch and opens a pull request.
2. Vercel posts a **Preview** link on the pull request. Check it on your phone.
3. If it looks right, click **Merge pull request**. The live site updates in about two minutes.

Nothing reaches the live site until you click Merge. To undo a release, open Vercel, go to
Deployments, pick the previous one, and choose **Promote to Production**.

## What's where

| Folder or file | What it holds |
|---|---|
| `public/` | The site's pages, pictures, and scripts, served as they are |
| `src/data/stamps.json` | Every stamp share page (one line per stamp) |
| `src/pages/`, `src/components/`, `src/layouts/` | Templates for stamp, lesson, book, and Church Words pages |
| `src/lib/` | Build helpers that read lessons and words straight from the app's own files |
| `public/sw.js` | Lets the site work offline. Its `VERSION` line must match the release's `?v=` number |
| `CHANGELOG.md` | Release notes, newest first |
| `package.json`, `astro.config.mjs`, `vercel.json` | Build settings for Vercel (leave as they are) |

Lessons are written in `public/confirmation.html`; their public pages at `/learn/...` rebuild from it automatically.
