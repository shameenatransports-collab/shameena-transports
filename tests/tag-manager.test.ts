import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import ts from "typescript";

const source = readFileSync("src/lib/analytics.ts", "utf8");
const start = source.indexOf("export const GTM_CONTAINER_ID");
const end = source.indexOf("// Suppresses GA4 events", start);
const code = ts.transpileModule(source.slice(start, end), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText;

function setup() {
  const scripts: Array<Record<string, unknown>> = [];
  const window = { dataLayer: [] as unknown[] };
  const exports: Record<string, unknown> = {};
  runInNewContext(code, {
    exports, window,
    document: {
      getElementById: (id: string) => scripts.find(s => s.id === id),
      createElement: () => ({}),
      head: { appendChild: (script: Record<string, unknown>) => scripts.push(script) },
    },
  });
  return { scripts, window, init: exports.initTagManager };
}

test("GTM requires analytics and marketing permission", () => {
  for (const consent of [
    { analytics: false, marketing: false },
    { analytics: true, marketing: false },
    { analytics: false, marketing: true },
  ]) {
    const state = setup();
    state.init(consent);
    expect(state.scripts).toHaveLength(0);
    expect(state.window.dataLayer).toHaveLength(0);
  }
});

test("GTM uses the supplied container and bootstraps only once", () => {
  const state = setup();
  state.init({ analytics: true, marketing: true });
  state.init({ analytics: true, marketing: true });
  expect(state.scripts).toHaveLength(1);
  expect(state.scripts[0].src).toBe("https://www.googletagmanager.com/gtm.js?id=GTM-PGQNX4PJ");
  expect(state.window.dataLayer).toHaveLength(1);
  expect(state.window.dataLayer[0].event).toBe("gtm.js");
});