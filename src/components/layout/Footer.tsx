"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { BrandLogo } from "@/components/shared/BrandLogo";

export function Footer() {
  const tNav = useTranslations("nav");
  const tFooter = useTranslations("footer");
  const servicesLinks = tFooter.raw("servicesLinks") as string[];
  const industriesLinks = tFooter.raw("industriesLinks") as string[];

  return (
    <footer id="footer" className="mx-auto w-full max-w-7xl px-6 lg:px-8 pt-16 pb-10">
      <div className="grid gap-10 md:grid-cols-12 border-t border-line pt-12">
        <div className="md:col-span-4">
          <Link
            href="/"
            aria-label={tNav("brand")}
            className="inline-flex items-center transition-opacity hover:opacity-80"
          >
            <BrandLogo />
          </Link>
          <p className="text-muted-foreground text-sm mt-4 leading-relaxed max-w-xs">
            {tFooter("tagline")}
          </p>
        </div>

        <div className="md:col-span-2">
          <p className="font-semibold text-sm text-foreground">
            {tFooter("navigation")}
          </p>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            {servicesLinks.map((item) => (
              <li key={item}>
                <Link href="/services" className="hover:text-foreground transition-colors">
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-2">
          <p className="font-semibold text-sm text-foreground">
            {tFooter("company")}
          </p>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            {industriesLinks.map((item) => (
              <li key={item}>
                <Link href="/#industries" className="hover:text-foreground transition-colors">
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-2">
          <p className="font-semibold text-sm text-foreground">
            {tFooter("companyNav")}
          </p>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            <li>
              <Link href="/about" className="hover:text-foreground transition-colors">
                {tFooter("companyLinks.about")}
              </Link>
            </li>
            <li>
              <Link href="/work" className="hover:text-foreground transition-colors">
                {tFooter("companyLinks.work")}
              </Link>
            </li>
            <li>
              <Link href="/pricing" className="hover:text-foreground transition-colors">
                {tFooter("companyLinks.pricing")}
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-foreground transition-colors">
                {tFooter("companyLinks.contact")}
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-2">
          <p className="font-semibold text-sm text-foreground">
            {tFooter("getStarted")}
          </p>
          <Link
            href="/contact"
            className="mt-4 inline-flex items-center h-10 px-5 rounded-full bg-inverse-bg text-inverse-fg text-sm font-semibold whitespace-nowrap hover:opacity-85 transition"
          >
            {tNav("bookCall")}
          </Link>
        </div>
      </div>

      <div className="mt-12 flex flex-col sm:flex-row justify-between gap-3 text-xs text-muted-foreground">
        <p>
          © {new Date().getFullYear()} {tFooter("copyright")}
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <span>{tFooter("ownershipNote")}</span>
          <Link href="/legal/privacy" className="hover:text-foreground transition-colors">
            {tFooter("privacy")}
          </Link>
          <Link href="/legal/terms" className="hover:text-foreground transition-colors">
            {tFooter("terms")}
          </Link>
          <Link href="/legal/cookies" className="hover:text-foreground transition-colors">
            {tFooter("cookies")}
          </Link>
          <Link href="/admin" className="hover:text-foreground transition-colors">
            {tNav("admin")}
          </Link>
        </div>
      </div>
    </footer>
  );
}
