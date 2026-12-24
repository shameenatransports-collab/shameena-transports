import type { Plugin, Rollup } from "vite";

/**
 * Files in public/ are served without cache headers, so browsers re-download them on every visit,
 * while bundled files under /assets/ get a one-year immutable cache. The font and hero photos now
 * live in src/assets and are bundled; index.html refers to them as /src/assets/<name> (which also
 * works in dev). At build time this rewrites any such path left in index.html, including inside the
 * inline hero-preload script, to the hashed file in /assets/.
 */
export function hashedAssetLinks(): Plugin {
  return {
    name: "sta-hashed-asset-links",
    apply: "build",
    transformIndexHtml: {
      order: "post",
      handler(html, ctx) {
        const bundle = ctx.bundle as Rollup.OutputBundle | undefined;
        if (!bundle) return html;
        const assets = Object.values(bundle).filter((a): a is Rollup.OutputAsset => a.type === "asset");
        return html.replace(/\/src\/assets\/([\w./-]+?\.(?:woff2|webp|png|jpe?g|svg))/g, (whole, rel: string) => {
          const base = rel.split("/").pop()!;
          const hit = assets.find((a) => {
            const names = [...((a as { originalFileNames?: string[] }).originalFileNames ?? []), ...((a as { names?: string[] }).names ?? []), a.name ?? ""];
            return names.some((n) => n && (n.replace(/\\/g, "/").endsWith(`src/assets/${rel}`) || n === base));
          });
          if (!hit) throw new Error(`hashed-asset-links: ${whole} is not in the bundle`);
          return `/${hit.fileName}`;
        });
      },
    },
  };
}
