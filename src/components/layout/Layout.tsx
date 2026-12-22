import { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { FloatingButtons } from "./FloatingButtons";

interface LayoutProps {
  children: ReactNode;
  /** The page has no dark banner at the top. */
  lightTop?: boolean;
}

export function Layout({ children, lightTop }: LayoutProps) {
  return (
    <div className="min-h-screen min-w-0 flex flex-col">
      <Header lightTop={lightTop} />
      <main className="min-w-0 flex-1">{children}</main>
      <Footer />
      <FloatingButtons />
    </div>
  );
}
