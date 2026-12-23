import type { Plugin, Rollup } from "vite";
import { ROUTE_MODULES } from "../src/route-modules";

/**
 * Pages are separate files that the app would only request after its main file has downloaded and run.
 * This adds a tiny script to index.html that asks for the current page's files at the same time as the
 * main file, so phones don't sit on the loading placeholder for an extra network round trip.
 */
export function routePreload(): Plugin {
  return {
    name: "sta-route-preload",
    apply: "build",
    transformIndexHtml: {
      order: "post",
      handler(html, ctx) {
        const bundle = ctx.bundle as Rollup.OutputBundle | undefined;
        if (!bundle) return html;
        const chunks = Object.values(bundle).filter((c): c is Rollup.OutputChunk => c.type === "chunk");
        const entry = chunks.find((c) => c.isEntry);
        const entryFiles = new Set<string>(entry ? [entry.fileName, ...entry.imports] : []);
        const byFile = new Map(chunks.map((c) => [c.fileName, c]));
        const filesFor = (module: string) => {
          const chunk = chunks.find((c) => c.isDynamicEntry && c.facadeModuleId?.replace(/\\/g, "/").endsWith(module));
          if (!chunk) throw new Error(`route-preload: no chunk for ${module}`);
          const out = new Set<string>();
          const walk = (file: string) => {
            if (out.has(file) || entryFiles.has(file)) return;
            out.add(file);
            byFile.get(file)?.imports.forEach(walk);
          };
          walk(chunk.fileName);
          return [...out];
        };
        const table = ROUTE_MODULES.map((r) => [r.pattern, filesFor(r.module)]);
        const script = `<script>(function(){var t=${JSON.stringify(table)};var p=location.pathname.replace(/\\/+$/,"")||"/";for(var i=0;i<t.length;i++){if(new RegExp(t[i][0]).test(p)){t[i][1].forEach(function(f){var l=document.createElement("link");l.rel="modulepreload";l.crossOrigin="";l.href="/"+f;document.head.appendChild(l)});return}}})();</script>`;
        return html.replace("</head>", `    ${script}\n  </head>`);
      },
    },
  };
}
