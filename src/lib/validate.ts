// A small form checker with the same shape as zod's safeParse, so the forms keep their code and messages.
// It replaces zod, which added about 77 KB to the code every visitor downloads.

export type Issue = { path: [string]; message: string };
// Both members carry error, so callers can read error.issues after checking success.
export type ParseResult<T> = { success: true; data: T; error: { issues: Issue[] } } | { success: false; data?: undefined; error: { issues: Issue[] } };
type Check = (value: unknown) => { value?: unknown; message?: string };

const asText = (v: unknown) => (typeof v === "string" ? v.trim() : v == null ? undefined : String(v).trim());

/** A trimmed text field. Optional fields may be left out or blank. */
export function text(rules: {
  min?: [number, string];
  max?: [number, string];
  pattern?: [RegExp, string];
  optional?: boolean;
}): Check {
  return (raw) => {
    const value = asText(raw);
    if (value === undefined) return rules.optional ? { value } : { message: rules.min?.[1] ?? rules.pattern?.[1] ?? "Required" };
    if (rules.min && value.length < rules.min[0]) return { message: rules.min[1] };
    if (rules.max && value.length > rules.max[0]) return { message: rules.max[1] };
    if (rules.pattern && !rules.pattern[0].test(value)) return { message: rules.pattern[1] };
    return { value };
  };
}

export const oneOf =
  <T extends string>(options: readonly T[], message: string): Check =>
  (raw) =>
    options.includes(raw as T) ? { value: raw } : { message };

export const isTrue =
  (message: string): Check =>
  (raw) =>
    raw === true ? { value: true } : { message };

export function schema<T>(fields: { [K in keyof T]: Check }) {
  return {
    safeParse(input: unknown): ParseResult<T> {
      const source = (input ?? {}) as Record<string, unknown>;
      const data: Record<string, unknown> = {};
      const issues: Issue[] = [];
      for (const key of Object.keys(fields) as (keyof T & string)[]) {
        const result = fields[key](source[key]);
        if (result.message) issues.push({ path: [key], message: result.message });
        else data[key] = result.value;
      }
      return issues.length ? { success: false, error: { issues } } : { success: true, data: data as T, error: { issues } };
    },
    parse(input: unknown): T {
      const result = this.safeParse(input);
      if (!result.success) throw new Error(result.error.issues.map((i) => `${i.path[0]}: ${i.message}`).join("; "));
      return result.data;
    },
  };
}

export const INDIAN_MOBILE = /^(?:\+91[\s-]?)?[6-9]\d{9}$/;
