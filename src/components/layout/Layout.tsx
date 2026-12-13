import { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { FloatingButtons } from "./FloatingButtons";

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen min-w-0 flex flex-col">
      <Header />
      <main className="min-w-0 flex-1">{children}</main>
      <Footer />
      <FloatingButtons />
    </div>
  );
}
