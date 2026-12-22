import { useLocation } from "react-router-dom";
import { lang } from "@/i18n/lang";

/** Shown on the Tamil legal pages only: says that the page is a translation and links to the English original. */
export function TranslationNote() {
  const { pathname } = useLocation();
  if (lang !== "ta") return null;
  return (
    <p className="mx-auto mb-8 max-w-4xl rounded-xl border border-border bg-muted px-5 py-4 text-sm text-foreground">
      This Tamil page is a translation to make reading easier.{" "}
      <a href={pathname} hrefLang="en-IN" className="font-medium text-primary underline underline-offset-4">Read the original in English</a>
    </p>
  );
}
