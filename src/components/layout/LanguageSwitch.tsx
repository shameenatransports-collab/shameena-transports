import { useLocation } from "react-router-dom";
import { Languages } from "lucide-react";
import { lang, pathIn } from "@/i18n/lang";
import { cn } from "@/lib/utils";

/** Opens the same page in the other language. A full page load, because each language has its own addresses. */
export function LanguageSwitch({ className }: { className?: string }) {
  const { pathname } = useLocation();
  const tamil = lang === "ta";
  return (
    <a
      href={pathIn(tamil ? "en" : "ta", pathname)}
      hrefLang={tamil ? "en-IN" : "ta-IN"}
      lang={tamil ? "en" : "ta"}
      className={cn("inline-flex items-center gap-1.5 rounded-full border border-current/20 px-3 h-9 text-[13px] font-medium", className)}
    >
      <Languages className="h-3.5 w-3.5" aria-hidden />
      {tamil ? "English" : "தமிழ்"}
    </a>
  );
}
