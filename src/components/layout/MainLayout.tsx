import type { ReactNode } from "react";
import { NavBar } from "./NavBar";
import { Footer } from "./Footer";

interface MainLayoutProps {
  children: ReactNode;
  showFooter?: boolean;
}

/**
 * Main layout wrapper for public pages.
 * Server component — renders client NavBar + server Footer around children.
 */
export function MainLayout({ children, showFooter = true }: MainLayoutProps) {
  return (
    <>
      <a className="skip-link" href="#main-content">跳转到主要内容</a>
      <NavBar />
      <main id="main-content" tabIndex={-1}>{children}</main>
      {showFooter && <Footer />}
    </>
  );
}
