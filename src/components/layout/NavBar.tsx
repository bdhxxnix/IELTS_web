"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { LinkProgress } from "./LinkProgress";
import Link from "next/link";
import { Books } from "@phosphor-icons/react/dist/csr/Books";
import { GearSix } from "@phosphor-icons/react/dist/csr/GearSix";
import { List } from "@phosphor-icons/react/dist/csr/List";
import { X } from "@phosphor-icons/react/dist/csr/X";
import { BRAND_NAME, NAV_LINKS } from "@/lib/constants";

export function NavBar() {
  const [open, setOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const path = usePathname();

  useEffect(() => {
    const syncTheme = () => setDark(document.documentElement.dataset.theme === "dark");
    syncTheme();
    window.addEventListener("storage", syncTheme);
    return () => window.removeEventListener("storage", syncTheme);
  }, []);

  function toggleTheme() {
    const next = dark ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("ielts_theme", next);
    setDark(next === "dark");
  }

  return (
    <nav aria-label="主导航" className="site-nav fixed inset-x-0 top-0 z-50"
      onKeyDown={e => { if (e.key === "Escape") setOpen(false); }}>
      <div className="site-nav-inner mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 lg:px-8">
        <Link href="/" onClick={() => setOpen(false)} className="brand-link" aria-label={BRAND_NAME + "首页"}>
          <span className="brand-mark"><Books weight="fill" size={24} aria-hidden="true" /></span>
          <span>{BRAND_NAME}</span>
        </Link>
        <div className="nav-actions">
          <div id="primary-navigation" className={`primary-navigation ${open ? "is-open" : ""}`}>
            {NAV_LINKS.map(({ href, label }) => (
              <Link key={href} href={href === "/writing" ? "/writing/skills" : href} onClick={() => setOpen(false)}
                aria-current={path === href || path.startsWith(href + "/") ? "page" : undefined}
                className={href === "/assessment" ? "nav-link nav-link-cta" : "nav-link"}>
                {label}<LinkProgress />
              </Link>
            ))}
          </div>
          {process.env.NEXT_PUBLIC_CLOUDBASE_KEY && <Link href="/account" className="text-sm font-medium whitespace-nowrap">账号</Link>}
          <div className="site-settings">
            <button className="settings-trigger" aria-label="网站设置" aria-expanded={settingsOpen} aria-controls="site-settings-menu" onClick={() => setSettingsOpen(value => !value)}>
              <GearSix size={21} aria-hidden="true" />
            </button>
            {settingsOpen && <div id="site-settings-menu" className="settings-menu">
              <button type="button" className="theme-option" role="switch" aria-checked={dark} onClick={toggleTheme}>
                <span>夜间模式</span><span className={`theme-switch ${dark ? "is-on" : ""}`} aria-hidden="true"><span /></span>
              </button>
            </div>}
          </div>
          <button className="nav-menu-button md:hidden" aria-expanded={open} aria-controls="primary-navigation" aria-label={open ? "关闭菜单" : "打开菜单"} onClick={() => setOpen(!open)}>
            {open ? <X size={24} aria-hidden="true"/> : <List size={24} aria-hidden="true"/>}
          </button>
        </div>
      </div>
    </nav>
  );
}
