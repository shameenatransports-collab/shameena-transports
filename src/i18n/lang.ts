/** English lives at the normal addresses; Tamil is the same page under /ta. */
export type Lang = "en" | "ta";
export const TA_PREFIX = "/ta";

export const langFromPath = (pathname: string): Lang => (/^\/ta(\/|$)/.test(pathname) ? "ta" : "en");
export const lang: Lang = typeof window === "undefined" ? "en" : langFromPath(window.location.pathname);
export const basename = lang === "ta" ? TA_PREFIX : "/";

/** Adds /ta to a site path: "/" → "/ta", "/about" → "/ta/about". */
export const taPath = (path: string) => (path === "/" ? TA_PREFIX : `${TA_PREFIX}${path}`);
/** The current page's address in the given language. `path` never includes /ta. */
export const pathIn = (target: Lang, path: string) => (target === "ta" ? taPath(path) : path);
export const currentPath = (path: string) => pathIn(lang, path);
