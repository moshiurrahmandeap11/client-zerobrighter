"use client";

import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ThemeToggle } from "@/components/shared/ThemeToggle";
import { LanguageSwitcher } from "@/components/shared/LanguageSwitcher";
import { BrandLogo } from "@/components/shared/BrandLogo";

export function Navbar() {
  const t = useTranslations("nav");
  const tAnnounce = useTranslations("announcement");
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: "/#services", label: t("services") },
    { href: "/#industries", label: t("industries") },
    { href: "/work", label: t("work") },
    { href: "/pricing", label: t("pricing") },
    { href: "/about", label: t("about") },
    { href: "/contact", label: t("contact") },
  ];

  return (
    <>
      <div id="announcement" className="bg-ink text-white text-sm">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 h-11 flex items-center justify-center gap-3">
          <span className="bg-lime text-ink text-xs font-semibold rounded-md px-2 py-0.5 shrink-0">
            {tAnnounce("badge")}
          </span>
          <span className="hidden sm:inline truncate">{tAnnounce("text")}</span>
          <Link
            href="/#product"
            className="underline underline-offset-4 font-medium shrink-0"
          >
            {tAnnounce("link")}
          </Link>
        </div>
      </div>

      <header
        id="header"
        className="sticky top-0 z-40 bg-background/90 backdrop-blur border-b border-line/60"
      >
        <nav
          id="nav"
          className="mx-auto max-w-7xl px-6 lg:px-8 h-20 flex items-center justify-between gap-4"
        >
          <Link
            href="/"
            id="logo"
            aria-label={t("brand")}
            className="inline-flex items-center transition-opacity hover:opacity-80"
          >
            <BrandLogo />
          </Link>

          <ul
            id="nav-links"
            className="hidden lg:flex items-center gap-8 text-[15px] font-medium text-foreground/80"
          >
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="hover:text-foreground transition-colors"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2.5">
            <LanguageSwitcher
              className="hidden sm:block w-[88px]"
              selectClassName="h-10 px-3 rounded-xl bg-card border-line text-sm font-medium"
            />
            <ThemeToggle className="hidden sm:inline-flex w-10 h-10 rounded-xl bg-card border-line" />
            <Link
              href="/contact"
              className="hidden sm:inline-flex items-center h-10 px-5 rounded-full bg-inverse-bg text-inverse-fg text-sm font-semibold whitespace-nowrap hover:opacity-85 transition"
            >
              {t("bookCall")}
            </Link>
            <button
              type="button"
              id="menu-toggle"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? t("close") : t("menu")}
              className="lg:hidden grid place-items-center w-10 h-10 rounded-xl bg-card border border-line text-foreground cursor-pointer"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-menu"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="overflow-hidden border-t border-line bg-background px-6 py-4 lg:hidden"
            >
              <div className="flex flex-col gap-4 font-medium">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="text-foreground hover:opacity-75 transition-opacity"
                  >
                    {item.label}
                  </Link>
                ))}
                <div className="flex items-center gap-2 pt-2 border-t border-line sm:hidden">
                  <LanguageSwitcher
                    className="w-24"
                    selectClassName="h-10 px-3 rounded-xl bg-card border-line text-sm font-medium"
                  />
                  <ThemeToggle className="w-10 h-10 rounded-xl bg-card border-line" />
                </div>
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center h-10 px-5 rounded-full bg-inverse-bg text-inverse-fg text-sm font-semibold whitespace-nowrap sm:hidden"
                >
                  {t("bookCall")}
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
