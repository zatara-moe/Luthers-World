// Shared settings for every page Astro builds.
// VERSION: bump this one number when a release changes CSS or JS files,
// so browsers pick up the new copies. (Older pages in public/ still carry
// their own ?v= numbers until they move onto templates.)
export const SITE = "https://luthersworld.com";
export const SITE_NAME = "Luther's World";
export const VERSION = "2026100352";
export const THEME_COLOR = "#5b2a54";
export const FONTS = "https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&family=Source+Serif+4:wght@600&display=swap";
export const ROSE_SVG = `<svg viewBox="0 0 280 280" width="34" height="34"><circle cx="140" cy="140" r="111" fill="#faf6ec" stroke="#c99a2e" stroke-width="5"/><g fill="#fff" stroke="#c99a2e" stroke-width="3" stroke-linejoin="round"><path id="lp" d="M140,114 C112,96,98,72,101,56 C104,45,124,42,140,42 C156,42,176,45,179,56 C182,72,168,96,140,114Z"/><use href="#lp" transform="rotate(72,140,140)"/><use href="#lp" transform="rotate(144,140,140)"/><use href="#lp" transform="rotate(216,140,140)"/><use href="#lp" transform="rotate(288,140,140)"/></g><path d="M140,110 C140,98,121,93,110,107 C99,121,103,142,124,160 C129,165,140,175,140,180 C140,175,151,165,156,160 C177,142,181,121,170,107 C159,93,140,98,140,110Z" fill="#5b2a54"/></svg>`;
