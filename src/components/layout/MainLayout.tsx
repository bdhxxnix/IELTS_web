import type { ReactNode } from "react";
import { NavBar } from "./NavBar";
import { Footer } from "./Footer";

interface MainLayoutProps {
  children: ReactNode;
}

/**
 * Main layout wrapper for public pages.
 * Server component — renders client NavBar + server Footer around children.
 */
export function MainLayout({ children }: MainLayoutProps) {
  return (
    <>
      <NavBar />
      <main>{children}</main>
      <Footer />
    </>
  );
}
