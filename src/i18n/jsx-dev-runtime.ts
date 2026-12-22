import { Fragment, jsx, jsxs } from "./jsx-runtime";
import type { ElementType, Key } from "react";

export { Fragment };
export const jsxDEV = (type: ElementType, props: Record<string, unknown>, key?: Key, isStatic?: boolean) => (isStatic ? jsxs : jsx)(type, props, key);
