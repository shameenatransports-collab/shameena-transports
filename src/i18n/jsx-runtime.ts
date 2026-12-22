// JSX runtime used by the app (see jsxImportSource in vite.config.ts). It adds language links next to
// each canonical, and on /ta pages swaps text for Tamil as elements are created. English text is untouched.
import * as React from "react";
import * as runtime from "react/jsx-runtime";
import { lang, pathIn, taPath } from "./lang";
import { t, toTamilUrl, translateChildren, translateSchema } from "./translate";

export const Fragment = runtime.Fragment;
type Props = Record<string, unknown>;
type Type = React.ElementType;

const SITE = "https://sta-corporate.in";
const TEXT_PROPS = ["placeholder", "aria-label", "alt", "title"];

function canonicalWithLanguages(props: Props, key?: React.Key) {
  const path = String(props.href).slice(SITE.length) || "/";
  const alternate = (hrefLang: string, href: string) => runtime.jsx("link", { rel: "alternate", hrefLang, href }, hrefLang);
  return runtime.jsxs(Fragment, {
    children: [
      runtime.jsx("link", { ...props, href: SITE + pathIn(lang, path) }, "canonical"),
      alternate("en-IN", SITE + path),
      alternate("ta-IN", SITE + pathIn("ta", path)),
      alternate("x-default", SITE + path),
    ],
  }, key);
}

function translateProps(type: Type, props: Props): Props {
  const next = { ...props };
  if (type === "script" && props.type === "application/ld+json" && typeof props.children === "string") {
    next.children = JSON.stringify(translateSchema(JSON.parse(props.children)));
    return next;
  }
  if (type === "meta") {
    const name = String(props.property ?? props.name ?? "");
    if (name === "og:url") next.content = toTamilUrl(String(props.content));
    else if (/description|title/.test(name)) next.content = t(String(props.content));
    return next;
  }
  // Plain links inside the site stay in Tamil. Router links do this through basename; links that name a language are left alone.
  if (type === "a" && typeof props.href === "string" && /^\/(?!\/|ta(\/|$))[^.]*$/.test(props.href) && !props.hrefLang) next.href = taPath(props.href);
  if (type !== "script" && type !== "style") next.children = translateChildren(props.children);
  for (const prop of TEXT_PROPS) if (typeof props[prop] === "string") next[prop] = t(props[prop] as string);
  return next;
}

export function jsx(type: Type, props: Props, key?: React.Key) {
  if (type === "link" && props.rel === "canonical") return canonicalWithLanguages(props, key);
  return runtime.jsx(type, lang === "ta" ? translateProps(type, props) : props, key);
}

export function jsxs(type: Type, props: Props, key?: React.Key) {
  if (lang !== "ta") return runtime.jsxs(type, props, key);
  return runtime.jsxs(type, translateProps(type, props), key);
}
