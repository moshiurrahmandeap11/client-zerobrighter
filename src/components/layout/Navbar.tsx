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
    { href: "/#ai", label: t("ai") },
    { href: "/#industries", label: t("industries") },
    { href: "/#process", label: t("process") },
    { href: "/contact", label: t("contact") },
  ];

  return (
    <>
      <div id="announcement" className="bg-ink text-white text-sm">
        <div className="mx-auto w-full px-5 sm:px-8 lg:w-9/12 py-2.5 flex items-center justify-center gap-3">
          <span className="bg-lime text-ink text-xs font-semibold px-2 py-0.5 rounded">
            {tAnnounce("badge")}
          </span>
          <span className="truncate">{tAnnounce("text")}</span>
          <Link
            href="/#ai"
            className="underline underline-offset-4 hidden sm:inline shrink-0"
          >
            {tAnnounce("link")}
          </Link>
        </div>
      </div>

      <header id="header" className="bg-background">
        <div className="mx-auto w-full px-5 sm:px-8 lg:w-9/12 h-20 flex items-center justify-between gap-4">
          <Link
            href="/"
            id="logo"
            aria-label={t("brand")}
            className="inline-flex items-center transition-opacity hover:opacity-80"
          >
            <BrandLogo />
          </Link>

          <nav
            id="main-nav"
            className="hidden lg:flex items-center gap-9 text-[15px] font-medium"
          >
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-foreground hover:underline underline-offset-4 transition-opacity"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-2.5">
            <LanguageSwitcher />
            <ThemeToggle />
            <Link
              href="/contact"
              className="bg-inverse-bg text-inverse-fg text-sm font-semibold px-5 py-3 rounded-full hover:opacity-85 transition"
            >
              {t("bookCall")}
            </Link>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <LanguageSwitcher />
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? t("close") : t("menu")}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-border bg-card text-foreground transition-opacity hover:opacity-75"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="overflow-hidden border-t border-border bg-background lg:hidden"
            >
              <nav className="mx-auto w-full px-5 sm:px-8 lg:w-9/12 flex flex-col gap-1 py-4">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="py-2.5 text-base font-medium text-foreground transition-opacity hover:opacity-75"
                  >
                    {item.label}
                  </Link>
                ))}
                <div className="pt-3">
                  <Link
                    href="/contact"
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex w-full items-center justify-center bg-inverse-bg text-inverse-fg text-sm font-semibold px-5 py-3 rounded-full hover:opacity-85 transition"
                  >
                    {t("bookCall")}
                  </Link>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
