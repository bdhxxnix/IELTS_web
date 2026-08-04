"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { List, X } from "@phosphor-icons/react";
import { Button } from "@/components/shared/Button";
import { BRAND_NAME, NAV_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils/cn";

export function NavBar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const handleScroll = useCallback(() => {
    setIsScrolled(window.scrollY > 10);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <nav
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          isScrolled
            ? "bg-white/90 backdrop-blur-lg border-b border-slate-200 shadow-sm"
            : "bg-transparent",
        )}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-2 px-4 lg:px-8">
          {/* Logo */}
          <Link
            href="/"
            className="text-base font-semibold tracking-[-0.01em] text-slate-900 flex-shrink-0 lg:text-lg"
          >
            {BRAND_NAME}
          </Link>

          {/* Nav links — always visible, compact on mobile */}
          <div className="flex flex-1 items-center justify-center gap-0.5 overflow-x-auto">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "flex-shrink-0 rounded-full px-2 py-1.5 text-xs font-medium transition-colors duration-200 lg:px-3 lg:py-2 lg:text-sm",
                  pathname === link.href ||
                  (link.href !== "/" && pathname.startsWith(link.href + "/"))
                    ? "text-blue-500 bg-blue-50"
                    : "text-slate-600 hover:text-blue-500 hover:bg-slate-50",
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right side */}
          <div className="hidden items-center gap-2 flex-shrink-0 sm:flex">
            <Link
              href="/login"
              className="rounded-full px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:text-blue-500 hover:bg-slate-50 lg:px-4 lg:py-2 lg:text-sm"
            >
              登录
            </Link>
            <Button variant="primary" size="sm" href="/assessment">
              <span className="hidden lg:inline">免费冲刺诊断</span>
              <span className="lg:hidden">免费诊断</span>
            </Button>
          </div>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-white/95 backdrop-blur-xl lg:hidden"
          >
            <div className="flex h-full flex-col justify-center px-6">
              <nav className="flex flex-col items-center gap-6">
                {NAV_LINKS.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 12 }}
                    transition={{
                      duration: 0.3,
                      delay: 0.1 + i * 0.08,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    <Link
                      href={link.href}
                      className="text-2xl font-medium text-slate-700 transition-colors hover:text-blue-500"
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12 }}
                  transition={{
                    duration: 0.3,
                    delay: 0.1 + NAV_LINKS.length * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="mt-4"
                >
                  <Button variant="primary" size="lg" href="/assessment">
                    免费冲刺诊断
                  </Button>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12 }}
                  transition={{
                    duration: 0.3,
                    delay: 0.1 + (NAV_LINKS.length + 1) * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <Link
                    href="/login"
                    className="text-base text-slate-500 transition-colors hover:text-blue-500"
                  >
                    登录
                  </Link>
                </motion.div>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
